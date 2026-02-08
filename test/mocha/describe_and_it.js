// Mathematial Operations

//1. Addition of two number
//2. Substraction of two numbers
//3. Multiplication of two numbers
//4. Division of two numbers


//Basic Syntax
/**
  describe('Test suite name',()=>{
    it('Test case description',()=>{
  //Test logic
    });
 });
 */







const assert = require('assert');

describe('Mathematical operations', function () {

    it('addition of two numbers', function () {
        const a = 5;
        const b = 9;
        const c = a + b;

        assert.strictEqual(c, 14);
    });

    it('subtraction of two numbers', function () {
        const a = 5;
        const b = 9;
        const c = a - b;

        assert.strictEqual(c, -4);
    });

    it('multiplication of two numbers', function () {
        const a = 5;
        const b = 9;
        const c = a * b;

        console.log('Multiplication: ' + c);

        assert.strictEqual(c,45);
    });

    it('division of two numbers', function () {
        const a = 9;
        const b = 3;
        const c = a / b;

        assert.strictEqual(c, 3);
    });

});
