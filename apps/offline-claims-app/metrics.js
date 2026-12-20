(() => {
  'use strict';
  const source = window.JUNIPER_DEMO_DATA;
  const reference = window.HUB_CLAIMS_REFERENCE;
  const other = window.INSIGHT_DATA;
  if (!source || !reference || !other || source.asOf !== other.asOf) return;

  const openStages = new Set(['Submitted', 'Document review', 'Risk review', 'Quote issued']);
  const claims = source.claims.map(row => ({ ...row, ...reference.scope[row.id],
    repeat: row.contactsToDate >= 2, docPending: row.docPending }));
  const rowByDomain = { claims, underwriting: other.marts.uw, renewals: other.marts.renewal, experience: other.marts.cx };

  const metrics = {
    claims: {
      name: 'At-risk open claims', domain: 'Claims productivity', question: 'Where are open claims at risk?',
      decision: 'Review cases that may miss the seven-day close target.', owner: 'Claims Operations',
      table: 'gold_claims_open', grain: 'One open claim at the snapshot', dateField: 'intakeOn', dateLabel: 'Claim intake',
      numerator: 'Open claims below the due time and flagged by the 48-hour score.', denominator: 'All open claims in scope.',
      numeratorSql: "band = 'At risk'", denominatorSql: '1 = 1',
      hit: row => row.band === 'At risk', eligible: () => true,
      sources: ['Fast-track', 'Genesys', 'Policy snapshot'],
    },
    underwriting: {
      name: 'Stalled proposals', domain: 'Underwriting', question: 'Where are proposals stalling?',
      decision: 'Assign follow-up to the owner of the oldest unresolved stage.', owner: 'Underwriting Operations',
      table: 'gold_underwriting', grain: 'One accepted proposal', dateField: 'submittedOn', dateLabel: 'Proposal submission',
      numerator: 'Open proposals in their current stage for five or more elapsed days.', denominator: 'Open proposals in scope.',
      numeratorSql: 'stalled = 1', denominatorSql: "stage IN ('Submitted', 'Document review', 'Risk review', 'Quote issued')",
      hit: row => row.stalled, eligible: row => openStages.has(row.stage),
      sources: ['Sales portal', 'Partner registry'],
    },
    renewals: {
      name: 'Payment friction', domain: 'Renewals', question: 'Which upcoming renewals need payment follow-up?',
      decision: 'Prioritize policies near renewal with an unresolved payment attempt.', owner: 'Policy Servicing',
      table: 'gold_renewals', grain: 'One policy renewal due in the 30-day window', dateField: 'dueOn', dateLabel: 'Renewal due date', forward: true,
      numerator: 'Due policies with a failed or abandoned payment and no settlement for the cycle.',
      denominator: 'All policies due in scope, including those without payment activity.',
      numeratorSql: 'paymentFriction = 1', denominatorSql: '1 = 1',
      hit: row => row.paymentFriction, eligible: () => true,
      sources: ['Service portal', 'Policy snapshot'],
    },
    experience: {
      name: 'Low satisfaction', domain: 'Customer experience', question: 'Where is low satisfaction concentrated?',
      decision: 'Open the service history and check response coverage before escalating a pattern.', owner: 'Customer Experience',
      table: 'gold_experience', grain: 'One contacted claim in the monthly service cohort', dateField: 'contactOn', dateLabel: 'Latest contact date',
      numerator: 'Responding claims with a score of one or two out of five.',
      denominator: 'Claims with an eligible response. Coverage uses invited claims as its denominator.',
      numeratorSql: 'low = 1', denominatorSql: 'responded = 1', rate: true,
      hit: row => row.low, eligible: row => row.responded,
      sources: ['Genesys', 'Survey'],
    },
  };

  const format = new Intl.NumberFormat('en-IN');
  const fmt = value => value == null ? '—' : format.format(value);
  const pct = (numerator, denominator) => denominator ? `${(100 * numerator / denominator).toFixed(1)}%` : '—';
  const unique = (rows, field) => [...new Set(rows.map(row => row[field]).filter(Boolean))].sort();
  const asOf = source.asOf.slice(0, 10);
  const dateOnly = value => String(value || '').slice(0, 10);
  const shift = (date, days) => new Date(Date.parse(date + 'T00:00:00Z') + days * 86_400_000).toISOString().slice(0, 10);

  function scopeDates(metric, days) {
    if (!days) return null;
    return metric.forward ? [asOf, shift(asOf, days)] : [shift(asOf, -days), asOf];
  }

  function analyse(domain, filters) {
    const metric = metrics[domain];
    const { branch, channel, days, group } = filters;
    const range = scopeDates(metric, Number(days));
    const rows = rowByDomain[domain].filter(row => {
      if (branch && branch !== row.branch) return false;
      if (channel && channel !== row.channel) return false;
      const date = dateOnly(row[metric.dateField]);
      return !range || (date >= range[0] && date <= range[1]);
    });
    const groups = new Map();
    let numerator = 0;
    let denominator = 0;
    for (const row of rows) {
      const key = row[group];
      if (!groups.has(key)) groups.set(key, { name: key, numerator: 0, denominator: 0 });
      const item = groups.get(key);
      if (metric.eligible(row)) {
        item.denominator += 1;
        denominator += 1;
        if (metric.hit(row)) {
          item.numerator += 1;
          numerator += 1;
        }
      }
    }
    const magnitude = item => metric.rate ? (item.denominator ? item.numerator / item.denominator : -1) : item.numerator;
    const series = [...groups.values()].sort((a, b) => magnitude(b) - magnitude(a) || a.name.localeCompare(b.name));
    const detail = rows.filter(metric.eligible).sort((a, b) => Number(metric.hit(b)) - Number(metric.hit(a)) || a.id.localeCompare(b.id));
    const evidence = { rows: detail, range };
    return { numerator, denominator, series, evidence };
  }

  function sql(domain, filters) {
    const { branch, channel, days, group } = filters;
    const metric = metrics[domain];
    const quote = value => "'" + value.replaceAll("'", "''") + "'";
    const filter = [];
    if (branch) filter.push(`branch = ${quote(branch)}`);
    if (channel) filter.push(`channel = ${quote(channel)}`);
    const range = scopeDates(metric, Number(days));
    if (range) filter.push(`SUBSTR(${metric.dateField}, 1, 10) BETWEEN ${quote(range[0])} AND ${quote(range[1])}`);
    const order = metric.rate ? '1.0 * numerator / NULLIF(denominator, 0)' : 'numerator';
    return [
      `SELECT ${group} AS cohort,`,
      `  SUM(CASE WHEN (${metric.denominatorSql}) AND (${metric.numeratorSql}) THEN 1 ELSE 0 END) AS numerator,`,
      `  SUM(CASE WHEN ${metric.denominatorSql} THEN 1 ELSE 0 END) AS denominator`,
      `FROM ${metric.table}`,
      filter.length ? 'WHERE ' + filter.join('\n  AND ') : '',
      `GROUP BY ${group}`,
      `ORDER BY ${order} DESC, cohort ASC;`,
    ].filter(Boolean).join('\n');
  }

  window.HUB_METRICS = {
    metrics, rowByDomain, claims, cite: reference, source, other, fmt, pct, unique, asOf, openStages, analyse, sql,
    defaultFilters: () => ({ branch: '', channel: '', days: '0', group: 'branch' }),
  };
})();
