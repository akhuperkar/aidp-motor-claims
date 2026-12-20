# Juniper Coast | Motor claims

Oracle AI Data Platform · Synthetic example · 1 December 2026 UTC

## 00:00   A claim that cannot wait

Four contacts, and the repair estimate is still missing. With sixty-one claims open, how does a team spot this one before it becomes overdue?

This is a motor insurance example, using synthetic data.

## 00:15   The handler’s worklist

Imagine starting your day here. This offline prototype brings the claims that need attention to the top of a handler's worklist.

Let's narrow the list to Pune, and look at the claims still within their deadline, but already at risk.

Here's claim ten forty-two. We can see the contact history and the missing estimate. Before we act, how do we know we can trust that information?

## 00:45   One workflow from intake to action

Let's open Oracle AI Data Platform and start a fresh run. The five steps on this screen bring together the records we need to answer that question.

Each step waits for the one before it to succeed. We'll skip the waiting time and follow the results of this run.

## 01:06   Preserve the source evidence

Think about how a claim arrives. The repair process records an event. A service representative logs a conversation. A policy record tells us what the claim relates to.

The first layer, called Bronze, keeps those source records together. We check that the files belong to the same snapshot before using any of them.

## 01:28   Build one reliable timeline

In Silver, we match the events and contacts to the right claim. Look at the quality checks. One event was recorded twice. One contact couldn't be linked to a claim.

Setting those records aside gives us a timeline we can follow. Across this example, we have seven hundred and twenty-seven claims.

## 01:50   Turn records into business measures

The Gold layer gives different teams a useful view of that history. Executives can see the portfolio. Branch managers can compare workloads. Weekly intake shows when the claims arrived.

And the action register gives handlers a list of cases to review. The risk score looks at the first forty-eight hours, so later information cannot influence that early assessment.

## 02:16   Give the agent the evidence it needs

Here's what the agent can look up. Let's run the check for our claim. We see three contacts in the first forty-eight hours, and four by the time of our review.

That difference will matter when we get to the handler's report.

## 02:34   Publish and check the four tables

The last step publishes the four business tables to Oracle Autonomous AI Lakehouse. It reads them back and checks that the values match.

With all five steps complete, we can use those tables in analytics and in the investigation that follows.

## 02:54   Find the pressure point

In Oracle Analytics, the team can see the size of the backlog at a glance. Seventeen claims are already overdue. Another twelve are at risk, with time left to act.

Let's ask the assistant to show open claims by branch. Pune has the largest backlog, with sixteen open cases.

Select Pune and open the review queue. Now we see fifteen cases. That's a smaller number. The queue includes only the claims that meet the review criteria.

Here's our claim again. When we compare branches, which number should we use? That's where a shared business definition helps.

## 03:44   Give the data a common meaning

Let's build an ontology. Think of it as a way to explain what these tables mean and how they fit together.

We'll choose the same four tables we just published. Then we'll add a short business glossary. It explains terms like open, overdue, and at risk.

Now we can start enrichment. The platform examines the tables and suggests descriptions and relationships. We'll look at the result once that process finishes.

Here we can inspect how one branch connects to several claims. We check that the branch and the reporting snapshot match.

For Pune, we use all sixteen open claims to calculate the rate. We use the review queue when we want to see the individual cases.

With the relationships reviewed, we can deploy the ontology for analysis.

## 04:42   Follow the relationships to a claim

Here's another way to explore those connections. We built this interactive graph in a Spark notebook, using the reviewed relationships and live queries against the published tables.

Let's maximise the view. Expand the branches, then choose Pune. Now we can move from the branch to the claims behind its numbers.

Open claim ten forty-two. Expand the evidence and select this event. It records that the repair estimate is still outstanding.

We can see the case. What we don't yet know is how common that problem is across the branch.

## 05:25   Deep Insights in Agent Hub

In Agent Hub, we'll ask the Deep Insights agent which branch has the highest proportion of open claims at risk.

We'll also ask how much it contributes to the portfolio, and how many of those claims are still waiting for a repair estimate.

The agent can use the business definitions and the relationships we just reviewed. Notice how the visual comparison helps us read the answer.

Six of Pune's sixteen open claims are at risk. That's thirty-seven and a half percent. Across the entire portfolio, there are twelve at risk. Pune accounts for half of them.

Five of those six Pune cases are waiting for estimates. That gives the team a specific group to investigate. It doesn't tell us yet why each case is delayed.

## 06:23   How the triage team works

So how do we turn that finding into a practical next step for the handler? Here's the no-code workflow in Agent Builder.

The supervisor receives the question and directs it to the right specialist. Claims Evidence can look up a case, read its timeline, or retrieve a portfolio summary.

Policy Research finds the relevant operating procedure. The supervisor brings both sets of evidence together.

Two reusable skills guide the response. One helps explain the backlog with a chart. The other prepares the handler's report and pauses for human review.

We can test a single tool here, then try the conversation in the playground. Once deployed, the agent card describes the service and how an application can reach it.

Let's use the chat connection in Agent Copilot.

## 07:22   From a question to a review

We'll start a new conversation and ask how our open claims are split by risk status.

The agent chooses a chart for the comparison. Select the twelve at-risk cases. This is the part of the backlog where an early check could still make a difference.

Now we'll ask for a review of claim ten forty-two.

## 07:46   The handler’s report

As the report comes together, remember that fourth contact. It was a callback request, recorded after the early risk assessment. The handler needs to see it alongside the original evidence.

Here are the case details. At the time of this snapshot, the estimate was outstanding and the next deadline was the third of December, at nine in the morning, universal time.

We can trace that finding to the repair event and check the service history. The report also points to the procedure for an outstanding estimate and for verifying who owns the case.

The proposal is to confirm ownership, check the estimate, and record the next follow-up. It's waiting for the handler.

## 08:34   A human decision

We'll review the proposal reference, then approve that follow-up in this conversation. Here's the acknowledgement.

This is a simulation. No claim is changed, no message goes to a customer, and no payment is authorised.

## 08:52   A repeatable approach

We started with a missing estimate. The team found the branch, traced the evidence, and agreed on the next check.

The same claim history can help teams spot repeated calls and missed callbacks. Each time, the handler decides.
