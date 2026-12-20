# Four contacts and a missing repair estimate

*How a claims team can use Oracle AI Data Platform to trace a backlog signal to one reviewable decision*

By Abhijit Khuperkar

A customer has called about a repair. The garage still owes the team an estimate. A handler opening the file sees four contacts, but the score that put it on the worklist used three. Is a record missing? Did the model miss something? Or did the customer call again after the score was calculated?

That small discrepancy is a useful test for an AI application. The answer has to connect a number on a dashboard to the right event at the right time.

![The claims worklist highlights CLM-1042](https://raw.githubusercontent.com/akhuperkar/aidp-motor-claims/v1.0.0/media/screenshots/worklist.png)

I built the example around Juniper Coast, a fictional insurer. The 727 motor claims are synthetic. The snapshot is fixed at midnight UTC on 1 December 2026, so anyone can run the same investigation and challenge the result.

## Start with the decision

The claims team has 61 open cases. Seventeen are overdue. Another twelve are at risk while there is still time to act. The remaining 32 include cases that have yet to receive a score.

It is tempting to send the whole list to a handler. Instead, I wanted to find a smaller group with something concrete in common. The first question concerned a branch. The last concerned a single estimate.

## Make two clocks visible

Three extracts supply the raw evidence. One records claim events, another records service contacts and a third holds policy attributes. A separate export carries the scores calculated from the first 48 hours of each eligible claim.

The Spark workflow preserves the files in Bronze and checks their fingerprints. Silver removes one exact replay and quarantines a contact with no matching claim. It then builds a timeline around each claim. Gold checks the score inputs against that history and prepares four views of the business.

![The Spark workflow separates publication and agent serving](https://raw.githubusercontent.com/akhuperkar/aidp-motor-claims/v1.0.0/media/screenshots/workflow.png)

The important design choice was retaining both the original scoring time and the later review time. Without that distinction, a persuasive explanation could credit the score with evidence the model never saw.

For CLM-1042, the clock started at 09:00 UTC on 26 November. An hour later, event FT-1042-02 recorded a pending estimate. By 09:00 on 28 November the customer had made three contacts. The fourth came on 29 November. The caller asked for a callback and reported that the garage still had to submit the estimate.

Both contact counts are correct. They answer different questions.

## Give the agent a meaningful denominator

Oracle Analytics shows the size of the backlog. The next step is to ask a question that spans several tables.

> Which branch has the highest proportion of open claims at risk? How much of the portfolio risk does it account for? How many of those claims are waiting for repair estimates?

The answer depends on the meaning of “open”. The action register contains 53 eligible cases. Eight other open cases fall outside it. An agent counting only register rows would start with the wrong denominator.

The ontology connects portfolio totals, branch operations, weekly intake and the action register. The business glossary spells out what a row represents. Reviewing the proposed joins matters just as much as reviewing the descriptions. A portfolio total repeated on every claim can look entirely plausible after aggregation.

![The Deep Insights branch comparison in Agent Hub](https://raw.githubusercontent.com/akhuperkar/aidp-motor-claims/v1.0.0/media/screenshots/agent-hub.png)

Deep Insights surfaced Pune. Six of its sixteen open claims were at risk, or **37.5%**. Those same six accounted for **half** of the twelve at-risk claims across the portfolio. Five of the six were awaiting repair estimates.

The chart makes the branch comparison easy to see. The explanation does a different job. It tells the reader why the same six claims produce two different percentages. A missing estimate is a useful lead for investigation. The data alone cannot establish why a delay occurred.

## Trace the finding back to the file

I built an interactive graph in a Spark notebook using reviewed relationships and queries against the published Gold tables. Select Pune, expand the at-risk group and inspect CLM-1042. The case points back to the estimate event and a deadline of 3 December at 09:00 UTC.

![Interactive notebook graph showing the estimate event](https://raw.githubusercontent.com/akhuperkar/aidp-motor-claims/v1.0.0/media/screenshots/graph.png)

The graph also helps a data team review the implementation. A branch count, a claim record and a procedure have different sources. Making those boundaries visible gives a reviewer somewhere to look when an answer is surprising.

## Leave the decision with the handler

In Agent Builder, one specialist retrieves the case and timeline. A second looks up the synthetic operating procedure. The supervisor brings them together in a report with four sections covering the case, evidence, procedure and proposed next step.

For this claim the next step is modest. Verify who owns the file, confirm whether the estimate has arrived and agree on the next check. The supervisor waits for the handler to review the matching proposal in the same conversation. Approval in the demo changes no claim and sends no message or payment.

The test I would run with a real operations team is equally specific. Give two handlers the same queue. Measure the time they need to locate the relevant evidence, how often they identify the same next step, and how often a missing document gets a follow-up before the target. The synthetic exercise supplies a way to run that test. It cannot tell us the savings in advance.

## Try it yourself

[Reproduce the investigation](https://github.com/akhuperkar/aidp-motor-claims/blob/v1.0.0/docs/user-guide.md) or [watch the 2:43 walkthrough](https://github.com/akhuperkar/aidp-motor-claims/releases/download/v1.0.0/highlights.mp4). The [measurement notes](https://github.com/akhuperkar/aidp-motor-claims/blob/v1.0.0/docs/metrics-and-methodology.md), [reviewed model](https://github.com/akhuperkar/aidp-motor-claims/blob/v1.0.0/ontology/reviewed-model.json) and [sample procedure](https://github.com/akhuperkar/aidp-motor-claims/blob/v1.0.0/rag-corpus/DEMO-OPS-07.txt) contain the evidence behind this example.
