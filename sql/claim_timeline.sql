SELECT t.fixture_id, t.as_of, t.claim_id, t.event_at, t.source_system, t.evidence_id,
       t.event_kind, t.summary, t.after_score_cutoff, COUNT(*) OVER () AS full_timeline_count
FROM jc_motor_claims.serving.claim_timeline t
JOIN jc_motor_claims.serving.release_status r
  ON r.fixture_id = t.fixture_id AND r.status = 'READY'
WHERE t.claim_key = {{claim_key}}
ORDER BY t.event_at DESC, t.source_system, t.evidence_id
LIMIT 20
