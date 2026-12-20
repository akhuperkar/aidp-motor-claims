# Reproduce the input

The six files under synthetic/ form an immutable snapshot. Keep their exact bytes, including CSV line endings. Three event and policy extracts, the offline scoring export and two manifests form a single fixture.

```sh
python3 data/generator/build_demo_data.py
python3 scripts/verify_workbench.py
python3 -m unittest discover -s tests
```

The generator uses Python's standard library and seed 2042. It writes only to build/replay by default. It also produces Silver data, EDA segments, holdout rankings, branch rollups and a demo payload. A regenerated score can differ slightly across platforms. Use the checked-in six files for the pinned cloud workflow. To introduce a new dataset, create a separate release, update the digest and every expected metric, and retrain with an appropriate time split.

The duplicate event and orphan contact are intentional quality cases. See [expected results](expected-results/snapshot.json) and [measurement definitions](../docs/metrics-and-methodology.md).
