# Reproduce the input

The six files under synthetic/ form an immutable snapshot. Keep their exact bytes, including CSV line endings. Three event and policy extracts, the offline scoring export and two manifests form a single fixture.

```sh
python3 data/generator/build_demo_data.py
python3 scripts/verify_workbench.py
python3 -m unittest discover -s tests
```

The generator uses Python's standard library and seed 2042. It writes only to build/replay by default. It also produces Silver data, EDA segments, holdout rankings, branch rollups and a demo payload. A regenerated score can differ slightly across platforms. Use the checked-in six files for the pinned cloud workflow. To introduce a new dataset, create a separate release, update the digest and every expected metric, and retrain with an appropriate time split.

### Offline model evidence

The generator writes the training split and standardized coefficients into `build/replay/app/demo-data.js`. The app reads the checked-in copy in [claims-data.js](../apps/offline-claims-app/claims-data.js) and the 154 test outcomes and rankings in [claims-reference.js](../apps/offline-claims-app/claims-reference.js). The test suite compares those rankings with `build/replay/data/holdout_rankings.csv` from a temporary rebuild and checks the 20, 39 and 60 review scenarios. Running the generator alone leaves the packaged app untouched.

The duplicate event and orphan contact are intentional quality cases. See [expected results](expected-results/snapshot.json) and [measurement definitions](../docs/metrics-and-methodology.md).
