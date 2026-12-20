# Contributing

Open a focused pull request with a clear reproduction and expected result. Run `python3 -m unittest discover -s tests -v` and check the [validation guide](validation/README.md).

Use synthetic examples only. Exclude real claims, account and tenancy identifiers, credentials, screenshots of personal information and private logs. Treat the bundled release as immutable. Propose changed fixture data under a new version and reconcile the corresponding model, expected results, agent examples and captions. Document cloud prerequisites and say which tests ran locally.
