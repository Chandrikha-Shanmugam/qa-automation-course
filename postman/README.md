# API checks (Module 3 Chapter 4)

In Postman choose Import, and pick the two collections and the environment.

- `toolshop-checks`: three checks of the public practice shop's API, matching `tests/api/toolshop-api.spec.ts`
- `training`: auth types, negative cases and repeated requests, against `python3 training/server.py` on your own computer

For the training collection, type the practice key from `training/server.py` into `apiKey` as the current value.
Restart the server before a second run, because the bug list is kept in memory.
