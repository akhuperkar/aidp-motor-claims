SELECT e.fixture_id, e.as_of, e.claim_id, e.branch, e.product, e.status,
       e.intimated_at, e.score_at, e.due_at, e.closed_at, e.score, e.risk_band,
       e.repair_estimate_pending_48h, e.repair_estimate_pending_as_of,
       e.latest_estimate_event_id, e.contacts_48h, e.contacts_as_of, e.status_chasers_48h
FROM jc_motor_claims.serving.claim_evidence e
JOIN jc_motor_claims.serving.release_status r
  ON r.fixture_id = e.fixture_id AND r.status = 'READY'
WHERE e.claim_key = {{claim_key}}
LIMIT 1
