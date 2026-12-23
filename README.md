# hw05-delivery

Delivery fee calculator in JavaScript (`delivery.js`). It takes order amount, distance in kilometers, and membership status, calculates the delivery fee, decides whether delivery is free, and prints a summary.

## Fee Rules
- Free delivery for members (`isMember === true`) or orders `>= 50`.
- Otherwise: base fee `3` + `0.5` per kilometer (`distanceKm`).

## Terminal Output
შეკვეთა: 60, მანძილი: 4 კმ, წევრი: false -> უფასო მიტანა (საფასური: 0)

## Test Cases
1. Member (`isMember = true`, `orderAmount = 20`, `distanceKm = 5`): Free delivery (`0`).
2. Large order (`isMember = false`, `orderAmount = 55`, `distanceKm = 3`): Free delivery (`0`).
3. Small order, non-member (`isMember = false`, `orderAmount = 25`, `distanceKm = 4`): Paid delivery (`5`).

## Error Example
- **Error:** `ReferenceError: orderamount is not defined` (wrong casing instead of `orderAmount`).
- **Fix:** Use the exact variable name `orderAmount`.
