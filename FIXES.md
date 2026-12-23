# FIXES

## Bug 1: Missing comma
- File: src/models/ServiceRequest.js
- Why it happened: No comma after `priority`, so the app crashed.
- Fix: Added the comma.

## Bug 2: Everyone was admin
- File: src/middleware/auth.js
- Why it happened: `=` was used instead of `===`.
- Fix: Used `===`.

## Bug 3: Status could skip steps
- File: src/utils/workflow.js
- Why it happened: Any later status was allowed.
- Fix: Allow only the next status.

## Bug 4: Wrong stats count
- File: src/routes/requests.js
- Why it happened: Closed requests were counted as open.
- Fix: Count only open statuses.

## Bug 5: Students could see others' requests
- File: src/routes/requests.js
- Why it happened: No owner check on `GET /api/requests/:id`.
- Fix: Added the owner check.

## Bug 6: Password sent in responses
- File: src/models/User.js
- Why it happened: The full user, with password, was returned.
- Fix: Removed the password from the output.

## Bug 7: Invalid id gave 500
- File: src/middleware/errorHandler.js
- Why it happened: Invalid ids were not handled and the stack trace was sent.
- Fix: Return 400 and don't send the stack.

## Warning: Duplicate email index
- File: src/models/User.js
- Why it happened: The email index was defined twice.
- Fix: Removed the extra one.
