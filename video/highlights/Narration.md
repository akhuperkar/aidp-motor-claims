# Juniper Coast | Motor claims highlights

**2 min 43 sec · Oracle AI Data Platform · Synthetic motor claims**

Juniper Coast is fictional. The opening worklist is an offline prototype. The remaining investigation follows the recorded platform demonstration. Waiting time has been shortened. The handler approves a simulated follow-up.

## 00:00  CLM-1042 and the missing estimate

Four contacts, and the repair estimate is still missing. With sixty-one claims open, how does a team spot this one before it becomes overdue?

This is a motor insurance example, using synthetic data.

Here's claim ten forty-two. We can see the contact history and the missing estimate. Before we act, how do we know we can trust that information?

## 00:23  One claim across five workflow steps

Let's open Oracle AI Data Platform and start a fresh run. The five steps on this screen bring together the records we need to answer that question.

We see three contacts in the first forty-eight hours, and four by the time of our review.

## 00:39  Which claims still have time?

In Oracle Analytics, the team can see the size of the backlog at a glance. Seventeen claims are already overdue. Another twelve are at risk, with time left to act.

## 00:51  From a branch to a repair event

Let's build an ontology. Think of it as a way to explain what these tables mean and how they fit together.

We built this interactive graph in a Spark notebook, using the reviewed relationships and live queries against the published tables.

Open claim ten forty-two. Expand the evidence and select this event. It records that the repair estimate is still outstanding.

## 01:16  Compare six branches in Agent Hub

In Agent Hub, we'll ask the Deep Insights agent which branch has the highest proportion of open claims at risk.

Six of Pune's sixteen open claims are at risk. That's thirty-seven and a half percent. Across the entire portfolio, there are twelve at risk. Pune accounts for half of them.

Five of those six Pune cases are waiting for estimates. That gives the team a specific group to investigate.

## 01:43  The handler’s review

So how do we turn that finding into a practical next step for the handler? Here's the no-code workflow in Agent Builder.

Let's use the chat connection in Agent Copilot.

Now we'll ask for a review of claim ten forty-two.

As the report comes together, remember that fourth contact. It was a callback request, recorded after the early risk assessment. The handler needs to see it alongside the original evidence.

The proposal is to confirm ownership, check the estimate, and record the next follow-up. It's waiting for the handler.

## 02:20  A simulated follow-up

We'll review the proposal reference, then approve that follow-up in this conversation. Here's the acknowledgement.

This is a simulation. No claim is changed, no message goes to a customer, and no payment is authorised.

We started with a missing estimate. The team found the branch, traced the evidence, and agreed on the next check.
