/**
 📊 Summary Table
Type	         Keyword	          Purpose
Inclusive	       (none)	        Run all tests
Exclusive	        .only	        Run only selected
Pending	        .skip / no fn	        Skip test
 
If a test has .only(), only that test will run, and all others will be ignored.

📌 Technical Explanation (Mocha)

When you use:

it.only(...)
or
describe.only(...)
Mocha will:

✅ Run ONLY that test
❌ Ignore normal tests
❌ Ignore skipped tests
❌ Ignore pending tests
*/

describe("User Module", function () {

    it("create user", function () {
        console.log("Run");
    });

    it("delete user", function () {
        console.log("Only this runs");
    });

    it.skip("update user", function () {
        console.log("Skipped");
    });

    it("view user"); // Pending
});
