/** npx mocha --retries 2

 *✅ Mocha Retry – Key Notes
1️⃣ Purpose

Retry is used to re-run failed tests automatically.

Helps handle flaky tests (network/UI delays).

2️⃣ Apply to Single Test
this.retries(2);


Retries test 2 times if it fails.

3️⃣ Apply to Feature (describe)
this.retries(3);


Applies to all tests in that block.

4️⃣ Command Line Retry
npx mocha --retries 2


Applies to all tests.

5️⃣ Must Use function()

❌ Don’t use arrow functions:

() => {}


✔ Use:

function () {}


Because this is needed for retries.

6️⃣ Total Runs

If retries = 2
👉 Max attempts = 3 (1 + 2 retries)

7️⃣ Retry Works Only on Fail

Passed tests are not retried.

Only failed tests run again.

8️⃣ Best Practice

✔ Use for unstable tests
❌ Don’t hide real bugs
✔ Keep retries low (1–2)

📌 One-Line Summary

Mocha retry re-runs failed tests using this.retries(n) and works only with function() syntax.
 */
const assert = require("assert");

describe("Login Feature with Retry", function () {

    // Apply retry for all tests in this feature
    this.retries(2);

    it("should login successfully", function () {

        // Simulate unstable behavior (like slow server/UI)
        const isServerUp = Math.random() > 0.6;

        console.log("Trying login...");

        // Fail sometimes
        assert.strictEqual(isServerUp, true, "Server not responding");
    });


    it("should logout successfully", function () {

        // Stable test (no retry needed)
        assert.strictEqual(true, true);
    });

});
