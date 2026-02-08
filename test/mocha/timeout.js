        /**
         * ✅ What is Timeout in Mocha?

👉 Timeout = Maximum time a test is allowed to run.

If the test takes longer → ❌ Mocha fails it.

Default timeout = 2000 ms (2 seconds)

✅ Example 1: Set Timeout for One Test
describe("Timeout Demo", function () {

    it("slow API test", function () {

        // Set timeout for this test (5 seconds)
        this.timeout(5000);

        setTimeout(() => {
            console.log("API Response Received");
        }, 4000);

    });

});


✔ Passes (4s < 5s)

✅ Example 2: Set Timeout for Entire Suite
describe("Login Feature", function () {

    // All tests inside get 6 seconds
    this.timeout(6000);

    it("open page", function (done) {

        setTimeout(() => {
            done();
        }, 4000);

    });

    it("load dashboard", function (done) {

        setTimeout(() => {
            done();
        }, 5000);

    });

});

✅ Example 3: Using done() with Timeout (Async Test)
it("async task", function (done) {

    this.timeout(3000);

    setTimeout(() => {
        console.log("Completed");
        done(); // Must call done()
    }, 2000);

});


⚠️ If done() not called → ❌ Timeout Error

✅ Example 4: Promise / Async-Await Timeout
it("API call", async function () {

    this.timeout(5000);

    await new Promise(resolve => setTimeout(resolve, 3000));

    console.log("Finished");
});


✔ Best modern approach

✅ Example 5: Disable Timeout (Not Recommended)
it("very long test", function () {

    this.timeout(0); // Unlimited time

    // Long execution
});


⚠️ Use only when really needed

🎯 CLI Way (Command Line Timeout)

You can also set from terminal:

npx mocha --timeout 5000


All tests → 5 seconds

🧠 Common Mistakes

❌ Using arrow function:

it("test", () => {
   this.timeout(3000); // ❌ won't work
});


✔ Correct:

it("test", function () {
   this.timeout(3000);
});

📌 Quick Notes (Interview / Revision)
Feature	                    Syntax
Default	                     2000 ms
One test	                this.timeout(ms)
Suite	                    this.timeout(ms)
Disable	                    this.timeout(0)
CLI	                         --timeout
Needs function()            	Yes
         */
        it("API call", async function () {

    this.timeout(5000);

    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log("Finished");
});
