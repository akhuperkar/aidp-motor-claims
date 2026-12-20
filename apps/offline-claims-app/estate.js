window.HUB_ESTATE = [
  ['Fast-track', 'Claims work events', 'Case events', 'Deduplicated claim timeline', 'Claims operations', 'claims'],
  ['Genesys', 'Call and chat events', 'Contact history', 'Claim-linked contacts', 'Claims and experience', 'experience'],
  ['Sales portal', 'Digital sales', 'Proposal and stage records', 'Proposals with partner context', 'Underwriting funnel', 'underwriting'],
  ['Partner registry', 'Distribution and group administration', 'Partner references', 'Conformed broker directory', 'Underwriting funnel', 'underwriting'],
  ['Service portal', 'Policy servicing portal', 'Payment attempts and settlements', 'Policy renewal journeys', 'Renewal servicing', 'renewals'],
  ['Survey', 'Customer feedback', 'Invitations and responses', 'Eligible responses linked to claims', 'Customer experience', 'experience'],
  ['Investment ledger', 'Treasury and investments · confirm remit', 'Candidate positions and valuations', 'Candidate holding history', 'Investment oversight · proposed', 'investment'],
];

window.HUB_LINEAGE = {
  claims: {
    names: ['Workflow · contacts · policy', 'Native event records', 'Claim and contact timeline', 'Open claims mart', 'Queue and agent'],
    text: [
      'Fast-track-style events record intake and estimate status. Genesys-style events record service interactions. A synthetic policy snapshot supplies coverage and channel.',
      'Event and interaction identifiers are retained at their source grain. The Fast-track duplicate and the unmatched interaction stay visible in the raw layer for reconciliation.',
      'Deduplicate workflow events, quarantine unmatched contacts and join the synthetic policy reference. Aggregate contacts per claim before building the snapshot.',
      'The open-claims view has one row per open claim. Risk bands use the 48-hour score and the seven-day synthetic close target. Interaction evidence stays traceable.',
      'The same eligible records answer the BI question and drive the review queue. The review timeline includes later events, with a flag showing which arrived after scoring.',
    ],
  },
  underwriting: {
    names: ['Sales portal · Partner registry', 'Proposal and partner extracts', 'Proposal + partner keys', 'Underwriting funnel', 'Proposal follow-up'],
    text: [
      'Sales portal contributes proposal stage and timing. Partner registry contributes the synthetic partner identifier, name and distribution channel.',
      'Land proposal records and broker references separately. Preserve identifiers, source dates and repeated records.',
      'Resolve the broker identifier and stage timestamps. Deduplicate proposal records and route unmatched broker IDs to exceptions.',
      'One row per accepted proposal. Compute current stage age and the stall flag for open stages. Keep issued and closed records visible in the funnel.',
      'Group the unresolved queue by partner or channel and select the proposal that needs follow-up.',
    ],
  },
  renewals: {
    names: ['Service portal · policy snapshot', 'Portal events and due dates', 'Payments matched to a cycle', 'Renewal servicing', 'Payment follow-up'],
    text: [
      'The servicing portal supplies attempts and settlements. The synthetic policy reference and renewal schedule supply known policies and due dates.',
      'Land snapshots and portal events with their original policy links, event timestamps and event types.',
      'Validate policy links, reconcile events to one renewal cycle and recognize a settlement separately from an attempted payment.',
      'One row per policy due within 30 days. Count policies whose latest unresolved payment state is failed or abandoned.',
      'Open the due date and source payment record to decide which servicing cases need a follow-up first.',
    ],
  },
  experience: {
    names: ['Genesys · Survey', 'Interactions and responses', 'Eligible claim-linked feedback', 'Customer experience', 'Service recovery'],
    text: [
      'Genesys contributes claim-linked contacts. Survey supplies invitations and eligible one-to-five responses.',
      'Land contact records, invitations and responses separately to preserve native keys and timestamps.',
      'Resolve the synthetic claim and invitation links. Use invitations with a complete 72-hour response window and retain the latest eligible response per claim.',
      'Use one claim per contact cohort. Coverage uses invited claims. Low satisfaction uses responding claims and a score of one or two out of five.',
      'Inspect the service history for a repeat-contact claim and compare low scores with response coverage before drawing a conclusion.',
    ],
  },
  investment: {
    names: ['Investment ledger', 'Candidate valuations', 'Proposed position history', 'Proposed oversight mart', 'Valuation exceptions'],
    text: [
      'Confirm the investment remit and permitted extracts with the application owner.',
      'If confirmed, land approved holding, valuation and transaction records with dated source references.',
      'Proposed contract uses instrument, holding, valuation date and currency with reconciliation to a control total.',
      'Candidate oversight measures include allocation, valuation exceptions and reconciliation differences.',
      'Investment Operations would review validated exceptions. This route has no synthetic calculation.',
    ],
  },
  distribution: {
    names: ['Partner registry', 'Candidate onboarding and commissions', 'Proposed partner and period', 'Proposed distribution mart', 'Partner oversight'],
    text: [
      'The partner reference is exercised in underwriting. Onboarding, commissions and group activity are candidate feeds for a separate decision.',
      'Land approved commission, enrollment and onboarding events with their native event identifiers.',
      'Resolve partners, groups and reporting periods. Reconcile approved commission amounts before joining.',
      'Candidate measures include enrollment activity, onboarding time and commission exceptions at partner-period grain.',
      'Distribution Operations can review bottlenecks and investigate reconciled exceptions after contract validation.',
    ],
  },
};
