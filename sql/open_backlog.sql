SELECT
    k.fixture_id,
    DATE_FORMAT(k.as_of, 'yyyy-MM-dd') AS as_of_date,
    k.open_claims,
    k.overdue_claims,
    k.at_risk_claims
FROM jc_motor_claims.gold.executive_kpis k
JOIN jc_motor_claims.gold.release_status r
    ON r.fixture_id = k.fixture_id AND r.status = 'READY'
WHERE k.fixture_id = '0bc607fc85e848f84a42'
LIMIT 2
