(() => {
  'use strict';

  const screen = document.querySelector('#screen');
  const store = window.HUB_METRICS;
  if (!store) {
    screen.textContent = 'The bundled snapshot is missing. Restore the generated scripts beside index.html and reload.';
    return;
  }
  const { source, other, cite, metrics, rowByDomain, fmt, pct, unique, openStages, analyse, sql, defaultFilters } = store;
  const estate = window.HUB_ESTATE;
  const lineage = window.HUB_LINEAGE;
  const hero = rowByDomain.claims.find(row => row.id === source.heroClaimId);
  const shortDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
  const eventTime = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'UTC' });

  const makeState = () => ({
    active: 'overview', requirement: 'claims', claimsTab: 'queue', claimBranch: '', claimBand: '',
    capacity: source.model.selectedCount, cutoff: source.model.scoreThreshold,
    domains: {}, reviewId: hero.id, reviews: new Map(),
    ask: { domain: 'claims', filters: defaultFilters(), result: false, inspect: false, pin: false },
    pins: new Map(), blueprint: { domain: 'claims', stage: 'gold', filters: defaultFilters() },
  });
  let state = makeState();

  const escape = value => String(value ?? '').replace(/[&<>"']/g, character =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const date = value => value ? shortDate.format(new Date(value)) : '—';
  const utc = value => value ? eventTime.format(new Date(value)) + ' UTC' : '—';
  const textValue = value => escape(value ?? '—');
  const tag = (value, tone = '') => `<span class="tag ${tone}">${escape(value)}</span>`;
  const status = band => tag(band, band === 'At risk' ? 'risk' : band === 'Overdue' ? 'late' : 'neutral');
  const button = (label, action, key, options = {}) => {
    const { value, selected, style = 'secondary', disabled = false } = options;
    return `<button type="button" class="${style === 'chip' || style === 'prompt' || style === 'link' ? style : 'button ' + style}"
      data-action="${action}" data-test="${key}" ${value === undefined ? '' : `data-value="${escape(value)}"`}
      ${selected === undefined ? '' : `aria-pressed="${String(selected)}"`} ${disabled ? 'disabled' : ''}>${escape(label)}</button>`;
  };
  const actionLink = (label, route, key, style = '') =>
    `<a class="button ${style}" href="#${route}" data-test="${key}">${escape(label)}</a>`;
  const title = (label, description, context = '', right = '') => `<header class="page-head"><div>${context ? `<span class="eyebrow">${escape(context)}</span>` : ''}
    <h1 data-test="page-title">${escape(label)}</h1><p class="lead">${escape(description)}</p></div>${right}</header>`;
  const panelHead = (label, note, right = '') => `<div class="block-title"><div><h2>${escape(label)}</h2>${note ? `<p class="sub">${escape(note)}</p>` : ''}</div>${right}</div>`;
  const stat = (label, value, note, tone = '', key = '') =>
    `<article class="stat ${tone}"><span>${escape(label)}</span><strong ${key ? `data-test="${key}"` : ''}>${escape(value)}</strong><small>${escape(note)}</small></article>`;
  const option = (value, label, active) => `<option value="${escape(value)}" ${value === active ? 'selected' : ''}>${escape(label)}</option>`;
  const select = (label, field, options, active) => `<label>${escape(label)}<select data-field="${field}" data-test="${field}">
    ${options.map(item => Array.isArray(item) ? option(item[0], item[1], active) : option(item, item, active)).join('')}</select></label>`;
  const details = rows => `<dl class="detail-grid">${rows.map(([label, value]) =>
    `<div><dt class="detail-label">${escape(label)}</dt><dd><strong>${textValue(value)}</strong></dd></div>`).join('')}</dl>`;
  const table = (headers, rows, key, selected = -1) => `<div class="table-scroll" data-test="${key}" tabindex="0" aria-label="${escape(headers[0])} table">
    <table><thead><tr>${headers.map(header => `<th scope="col">${escape(header)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((row, index) => `<tr${index === selected ? ' class="selected"' : ''}>${row.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const empty = message => `<p class="empty">${escape(message)}</p>`;
  const notice = message => { document.querySelector('#notice').textContent = message; };

  function bars(series, { rate = false, givenMax, onClick = '', color = '', key = 'bar-chart' } = {}) {
    const max = givenMax ?? (rate ? 1 : Math.max(1, ...series.map(row => row.numerator)));
    if (!series.length) return empty('No groups match this scope.');
    return `<div class="bar-list ${color === 'comparison' ? 'compare' : ''}" data-test="${key}">
      ${series.map(row => {
        const magnitude = rate ? (row.denominator ? row.numerator / row.denominator : 0) : row.numerator;
        const metric = rate ? pct(row.numerator, row.denominator) : fmt(row.numerator);
        const label = onClick ? button(row.name, onClick, 'group-' + row.name, { value: row.name, style: 'link' }) : `<span>${escape(row.name)}</span>`;
        return `<div class="bar-row">${label}<div class="bar-track" aria-hidden="true">
          <span class="bar-fill ${row.tone || ''}" style="width:${Math.min(100, magnitude * 100 / max)}%"></span>
          </div><span class="bar-label"><strong>${escape(metric)}</strong> ${row.denominator === undefined ? '' :
            (rate ? `· ${fmt(row.numerator)}/${fmt(row.denominator)}` : `/ ${fmt(row.denominator)}`)}</span></div>`;
      }).join('')}</div>`;
  }

  function claimsStats() {
    const kpi = source.kpis;
    return `<div class="stats">${stat('Open claims', fmt(kpi.open), 'One row per open claim', '', 'open-count')}
      ${stat('At risk', fmt(kpi.atRisk), 'Scored, below the due time', 'risk', 'risk-count')}
      ${stat('Overdue', fmt(kpi.overdue), 'At or beyond the due time', 'late', 'overdue-count')}
      ${stat('Repeat contacts', fmt(kpi.repeatContacts), 'Open claims with two or more', '', 'repeat-count')}</div>`;
  }

  function overview() {
    const cases = ['claims', 'underwriting', 'renewals', 'experience'];
    const cards = cases.map(domain => {
      const metric = metrics[domain];
      const result = analyse(domain, defaultFilters());
      return `<a class="decision-card" href="#${domain}" data-test="decision-${domain}"><h3>${escape(metric.domain)}</h3>
        <strong>${metric.rate ? pct(result.numerator, result.denominator) : fmt(result.numerator)}</strong>
        <p class="sub">${escape(metric.name)} · ${fmt(result.numerator)} of ${fmt(result.denominator)}</p>
        <span class="card-link">Open workspace <span aria-hidden="true">→</span></span></a>`;
    }).join('');
    return title('Executive brief', 'See which claims and service journeys need attention, then open the evidence behind each decision.') +
      `<div class="stack">${claimsStats()}
       <section class="hero" data-test="priority">
         <div><span class="eyebrow">Priority motor claim · ${escape(hero.branch)}</span><h2>A missing repair estimate is holding up ${escape(hero.id)}</h2>
         <p>The claim is still within the seven-day demo target. The handler can verify the estimate and set a next check.</p>
         ${actionLink('Open claims queue', 'claims', 'open-claims', 'light')}</div>
         <div class="hero-detail">
           <div class="hero-row"><small>Current status</small>${status(hero.band)}</div>
           <div class="hero-row"><small>Age at the snapshot</small><strong>${hero.ageDays.toFixed(1)} days</strong></div>
           <div class="hero-row"><small>Service contacts</small><strong>${fmt(hero.contactsToDate)} matched</strong></div>
           <div class="hero-row"><small>Demo close target</small><strong>${escape(date(hero.dueAt))}</strong></div>
         </div>
       </section>
       <section><div class="block-title"><h2>Decision workspaces</h2></div><div class="decision-grid">${cards}</div></section>
       </div>`;
  }

  function requirements() {
    const domain = state.requirement;
    const metric = metrics[domain];
    const result = analyse(domain, defaultFilters());
    const entries = Object.entries(metrics).map(([key, item]) =>
      button(item.name, 'requirement', 'req-' + key, { value: key, selected: domain === key, style: 'chip' })).join('');
    const routes = estate.map(([name, role, bronze, silver, gold, route]) => [
      button(name, 'lineage', 'source-' + name, { value: route, style: 'link' }),
      escape(role), escape(bronze), escape(silver), escape(gold),
      route === 'investment' ? tag('Proposed', 'neutral') : tag('Synthetic exercise'),
    ]);
    return title('Requirements & KPIs', 'The application inventory informs the source map. Production system ownership, keys and access need discovery confirmation.') +
      `<div class="stack">
      <section class="panel" data-test="kpi-contract">${panelHead('KPI catalogue', 'Use the same definition in the workspace, Ask Data and the dashboard.')}
        <div class="chips">${entries}</div>
        <div class="row-meta"><h3>${escape(metric.question)}</h3>${tag(fmt(result.numerator) + ' of ' + fmt(result.denominator))}</div>
        <div class="req-summary" style="margin-top:.65rem">
          <p><strong>Numerator</strong>${escape(metric.numerator)}</p>
          <p><strong>Denominator</strong>${escape(metric.denominator)}</p>
          <p><strong>Gold contract</strong><code>${escape(metric.table)}</code><br>${escape(metric.grain)}<br>${escape(metric.owner)}</p>
        </div>
      </section>
      <section class="panel" data-test="estate-map">${panelHead('Source-to-mart requirements', 'Seven applications from the supplied inventory. Select an application to follow its route.')}
        ${table(['Application', 'Business role', 'Bronze', 'Silver', 'Gold', 'Scope'], routes, 'estate-table')}
        <div class="row-meta">${button('Explore Partner registry’s proposed distribution measures', 'lineage', 'source-distribution', { value: 'distribution', style: 'link' })}
        <span class="sub">The policy snapshot and the renewal schedule are synthetic references.</span></div>
      </section></div>`;
  }

  function claimQueue() {
    const series = analyse('claims', defaultFilters()).series;
    const byPriority = { 'At risk': 0, Overdue: 1, Standard: 2, 'Pending score': 3 };
    const queue = rowByDomain.claims.filter(row => (!state.claimBranch || state.claimBranch === row.branch)
      && (!state.claimBand || state.claimBand === row.band)).sort((a, b) =>
      byPriority[a.band] - byPriority[b.band] || (b.score ?? -1) - (a.score ?? -1) || a.id.localeCompare(b.id));
    const items = queue.map(row => [
      button(row.id, 'open-claim', 'claim-' + row.id, { value: row.id, style: 'link' }),
      escape(row.branch), status(row.band), `${row.ageDays.toFixed(1)} days`, fmt(row.contactsToDate),
      row.docPending ? tag('Estimate pending', 'risk') : row.evidence.some(event =>
        event.source === 'Fast Track' && /recorded as received/.test(event.description)) ? 'Estimate on file' : 'No event recorded',
    ]);
    return `${claimsStats()}<div class="two">
      <section class="panel">${panelHead('At-risk claims by branch', 'Select a branch. The denominator is all open claims in that branch.')}
        ${bars(series, { onClick: 'claim-branch', key: 'claims-branch-chart' })}</section>
      <section class="panel soft" data-test="priority-evidence">
        ${panelHead('Priority case', `${hero.id} · ${hero.branch} · Motor own damage`, status(hero.band))}
        ${details([['Fast-track evidence', 'FT-1042-02'], ['Contacts at 48 hours', hero.contacts48h], ['Contacts by snapshot', hero.contactsToDate]])}
        <p class="note warn">The latest recorded repair estimate is pending.</p>
        <div class="row-meta">${button('Review ' + hero.id, 'open-claim', 'review-priority', { value: hero.id, style: 'primary' })}</div>
      </section></div>
      <section class="panel" data-test="claim-queue">
      ${panelHead('Claims worklist', `${fmt(queue.length)} matching open claims · ordered by review band and score`,
        `<div class="controls">${select('Branch', 'queue-branch', [['', 'All branches'], ...unique(rowByDomain.claims, 'branch')], state.claimBranch)}
        ${select('Review band', 'queue-band', [['', 'All bands'], ...Object.keys(byPriority)], state.claimBand)}</div>`)}
        ${items.length ? table(['Claim', 'Branch', 'Review band', 'Age', 'Contacts', 'Estimate'], items, 'claim-list') : empty('No open claims match both filters.')}
      </section>`;
  }

  function claimsEda() {
    const quality = source.quality;
    const list = source.eda.segments.map(row => ({ name: row.label, numerator: row.breachCount, denominator: row.count }));
    return `<div class="stats">
      ${stat('Bronze claim events', fmt(quality.rawEvents), `${fmt(quality.duplicateEvents)} duplicate event quarantined`)}
      ${stat('Bronze contacts', fmt(quality.rawContacts), `${fmt(quality.orphanContacts)} unmatched interaction quarantined`)}
      ${stat('Silver claim timelines', fmt(quality.joinedClaims), 'Linked to synthetic policy context')}
      ${stat('EDA cohort', fmt(list.reduce((n, row) => n + row.denominator, 0)), 'Scorable claims with observed outcome')}
      </div>
      <div class="two">
      <section class="panel" data-test="eda-segments">${panelHead('Which early signals travel with delay?', 'Observed breaches by repair-estimate status and contacts in the first 48 hours.')}
        ${bars(list, { rate: true, key: 'eda-chart' })}
        <div class="row-meta"><p class="sub">Rates show breaches over claims in each group. Synthetic associations reflect the fixture.</p></div>
      </section>
      <section class="panel soft" data-test="cutoff">
        ${panelHead('Freeze features at hour 48', 'Use the intake timestamp to set the same cutoff for every claim.')}
        ${details([['Intake', utc(hero.evidence[0].at)], ['Scoring cutoff', utc(hero.scoreAt)], ['Later context', 'GX-1042-04']])}
        <p class="note">Three contacts were available at scoring. The fourth is visible in review after the cutoff.</p>
        <div class="row-meta">${button('Inspect the Silver join', 'lineage-silver', 'eda-lineage', { value: 'claims', style: 'link' })}</div>
      </section></div>`;
  }

  function trainingDistribution() {
    const { cohorts, unscored, awaitingOutcome } = source.modelEvidence;
    const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
    const total = source.quality.joinedClaims;
    const scored = total - unscored;
    const known = scored - awaitingOutcome;
    const split = cohorts.train.count + cohorts.holdout.count;
    const late = cohorts.train.late + cohorts.maturity_gap.late + cohorts.holdout.late;
    const row = (label, group) => `<tr>
      <th scope="row">${label}<small>${day.format(new Date(group.start))} – ${day.format(new Date(group.end))}</small></th>
      <td>${fmt(group.count)}</td><td>${fmt(group.late)}</td><td>${fmt(group.count - group.late)}</td>
      <td><strong>${pct(group.late, group.count)}</strong></td></tr>`;
    return `<section class="panel" data-test="model-distribution">
      ${panelHead('Training and testing distribution', `Of ${fmt(total)} claims, ${fmt(scored)} were open at 48 hours and scored. For ${fmt(known)}, the seven-day window had ended.`)}
      <table class="ml-distribution" aria-label="Claim outcomes by intake period, 2026 UTC">
        <thead><tr><th scope="col">Intake · 2026</th><th scope="col">Claims</th><th scope="col">Late</th>
          <th scope="col">On time</th><th scope="col">Late rate</th></tr></thead>
        <tbody>${row('Training', cohorts.train)}${row('Time gap', cohorts.maturity_gap)}${row('Testing', cohorts.holdout)}</tbody>
        <tfoot><tr><th scope="row">All known</th><td>${fmt(known)}</td><td>${fmt(late)}</td>
          <td>${fmt(known - late)}</td><td>${pct(late, known)}</td></tr></tfoot>
      </table>
      <p class="sub ml-explain">We set aside ${fmt(cohorts.maturity_gap.count)} October claims with November deadlines to keep future outcomes out of training. Of the remaining ${fmt(split)}, <strong>${pct(cohorts.train.count, split)}</strong> were used for training and <strong>${pct(cohorts.holdout.count, split)}</strong> for testing.</p>
    </section>`;
  }

  function featureImportance() {
    const { features } = source.modelEvidence;
    const limit = Math.max(1, ...features.map(feature => Math.abs(feature.weight)));
    return `<section class="panel" data-test="feature-importance">
      ${panelHead('Feature importance', 'The model combines three signals available at hour 48. Requests for updates carried the most weight.')}
      <div class="ml-weights">${features.map(({ name, weight }) => `<div class="ml-weight">
          <span>${escape(name)}</span><strong>${weight > 0 ? '+' : ''}${weight.toFixed(3)}</strong>
          <div class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:${100 * Math.abs(weight) / limit}%"></span></div>
        </div>`).join('')}</div>
      <p class="sub ml-explain">Longer bars show stronger associations on a common scale. The values are standardized coefficients. The signals overlap because status requests also count as contacts.</p>
    </section>`;
  }

  function confusionMatrix(capacity, hits) {
    const { testCount, testBreachCount } = source.model;
    const falseAlarms = capacity - hits;
    const missed = testBreachCount - hits;
    const onTime = testCount - testBreachCount;
    const cell = (id, count, label, meaning) => `<td class="ml-${id}">
      <strong data-test="matrix-${id}">${fmt(count)}</strong>${label} <abbr title="${meaning}">(${id.toUpperCase()})</abbr></td>`;
    return `<section class="panel" data-test="confusion-matrix">
      ${panelHead('Confusion matrix', `The top ${capacity} model scores form the review list. We checked all ${testCount} outcomes.`)}
      <table class="ml-matrix" aria-label="Model selections compared with seven-day outcomes">
        <thead><tr><th scope="col">Model decision</th><th scope="col">Late · ${testBreachCount}</th><th scope="col">On time · ${onTime}</th></tr></thead>
        <tbody>
          <tr><th scope="row">Selected<small>${capacity} claims</small></th>
            ${cell('tp', hits, 'Correct flag', 'true positive')}${cell('fp', falseAlarms, 'False alarm', 'false positive')}</tr>
          <tr><th scope="row">Outside list<small>${testCount - capacity} claims</small></th>
            ${cell('fn', missed, 'Missed', 'false negative')}${cell('tn', onTime - falseAlarms, 'Correctly left out', 'true negative')}</tr>
        </tbody>
      </table>
      <p class="sub ml-explain" data-test="model-recall"><strong>Recall · ${pct(hits, testBreachCount)}</strong> of late claims were selected. The other ${missed} fell outside the review list.</p>
    </section>`;
  }

  function queueScenario() {
    const { model } = source;
    const eligible = rowByDomain.claims.filter(row => row.band !== 'Overdue' && row.score != null);
    const flagged = eligible.filter(row => row.score >= state.cutoff).length;
    return `<div class="two even ml-panels">
      <section class="panel soft" data-test="model-example">
        ${panelHead(`${hero.id} · ${hero.branch}`, `At ${utc(hero.scoreAt)}, the repair estimate was ${hero.docPending48h ? 'pending' : 'on file'}.`, tag(`${pct(hero.score, 1)} score`))}
        <p class="sub">The customer made ${hero.contacts48h} contacts in the first 48 hours, including ${source.modelEvidence.heroStatusRequests} requests for updates. The fourth contact is visible at review and did not change the original score.</p>
        <div class="row-meta">${button(`Review ${hero.id} in Insight Agent`, 'open-claim', 'model-review', { value: hero.id, style: 'link' })}</div>
      </section>
      <section class="panel soft" data-test="queue-scenario">
        ${panelHead('Explore the current queue cutoff', `${eligible.length} of ${source.kpis.open} open claims have a score and are still within seven days. Changing this cutoff leaves the test and published KPIs unchanged.`)}
        <div class="chips" role="group" aria-label="Open claims score cutoff">
          ${button('Published cutoff', 'cutoff', 'cutoff-published', { value: model.scoreThreshold, selected: state.cutoff === model.scoreThreshold, style: 'chip' })}
          ${button('Try 50% cutoff', 'cutoff', 'cutoff-tighten', { value: .5, selected: state.cutoff === .5, style: 'chip' })}</div>
        <p class="note ml-explain" data-test="cutoff-queue">${fmt(flagged)} eligible open claims meet the ${pct(state.cutoff, 1)} score cutoff.</p>
      </section>
    </div>`;
  }

  function claimsModel() {
    const model = source.model;
    const capacity = state.capacity;
    const selected = key => cite.rankings.filter(row => row[key] <= capacity && row.breached).length;
    const hits = selected('modelRank');
    const baseline = selected('baselineRank');
    const series = [{ name: model.algorithm, numerator: hits, denominator: capacity },
      { name: 'Estimate-pending rule', numerator: baseline, denominator: capacity, tone: 'risk' }];
    return `<div class="ml-summary" data-test="capacity">
        <div>Training claims<strong>${fmt(model.trainCount)}</strong></div>
        <div>Test claims<strong>${fmt(model.testCount)}</strong></div>
        <div>Observed breaches<strong>${fmt(model.testBreachCount)}</strong></div>
        <div class="ml-controls">Review capacity
          <div class="chips" role="group" aria-label="Review capacity">${[20, model.selectedCount, 60].map(slots =>
            button(slots + ' slots', 'capacity', 'capacity-' + slots, { value: slots, selected: slots === capacity, style: 'chip' })).join('')}</div>
        </div>
      </div>
      <div class="two even ml-panels">
        <section class="panel" data-test="model-comparison">
          ${panelHead('Which method found more late claims?', 'The rule puts missing repair estimates first. The model ranks claims by risk. Both get the same number of reviews.')}
          ${bars(series, { givenMax: capacity, color: 'comparison', key: 'holdout-chart' })}
          <div class="ml-precision" data-test="precision">
            <span>Model precision <strong>${pct(hits, capacity)}</strong></span>
            <span>Rule precision <strong>${pct(baseline, capacity)}</strong></span>
          </div>
          <p class="note" data-test="model-result">With <strong data-test="review-slots">${capacity}</strong> reviews, the model identified <strong>${hits - baseline} more late claims</strong> than the rule. ${hits} of the ${capacity} selected claims missed the deadline.</p>
        </section>
        ${confusionMatrix(capacity, hits)}
      </div>
      <div class="two even ml-panels">${trainingDistribution()}${featureImportance()}</div>
      ${queueScenario()}
      <p class="sub">Synthetic example · These results measure which claims the team could identify. Estimating how many delays a team could prevent requires testing on real claims.</p>`;
  }

  function claimsPage() {
    const tab = state.claimsTab;
    const tabs = [['queue', 'Worklist'], ['eda', 'Ingestion & EDA'], ['model', 'Model evidence']];
    const content = { queue: claimQueue, eda: claimsEda, model: claimsModel };
    const lead = tab === 'model'
      ? 'At 48 hours, which claims are most likely to miss the seven-day closure target?'
      : 'Prioritize cases by the seven-day demo clock and inspect the signals that were available at the scoring cutoff.';
    return title('Claims productivity', lead,
      '', actionLink('Open Insight Agent', 'review', 'claims-to-agent', 'secondary')) +
      `<div class="stack"><div class="chips" aria-label="Claims views">${tabs.map(([id, label]) =>
        button(label, 'claim-tab', 'claims-' + id, { selected: tab === id, value: id, style: 'chip' })).join('')}</div>${content[tab]()}</div>`;
  }

  const workplaces = {
    underwriting: {
      subtitle: 'See which open proposals have spent five or more elapsed days in their current stage.',
      chart: 'Stalled proposals by distribution channel', chartNote: 'Stalled proposals over all open proposals in the channel.',
      filter: 'channel', noun: 'proposal',
      ordering: (a, b) => Number(b.stalled) - Number(a.stalled) || b.ageDays - a.ageDays || a.id.localeCompare(b.id),
      summary: rows => [
        ['Proposals', rows.length, 'With a resolved partner'],
        ['Open proposals', rows.filter(row => openStages.has(row.stage)).length, 'Four active stages'],
        ['Stalled', rows.filter(row => row.stalled).length, 'Five or more days at open stage', 'risk'],
        ['Bound', rows.filter(row => row.stage === 'Bound').length, 'Completed as bound'],
      ],
      headers: ['Proposal', 'Broker', 'Current stage', 'Stage age', 'Follow-up'],
      list: row => [row.broker, row.stage, row.ageDays + ' days', row.stalled ? 'Stalled' : '—'],
      detail: row => [['Sales portal proposal', row.id], ['Partner registry partner', row.brokerId], ['Distribution channel', row.channel],
        ['Current stage', row.stage], ['Stage since', date(row.stageSince)], ['Stage age', row.ageDays + ' days']],
      guidance: row => row.stalled ? 'Confirm the outstanding requirement with the proposal owner and broker.' : 'Use the current stage and partner record to decide whether follow-up is needed.',
    },
    renewals: {
      subtitle: 'Prioritize upcoming renewals with unresolved payment activity.',
      chart: 'Policies with payment friction by branch', chartNote: 'Failed or abandoned without a cycle settlement, over all due policies.',
      filter: 'branch', noun: 'policy',
      ordering: (a, b) => Number(b.paymentFriction) - Number(a.paymentFriction) || a.daysToRenewal - b.daysToRenewal || a.id.localeCompare(b.id),
      summary: rows => [
        ['Due in 30 days', rows.length, 'Policies in the selected scope'],
        ['Due within 7 days', rows.filter(row => row.daysToRenewal <= 7).length, 'Including today’s due policies'],
        ['Payment friction', rows.filter(row => row.paymentFriction).length, 'An unresolved failure or abandonment', 'risk'],
        ['Settled', rows.filter(row => row.latestPayment === 'Settled').length, 'Settlement recorded for the cycle'],
      ],
      headers: ['Policy', 'Branch', 'Due date', 'Payment state', 'Days to renewal'],
      list: row => [row.branch, date(row.dueOn), row.latestPayment, fmt(row.daysToRenewal)],
      detail: row => [['Policy', row.id], ['Renewal due date', date(row.dueOn)], ['Payment state', row.latestPayment],
        ['Service portal event', row.eventId], ['Event time', utc(row.eventOn)], ['Distribution channel', row.channel]],
      guidance: row => row.paymentFriction ? 'Confirm the unresolved payment and review whether an outreach is appropriate.' :
        'Check the recorded renewal state to decide whether any servicing action remains.',
    },
    experience: {
      subtitle: 'Bring contact history and survey coverage together for service recovery.',
      chart: 'Low satisfaction by branch', chartNote: 'Scores of one or two over responding claims. A zero denominator appears as a dash.',
      filter: 'branch', noun: 'claim',
      ordering: (a, b) => Number(b.low) - Number(a.low) || b.contactCount - a.contactCount || a.id.localeCompare(b.id),
      summary: rows => {
        const invited = rows.filter(row => row.invited).length;
        const responded = rows.filter(row => row.responded).length;
        const low = rows.filter(row => row.low).length;
        return [
          ['Contacted claims', rows.length, 'Claims linked to the contact cohort'],
          ['Repeat contact', rows.filter(row => row.repeat).length, 'Two or more contacts in the cohort'],
          ['Response coverage', pct(responded, invited), `${fmt(responded)} responding of ${fmt(invited)} invited claims`],
          ['Low satisfaction', pct(low, responded), `${fmt(low)} low scores of ${fmt(responded)} responding claims`, 'risk'],
        ];
      },
      headers: ['Claim', 'Branch', 'Contacts', 'Survey response', 'Latest contact reason'],
      list: row => [row.branch, fmt(row.contactCount), row.responded ? row.score + '/5' : '—', row.reason],
      detail: row => [['Claim', row.id], ['Genesys interaction', row.interactionId], ['Contact reason', row.reason],
        ['Survey invitation', row.invitationId], ['Survey response', row.responseId], ['Score', row.responded ? row.score + '/5' : '—']],
      guidance: row => row.low && row.repeat ? 'Read the latest interaction before arranging service recovery.' :
        'Use the contact and response record to decide whether additional review is useful.',
    },
  };

  function supportPage(domain) {
    const view = workplaces[domain];
    const metric = metrics[domain];
    const selection = state.domains[domain] ?? {};
    const filter = selection.filter ?? '';
    const filters = { ...defaultFilters(), group: view.filter, [view.filter]: filter };
    const rows = rowByDomain[domain].filter(row => !filter || row[view.filter] === filter).sort(view.ordering);
    const selected = rows.find(row => row.id === selection.id);
    const result = analyse(domain, filters);
    const groupSeries = analyse(domain, { ...defaultFilters(), group: view.filter }).series;
    const summary = view.summary(rows);
    const reviewList = rows.slice(0, 20);
    const items = reviewList.map(row => [
      button(row.id, 'support-row', 'record-' + row.id, { value: row.id, style: 'link' }),
      ...view.list(row).map(textValue),
    ]);
    const quickRows = rows.slice(0, 3).map(row => {
      const key = 'open-' + row.id;
      const context = domain === 'underwriting' ? row.stage + ' · ' + row.ageDays + ' days' :
        domain === 'renewals' ? row.latestPayment + ' · ' + row.daysToRenewal + ' days to due' :
          row.contactCount + ' contacts · ' + (row.responded ? row.score + '/5' : 'no response');
      return [button(row.id, 'support-row', key, { value: row.id, style: 'link' }), escape(context)];
    });
    const renewalEvents = domain === 'renewals' && selected ? cite.renewalExamples[selected.id] : null;
    const selectedDetail = selected ? `<section class="panel soft" data-test="support-detail">
      ${panelHead(`${selected.id} · Evidence`, view.guidance(selected), tag('Synthetic record'))}
      ${details(view.detail(selected))}
      ${renewalEvents?.length ? table(['Service portal event', 'Recorded UTC', 'Payment state'], renewalEvents.map(event =>
        [event.event_id, utc(event.event_at), event.payment_status].map(escape)), 'renewal-events') : ''}
      </section>` : '';
    const caseExamples = {
      underwriting: [['PRP-3001', 'Open risk-review example']],
      renewals: [['POL-1042', 'Open abandoned attempt'], ['POL-2001', 'Open settled example']],
      experience: [['CLM-1042', 'Open linked survey example']],
    };
    const examples = caseExamples[domain].filter(([id]) => rows.some(row => row.id === id)).map(([id, label]) =>
      button(label, 'support-row', 'example-' + id, { value: id, style: 'chip' })).join('');
    const funnel = domain === 'underwriting' ? `<section class="panel" data-test="underwriting-funnel">
      ${panelHead('Current proposal stages', 'Accepted proposals by latest stage. The chart uses snapshot counts.')}
      <div class="controls">${['Submitted', 'Document review', 'Risk review', 'Quote issued', 'Bound', 'Declined', 'Withdrawn'].map(stage =>
        tag(stage + ' · ' + fmt(rows.filter(row => row.stage === stage).length), 'neutral')).join('')}</div>
      </section>` : '';
    return title(metric.domain, view.subtitle, '', button('Trace this mart', 'lineage', 'support-lineage', { value: domain })) +
      `<div class="stack">
      <div class="stats">${summary.map(([label, value, note, tone], index) =>
        stat(label, typeof value === 'number' ? fmt(value) : value, note, tone, 'support-stat-' + index)).join('')}</div>
      ${funnel}
      <div class="two">
        <section class="panel">
          ${panelHead(view.chart, view.chartNote)}
          ${bars(groupSeries, { rate: metric.rate, onClick: 'support-filter', key: 'support-chart' })}
        </section>
        <section class="panel">
          ${panelHead('Records to review', `Current scope · ${fmt(result.numerator)} of ${fmt(result.denominator)}`)}
          ${quickRows.length ? table(['Open ' + view.noun, 'Current context'], quickRows, 'support-priority') : empty('No records in this selection.')}
          ${examples ? `<div class="row-meta">${examples}</div>` : ''}
        </section>
      </div>
      ${selectedDetail}
      <section class="panel">
        ${panelHead('Decision records', `Showing ${fmt(items.length)} of ${fmt(rows.length)} · select a record for evidence`,
          `<div class="controls">${select(view.filter === 'channel' ? 'Channel' : 'Branch', 'support-filter',
            [['', 'All'], ...unique(rowByDomain[domain], view.filter)], filter)}</div>`)}
        ${items.length ? table(view.headers, items, 'support-rows', reviewList.indexOf(selected)) : empty('No records match this selection.')}
      </section>
      </div>`;
  }

  function scopeText(domain, filters, range) {
    const frequency = range ? `${date(range[0])} to ${date(range[1])}` : 'Full demo window';
    return [filters.branch || 'All branches', filters.channel || 'All channels',
      metrics[domain].dateLabel + ' · ' + frequency].join(' / ');
  }

  function evidenceList(domain, rows, key) {
    if (!rows.length) return empty('No records contribute to this denominator.');
    return table(['Record', 'Branch', 'Channel', metrics[domain].dateLabel, 'KPI result'], rows.slice(0, 8).map(row => [
      domain === 'claims'
        ? button(row.id, 'open-claim', 'answer-' + row.id, { value: row.id, style: 'link' })
        : button(row.id, 'open-support', 'answer-' + row.id, { value: domain + ':' + row.id, style: 'link' }),
      textValue(row.branch), textValue(row.channel), escape(date(row[metrics[domain].dateField])),
      metrics[domain].hit(row) ? tag('In numerator') : 'Denominator only',
    ]), key);
  }

  function answerPanel(ask, pinned = false) {
    const { domain, filters, inspect, pin } = ask;
    const metric = metrics[domain];
    const result = analyse(domain, filters);
    const answerValue = metric.rate ? pct(result.numerator, result.denominator) : fmt(result.numerator);
    const top = result.series.find(row => row.numerator > 0);
    const tools = pinned ? '' : `<div class="actions">
      ${button(pin ? 'Chart pinned' : 'Pin chart', 'pin', 'pin-chart', { disabled: pin, style: 'primary' })}
      ${button(inspect ? 'Hide SQL & rows' : 'Inspect SQL & rows', 'inspect', 'inspect-answer', { selected: inspect })}
      ${button('Trace this KPI', 'lineage-ask', 'answer-lineage', { value: domain })}</div>`;
    return `<section class="panel" data-test="${pinned ? 'pinned-chart' : 'bi-answer'}">
      ${panelHead(`${metric.name} by ${filters.group}`, scopeText(domain, filters, result.evidence.range),
        tag(`${metric.rate ? answerValue + ' · ' : ''}${fmt(result.numerator)} of ${fmt(result.denominator)}`))}
      ${bars(result.series, { rate: metric.rate, key: pinned ? 'pinned-bars' : 'answer-bars' })}
      ${!pinned ? `<div class="row-meta">
        <p class="sub">${top ? `<strong>${escape(top.name)}</strong> has the highest ${metric.rate ? 'rate' : 'count'} in this scope.` :
            escape(result.denominator ? 'No records meet the KPI in this scope.' : 'The KPI has no eligible rows in this scope.')}</p>
        ${tools}
        ${pin ? `<a class="pin-meta" href="#dashboard" data-test="open-dashboard">Open My Dashboard</a>` : ''}
      </div>` : ''}
      </section>
      ${!pinned && inspect ? `<section class="panel soft" data-test="bi-evidence">
        ${panelHead('Query and contributing records', `${fmt(result.numerator)} numerator records · ${fmt(result.denominator)} eligible records`)}
        <div class="two">
          <div class="stack"><div class="req-summary" style="grid-template-columns:1fr 1fr"><p><strong>Numerator</strong>${escape(metric.numerator)}</p>
            <p><strong>Denominator</strong>${escape(metric.denominator)}</p></div>
            <pre><code data-test="bi-sql">${escape(sql(domain, filters))}</code></pre>
          </div>
          <div><h3 style="margin-bottom:.45rem">Sample from the same scope</h3>${evidenceList(domain, result.evidence.rows, 'bi-records')}</div>
        </div></section>` : ''}`;
  }

  function askPage() {
    const { domain, filters, result } = state.ask;
    const metric = metrics[domain];
    const rows = rowByDomain[domain];
    const prompts = Object.entries(metrics).map(([key, item]) =>
      button(item.question, 'prompt', 'prompt-' + key, { value: key, selected: key === domain, style: 'prompt' })).join('');
    return title('Ask Data', 'Start with a guided business question, refine the scope, and verify the calculated answer against its Gold records.',
      '', tag('Guided AI-for-BI replay')) +
      `<div class="stack">
      <section class="panel" data-test="ask-controls">
        ${panelHead('Choose a business question', 'Guided prompts replay the AI intent. Filters and results recalculate locally.')}
        <div class="chips">${prompts}</div>
        <div class="controls" style="margin-top:.84rem">
          ${select('Branch', 'ask-branch', [['', 'All branches'], ...unique(rows, 'branch')], filters.branch)}
          ${select('Distribution channel', 'ask-channel', [['', 'All channels'], ...unique(rows, 'channel')], filters.channel)}
          ${select('Date scope', 'ask-days', [['0', 'Full demo window'], ...[7, 14, 30].map(days =>
            [String(days), (metric.forward ? 'Next ' : 'Last ') + days + ' days'])], filters.days)}
          ${select('Chart by', 'ask-group', [['branch', 'Branch'], ['channel', 'Channel']], filters.group)}
          ${button('Calculate answer', 'answer', 'calculate-answer', { style: 'primary' })}
        </div>
      </section>
      ${result ? answerPanel(state.ask) : ''}
      </div>`;
  }

  function dashboard() {
    const cards = [...state.pins.entries()].map(([id, pin]) =>
      `<div class="stack">${answerPanel(pin, true)}
      ${button('Remove chart', 'unpin', 'unpin-' + pin.domain, { value: id, style: 'link' })}</div>`);
    return title('My Dashboard', 'Pinned charts keep the question and filter scope from the moment you saved them.', '',
      actionLink('Open Ask Data', 'ask', 'dashboard-to-ask', 'secondary')) +
      (cards.length ? `<div class="two even pinned">${cards.join('')}</div>` : `<section class="panel">${empty('No charts pinned for this session.')}${actionLink('Ask a question', 'ask', 'first-chart')}</section>`);
  }

  const stages = [['source', 'Source'], ['bronze', 'Bronze'], ['silver', 'Silver'], ['gold', 'Gold'], ['use', 'Decision']];
  const lineageLabels = { investment: 'Investments · proposed', distribution: 'Distribution · proposed' };

  function claimLineage(stage) {
    const quality = source.quality;
    const proof = cite.heroLineage;
    if (stage === 'gold' || stage === 'use') {
      const result = analyse('claims', state.blueprint.filters);
      return `<div class="two">
        <div>${details([['Gold portfolio', fmt(quality.joinedClaims) + ' claims'], ['Open claims', fmt(result.denominator)], ['At risk', fmt(result.numerator)]])}
        <p class="sub" data-test="lineage-scope">${escape(scopeText('claims', state.blueprint.filters, result.evidence.range))}</p></div>
        <div>${details([['Example Gold row', hero.id], ['Branch', hero.branch], ['Review band', hero.band], ['Policy reference', hero.policyId]])}
        ${result.evidence.rows.some(row => row.id === hero.id) ? '' : '<p class="sub">The featured trace case sits outside the selected KPI scope.</p>'}</div>
      </div>`;
    }
    if (stage === 'silver') {
      return `${details([['Join key', hero.id], ['Policy link', hero.policyId], ['Accepted workflow events', fmt(quality.acceptedEvents)],
        ['Matched interactions', fmt(quality.acceptedContacts)], ['Scoring window', source.scoreHours + ' hours']])}
        <p class="note">The claim timeline carries ${fmt(hero.contacts48h)} contacts at scoring and ${fmt(hero.contactsToDate)} at the review snapshot.</p>`;
    }
    const layer = stage === 'bronze' ? 'bronze' : 'source';
    const repair = proof.fast_track_events[layer].find(row => row.event_id === 'FT-1042-02');
    const contact = proof.genesys_contacts[layer].find(row => row.interaction_id === 'GX-1042-04');
    const policy = proof.policy_snapshot[layer][0];
    const rows = [
      ['Fast-track', repair.event_id, repair.claim_id, utc(repair.event_at), repair.event_type],
      ['Genesys', contact.interaction_id, contact.claim_id, utc(contact.contact_at), contact.reason],
      ['Policy snapshot', policy.policy_id, policy.policy_id, 'Reference snapshot', policy.channel],
    ];
    return `${stage === 'bronze' ? details([['Workflow rows landed', fmt(quality.rawEvents)], ['Contact rows landed', fmt(quality.rawContacts)],
      ['Raw exceptions retained', quality.duplicateEvents + quality.orphanContacts]]) : ''}
      ${table(['Extract', 'Source identifier', 'Business key', 'Time', 'Recorded value'], rows.map(row => row.map(textValue)), 'lineage-raw')}`;
  }

  function supportingLineage(domain, stage) {
    const view = workplaces[domain];
    const row = [...rowByDomain[domain]].sort(view.ordering)[0];
    const q = other.quality;
    const counts = {
      underwriting: [['Proposals landed', q.uw.rawProposals], ['Partner rows', q.uw.partnerRows], ['Accepted proposals', q.uw.acceptedProposals]],
      renewals: [['Payment events landed', q.renewal.rawPaymentEvents], ['Accepted payment events', q.renewal.acceptedPaymentEvents], ['Gold policies in window', q.renewal.dueInWindow]],
      experience: [['Invitations landed', q.cx.rawInvitations], ['Responses landed', q.cx.rawResponses], ['Contacted claims', q.cx.contactedClaims]],
    };
    if (stage === 'bronze' || stage === 'silver') return details(counts[domain].map(([label, value]) => [label, fmt(value)]));
    if (stage === 'source') return details(view.detail(row));
    const metric = metrics[domain];
    const result = analyse(domain, state.blueprint.filters);
    return details([['Gold record example', row.id], ['In this scope', result.evidence.rows.some(item => item.id === row.id) ? 'Yes' : 'No'],
      ['Scope numerator', fmt(result.numerator)], ['Scope denominator', fmt(result.denominator)]]) +
      `<p class="sub" data-test="lineage-scope">${escape(scopeText(domain, state.blueprint.filters, result.evidence.range))}</p>`;
  }

  function blueprint() {
    const { domain, stage } = state.blueprint;
    const map = lineage[domain];
    const activeIndex = stages.findIndex(item => item[0] === stage);
    const scope = metrics[domain];
    const selectors = Object.entries(lineage).map(([key]) =>
      button(metrics[key]?.domain || lineageLabels[key], 'lineage-in-place', 'blueprint-' + key, {
        value: key, selected: key === domain, style: 'chip',
      })).join('');
    const nodes = stages.map(([key, label], index) =>
      `<button class="stage" type="button" aria-pressed="${stage === key}" data-action="lineage-stage" data-test="stage-${key}" data-value="${key}">
       <span>${label}</span><strong>${escape(map.names[index])}</strong></button>`).join('');
    const proof = domain === 'claims' ? claimLineage(stage) : scope ? supportingLineage(domain, stage) : '';
    return title('Platform blueprint', 'Follow a business result from its documented Gold measure through the joins, the landing layer and the source record.') +
      `<div class="stack">
        <section class="panel">
        ${panelHead('Oracle AI Data Platform medallion design', 'Select a business route and then open each layer.')}
        <div class="chips" style="margin-bottom:14px">${selectors}</div>
        <div class="stage-strip" data-test="lineage-flow">${nodes}</div>
        </section>
        <section class="panel" data-test="lineage-detail">
          ${panelHead(stages[activeIndex][1] + ' · ' + map.names[activeIndex], map.text[activeIndex],
            tag(scope ? 'Synthetic exercise' : 'Proposed', scope ? '' : 'neutral'))}
          ${proof}
          ${scope && stage === 'gold' ? `<div class="row-meta"><code>${escape(scope.table)}</code>
            ${button('Ask about this KPI', 'ask-metric', 'blueprint-to-ask', { value: domain, style: 'link' })}</div>` : ''}
        </section>
        <div class="two even">
          <section class="panel soft">${panelHead('Map to the existing OCI estate', 'Evaluate Object Storage for raw history and the approved ingestion path for Oracle data already on OCI. Validate the source contract, freshness and access before an implementation.')}</section>
          <section class="panel soft">${panelHead('Serve the same Gold contract', 'A designed serving layer can publish approved measures to analytics, point-in-time features to ML and scoped claim evidence to the review workflow.')}</section>
        </div>
      </div>`;
  }

  function review() {
    const claim = rowByDomain.claims.find(row => row.id === state.reviewId);
    const entry = state.reviews.get(claim.id);
    const isDraft = entry && !entry.receipt;
    const isQueued = Boolean(entry?.receipt);
    const lastEstimate = [...claim.evidence].reverse().find(event => event.source === 'Fast Track' && /estimate/i.test(event.description));
    const lastContact = [...claim.evidence].reverse().find(event => event.source === 'Genesys');
    const claimsList = [hero, ...rowByDomain.claims.filter(row => row.id !== hero.id).sort((a, b) => a.id.localeCompare(b.id))];
    const rule = claim.docPending ? 'DEMO-OPS-07 §2.1 · Pending repair estimate' : 'DEMO-OPS-07 §2.2 · Verify current ownership';
    const flow = entry ? `<div class="flow-steps" data-test="agent-steps">
      <div class="flow-step"><strong>Claims data agent</strong><p>Gold ${escape(claim.id)} · ${escape(claim.band)} · ${fmt(claim.contactsToDate)} contacts. ${escape(
        [lastEstimate && 'Estimate ' + lastEstimate.id, lastContact && 'Latest contact ' + lastContact.id].filter(Boolean).join(' · '))}</p></div>
      <div class="flow-step"><strong>Procedure agent</strong><p>${rule}. ${claim.docPending ? 'Verify the outstanding estimate and record the next check.' : 'Verify who owns the claim and confirm the next review milestone.'}</p></div>
      </div>` : '';
    const form = isDraft ? `<form data-test="agent-form" class="stack">
      <label class="field">Coordinator draft · edit before approval
        <textarea name="draft" data-test="agent-draft" maxlength="450" required rows="3">${escape(entry.draft)}</textarea>
      </label>
      <div class="actions"><button type="submit" class="button" data-test="approve-task">Approve demo task</button>
      ${button('Dismiss draft', 'discard', 'discard-draft')}</div>
    </form>` : '';
    const receipt = isQueued ? `<div class="receipt" data-test="task-receipt">
      <strong>Task queued</strong><p>${escape(entry.receipt)} · ${escape(claim.id)} · Demo reviewer</p>
      <p>${escape(entry.draft)}</p><p class="sub">Saved in this browser session’s internal demo queue.</p></div>` : '';
    return title('Insight Agent', 'Prepare an internal follow-up from the selected claim, source evidence and the sample claims procedure.',
      '', tag('Offline multi-agent replay')) + `<div class="stack">
      <section class="panel" data-test="review-case">
        ${panelHead(`${claim.id} · ${claim.branch}`, `${claim.product} · ${claim.policyId}`, status(claim.band))}
        <div class="two"><div>${details([['Age at snapshot', claim.ageDays.toFixed(1) + ' days'], ['Due date', date(claim.dueAt)],
          ['Contacts at 48h', claim.contacts48h], ['Contacts by snapshot', claim.contactsToDate]])}</div>
          <div class="controls">${select('Open claim', 'review-case-select', claimsList.map(row => [row.id, row.id + ' · ' + row.branch]), claim.id)}</div>
        </div>
      </section>
      <div class="two even">
        <section class="panel" data-test="agent-evidence">${panelHead('Source evidence', 'Workflow events and matched service contacts · UTC')}
          <ol class="timeline">${claim.evidence.map(event => `<li><h3>${escape(event.id)} <span class="sub">· ${escape(event.source)} · ${escape(utc(event.at))}</span></h3>
            <p>${escape(event.description)} ${event.after48h ? '<span class="later">After scoring cutoff.</span>' : ''}</p></li>`).join('')}</ol>
        </section>
        <section class="panel" data-test="agent-flow">${panelHead('Review workflow', entry ? 'Evidence retrieval, procedure and proposed action' : 'Replay the scoped retrieval and prepare a draft for human review.')}
          ${entry ? flow + form + receipt : button('Prepare claim review', 'prepare', 'run-agent', { style: 'primary' })}
        </section>
      </div></div>`;
  }

  function value() {
    const cards = [
      ['Claims Operations', 'Review time', 'Minutes from opening a comparable case to approving an internal task. Record the median and tail on matched work.'],
      ['Data Science', 'Breaches found', 'Compare model and rules at the same review capacity on a later labeled claims cohort. Record precision and recall.'],
      ['Data Platform', 'Cost per 1,000 claims', 'Measure ingestion, compute, storage, data movement and serving at the same refresh and workload size.'],
    ];
    return title('Value & path', 'Use a comparable workload to establish whether the data path improves the review process and operating economics.') +
      `<div class="stack"><div class="three" data-test="value-measures">${cards.map(([owner, label, measure]) =>
        `<section class="panel value-card"><span class="eyebrow">${escape(owner)}</span><h2>${escape(label)}</h2><p class="sub">${escape(measure)}</p></section>`).join('')}</div>
      <section class="panel" data-test="value-next">${panelHead('What to validate with the owners', 'Start with the motor-claims slice and keep the metric, scope and action controls visible.')}
        ${table(['Owner to involve', 'Evidence to bring', 'Decision'], [
          ['Claims and policy owners', 'Authoritative claim and policy sources, turnaround clock, follow-up approvals', 'Confirm source IDs and the eligible case population'],
          ['Platform and security', 'Approved OCI access path, grants, refresh target and data movement', 'Decide which existing OCI components can be reused'],
          ['Data Science and Analytics', 'Point-in-time joins, a later labeled cohort and KPI definitions', 'Reconcile the dashboard and compare review capacity'],
        ].map(row => row.map(escape)), 'value-contracts')}
      </section>
      <p class="note">These are measures to establish with operational data. The demo figures come from the bundled synthetic records.</p>
      </div>`;
  }

  const routes = {
    overview, requirements, claims: claimsPage,
    underwriting: () => supportPage('underwriting'), renewals: () => supportPage('renewals'),
    experience: () => supportPage('experience'), ask: askPage, dashboard, blueprint, review, value,
  };

  function draw(focusKey) {
    const active = state.active;
    screen.innerHTML = routes[active]();
    document.querySelectorAll('.sidebar a').forEach(link => {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (focusKey) screen.querySelector(`[data-test="${CSS.escape(focusKey)}"]`)?.focus({ preventScroll: true });
  }

  function routeHash(route) {
    return route === 'claims' && state.claimsTab !== 'queue' ? '#claims/' + state.claimsTab : '#' + route;
  }

  function go(route) {
    if (!Object.hasOwn(routes, route)) return;
    if (location.hash !== routeHash(route)) history.pushState(null, '', routeHash(route));
    state.active = route;
    draw();
    window.scrollTo(0, 0);
    document.querySelector('#main').focus({ preventScroll: true });
  }

  function retarget(focusKey) {
    const element = screen.querySelector(`[data-test="${CSS.escape(focusKey)}"]`);
    if (element && element.getBoundingClientRect().top > window.innerHeight - 170) {
      element.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  }

  function changeLineage(domain, stage = 'gold', filters = defaultFilters()) {
    state.blueprint = { domain, stage, filters };
    go('blueprint');
  }

  function openClaim(id) {
    state.reviewId = id;
    go('review');
  }

  function openSupport(domain, id) {
    state.domains[domain] = { id };
    go(domain);
    retarget('support-detail');
  }

  const queryPin = () => JSON.stringify([state.ask.domain, state.ask.filters]);
  const pinMatches = () => state.pins.has(queryPin());
  const redraw = element => draw(element.dataset.test);
  const actions = {
    reset() {
      state = makeState();
      go('overview');
      notice('Demo reset. Pinned charts and queued tasks cleared.');
    },
    requirement(value, element) { state.requirement = value; redraw(element); },
    'claim-tab'(value, element) {
      state.claimsTab = value;
      history.replaceState(null, '', routeHash('claims'));
      redraw(element);
    },
    'claim-branch'(value, element) {
      state.claimBranch = state.claimBranch === value ? '' : value;
      redraw(element);
    },
    capacity(value, element) {
      state.capacity = Number(value);
      redraw(element);
      notice(screen.querySelector('[data-test="model-result"]').textContent + ' ' +
        screen.querySelector('[data-test="model-recall"]').textContent);
    },
    cutoff(value, element) {
      state.cutoff = Number(value);
      redraw(element);
      notice(screen.querySelector('[data-test="cutoff-queue"]').textContent);
    },
    'open-claim': openClaim,
    'support-filter'(value, element) {
      const domain = state.active;
      const previous = state.domains[domain]?.filter ?? '';
      state.domains[domain] = { filter: previous === value ? '' : value };
      redraw(element);
    },
    'support-row'(value, element) {
      const domain = state.active;
      state.domains[domain] = { ...state.domains[domain], id: value };
      redraw(element);
      retarget('support-detail');
    },
    'open-support'(value) { openSupport(...value.split(':')); },
    prompt(value, element) {
      state.ask = { domain: value, filters: defaultFilters(), result: false, inspect: false, pin: false };
      redraw(element);
    },
    answer(value, element) {
      state.ask.result = true;
      state.ask.pin = pinMatches();
      redraw(element);
      notice('Answer calculated from the Gold mart.');
    },
    pin(value, element) {
      if (!state.ask.result) return;
      state.pins.set(queryPin(), { domain: state.ask.domain, filters: { ...state.ask.filters } });
      state.ask.pin = true;
      redraw(element);
      notice('Chart pinned to My Dashboard.');
    },
    unpin(value) {
      state.pins.delete(value);
      state.ask.pin = pinMatches();
      draw();
      notice('Chart removed from My Dashboard.');
    },
    inspect(value, element) {
      state.ask.inspect = !state.ask.inspect;
      redraw(element);
      if (state.ask.inspect) retarget('bi-evidence');
    },
    lineage(value) { changeLineage(value); },
    'lineage-ask'(value) { changeLineage(value, 'gold', { ...state.ask.filters }); },
    'lineage-silver'(value) { changeLineage(value, 'silver'); },
    'lineage-in-place'(value, element) {
      state.blueprint = { domain: value, stage: 'gold', filters: defaultFilters() };
      redraw(element);
    },
    'lineage-stage'(value, element) {
      state.blueprint.stage = value;
      redraw(element);
    },
    'ask-metric'(value) {
      state.ask = { domain: value, filters: { ...state.blueprint.filters }, result: true, inspect: false, pin: false };
      state.ask.pin = pinMatches();
      go('ask');
    },
    prepare() {
      const claim = rowByDomain.claims.find(row => row.id === state.reviewId);
      if (state.reviews.has(claim.id)) return;
      state.reviews.set(claim.id, { draft: claim.docPending
        ? 'Verify ownership with the claims desk. Ask the handler to confirm the garage repair estimate and record the next check.'
        : 'Verify the current owner and record the outstanding review milestone and next check.' });
      draw('agent-draft');
      notice('Claim data and sample procedure retrieved. Review the draft before approval.');
    },
    discard() {
      const entry = state.reviews.get(state.reviewId);
      if (entry && !entry.receipt) state.reviews.delete(state.reviewId);
      draw('run-agent');
    },
  };

  document.addEventListener('click', event => {
    const control = event.target.closest('button[data-action]');
    if (control && Object.hasOwn(actions, control.dataset.action)) {
      actions[control.dataset.action](control.dataset.value, control);
      return;
    }
    const link = event.target.closest('a[href^="#"]');
    if (link && Object.hasOwn(routes, link.hash.slice(1)) && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      go(link.hash.slice(1));
    }
  });

  const filterFields = {
    'ask-branch': 'branch', 'ask-channel': 'channel', 'ask-days': 'days', 'ask-group': 'group',
  };
  screen.addEventListener('change', event => {
    const element = event.target;
    const { field } = element.dataset;
    if (!field) return;
    if (Object.hasOwn(filterFields, field)) {
      state.ask.filters[filterFields[field]] = element.value;
      state.ask.pin = pinMatches();
    } else if (field === 'queue-branch') state.claimBranch = element.value;
    else if (field === 'queue-band') state.claimBand = element.value;
    else if (field === 'support-filter') state.domains[state.active] = { filter: element.value };
    else if (field === 'review-case-select') state.reviewId = element.value;
    redraw(element);
  });

  screen.addEventListener('input', event => {
    if (event.target.name !== 'draft') return;
    const entry = state.reviews.get(state.reviewId);
    if (entry && !entry.receipt) {
      entry.draft = event.target.value;
      event.target.setCustomValidity('');
    }
  });

  screen.addEventListener('submit', event => {
    if (event.target.dataset.test !== 'agent-form') return;
    event.preventDefault();
    const entry = state.reviews.get(state.reviewId);
    if (!entry || entry.receipt) return;
    const draft = event.target.elements.draft;
    if (!draft.value.trim()) {
      draft.setCustomValidity('Enter the proposed internal follow-up.');
      draft.reportValidity();
      return;
    }
    entry.draft = draft.value.trim();
    entry.receipt = 'JC-TASK-' + state.reviewId.slice(4);
    draw();
    retarget('task-receipt');
    notice('Internal demo task queued. ' + entry.receipt);
  });

  function openLocation() {
    const [route, tab] = location.hash.slice(1).split('/');
    if (route === 'claims') state.claimsTab = ['eda', 'model'].includes(tab) ? tab : 'queue';
    state.active = Object.hasOwn(routes, route) ? route : 'overview';
    draw();
  }
  window.addEventListener('popstate', openLocation);
  openLocation();
})();
