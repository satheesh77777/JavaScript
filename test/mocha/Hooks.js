//Mocha hooks

/**
 before()-->Runs once before all tests
 Syntax:
before(()=>{//runs before all tets});

beforeEach()-->Runs before each test
Syntax:
beforeEach(()=>{// runs before each test});

afterEach()-->Runs after each test
Syntax:
afterEach(()=>{//runs after each test});

after()-->Runs once after all tests
Syntax:
after(()=>{//runs once after all tests});
 */

describe('mocha hooks',()=>{90008990gfdgfdhd
    before('runs once before all tests',function(){
        console.log('runs once before all tests');
    });
    beforeEach('runs before ecah test',function(){
        console.log('runs before each test');
    });
    after('runs once after all tests',function(){
        console.log('runs once after all tests');
    });
    afterEach('runs after each test',function(){
        console.log('runs after each test');
    });
    it('mocha hooks test1',function(){
console.log('This is mocha test 1')
    })
    it('mocha hooks test2',function(){
console.log('This is mocha test 2')
    })

});
