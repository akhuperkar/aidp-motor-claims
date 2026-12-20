"""Train and evaluate a small logistic regression on the local claim fixtures."""

from dataclasses import dataclass
import math
from statistics import fmean, pstdev

from claims_fixture import HOLDOUT_START, utc_text


CAPACITY = 0.25
FEATURE_COLUMNS = ("repair_estimate_pending_48h", "contacts_48h", "status_chasers_48h")
FEATURE_LABELS = ("Repair estimate pending at 48h", "Contacts in the first 48h", "Status requests in the first 48h")
RANKING_COLUMNS = ("claim_id", "intimated_at", "score_at", "due_at", "breached_target",
                   "repair_estimate_pending_48h", "score", "model_rank", "baseline_rank")
FIT_STEPS = 600
FIT_STEP_SIZE = 0.17
L2_PENALTY = 0.01


def sigmoid(value):
    # Stable evaluation at both tails, including when inspecting amended fixtures.
    if value < 0:
        exp_value = math.exp(value)
        return exp_value / (1 + exp_value)
    return 1 / (1 + math.exp(-value))


def standardized(features, means, scales):
    return tuple((value - mean) / scale for value, mean, scale in zip(features, means, scales))


@dataclass(frozen=True)
class LogisticRegression:
    intercept: float
    weights: tuple[float, ...]
    means: tuple[float, ...]
    scales: tuple[float, ...]

    def score(self, features):
        vector = standardized(features, self.means, self.scales)
        return sigmoid(self.intercept + sum(weight * value for weight, value in zip(self.weights, vector)))


def train_logistic(rows):
    columns = tuple(zip(*(claim.features for claim in rows)))
    means = tuple(fmean(column) for column in columns)
    scales = tuple(pstdev(column) or 1.0 for column in columns)
    samples = [(standardized(row.features, means, scales), row.breached_target) for row in rows]
    weights = [0.0] * len(columns)
    intercept = 0.0

    for _ in range(FIT_STEPS):
        bias_gradient = 0.0
        gradients = [0.0] * len(weights)
        for vector, label in samples:
            prediction = sigmoid(intercept + sum(weight * value for weight, value in zip(weights, vector)))
            error = prediction - label
            bias_gradient += error
            for index, value in enumerate(vector):
                gradients[index] += error * value
        intercept -= FIT_STEP_SIZE * bias_gradient / len(samples)
        for index, weight in enumerate(weights):
            gradient = gradients[index] / len(samples) + L2_PENALTY * weight
            weights[index] -= FIT_STEP_SIZE * gradient

    return LogisticRegression(intercept, tuple(weights), means, scales)


def evaluate(claims):
    training = [claim for claim in claims if claim.cohort == "train"]
    holdout = [claim for claim in claims if claim.cohort == "holdout"]
    if len({claim.breached_target for claim in training}) < 2:
        raise ValueError("The training cohort needs mature examples from both outcomes.")
    if len({claim.breached_target for claim in holdout}) < 2:
        raise ValueError("The holdout cohort needs mature examples from both outcomes.")

    fitted = train_logistic(training)
    scores = {claim.claim_id: fitted.score(claim.features) for claim in claims if claim.features is not None}
    train_capacity_count = math.ceil(len(training) * CAPACITY)
    threshold = sorted((scores[claim.claim_id] for claim in training), reverse=True)[train_capacity_count - 1]
    model_order = sorted(holdout, key=lambda claim: (-scores[claim.claim_id], claim.intimated_at, claim.claim_id))
    rule_order = sorted(holdout, key=lambda claim: (-claim.features[0], claim.intimated_at, claim.claim_id))
    model_ranks = {claim.claim_id: rank for rank, claim in enumerate(model_order, 1)}
    rule_ranks = {claim.claim_id: rank for rank, claim in enumerate(rule_order, 1)}

    selected = math.ceil(len(holdout) * CAPACITY)
    model_hits = sum(claim.breached_target for claim in model_order[:selected])
    rule_hits = sum(claim.breached_target for claim in rule_order[:selected])
    holdout_breaches = sum(claim.breached_target for claim in holdout)
    last_holdout = max(claim.intimated_at for claim in holdout)
    model = {
        "algorithm": "Logistic regression",
        "trainCount": len(training), "testCount": len(holdout), "testBreachCount": holdout_breaches,
        "testPeriod": f"{HOLDOUT_START:%d %b} to {last_holdout:%d %b %Y} UTC",
        "capacity": CAPACITY, "selectedCount": selected,
        "precision": model_hits / selected, "baselinePrecision": rule_hits / selected,
        "recall": model_hits / holdout_breaches, "baselineRecall": rule_hits / holdout_breaches,
        "scoreThreshold": threshold, "features": FEATURE_LABELS,
    }
    report = model | {
        "trainBreachCount": sum(claim.breached_target for claim in training),
        "testFirstIntimatedAt": utc_text(min(claim.intimated_at for claim in holdout)),
        "testLastIntimatedAt": utc_text(last_holdout),
        "holdoutStartUtc": utc_text(HOLDOUT_START),
        "trainingCapacityCount": train_capacity_count,
        "maturityGapExcluded": sum(claim.cohort == "maturity_gap" for claim in claims),
        "modelTruePositives": model_hits, "baselineTruePositives": rule_hits,
        "featureColumns": FEATURE_COLUMNS,
        "fit": {
            "intercept": fitted.intercept, "standardizedCoefficients": fitted.weights,
            "trainingMeans": fitted.means, "trainingScales": fitted.scales,
            "gradientSteps": FIT_STEPS, "stepSize": FIT_STEP_SIZE, "l2Penalty": L2_PENALTY,
        },
    }
    ranking_rows = [(claim.claim_id, utc_text(claim.intimated_at), utc_text(claim.score_at), utc_text(claim.due_at),
                     claim.breached_target, claim.features[0], scores[claim.claim_id], model_ranks[claim.claim_id],
                     rule_ranks[claim.claim_id]) for claim in model_order]
    return scores, model, report, ranking_rows
