const {odd, even} = require('./var');
const { checkOddOrEven } = require('./func');

function checkStringOddorEven(str) {
    if (str.length % 2) {
        return odd;
    } else {
        return even;
    }
}

console.log(checkOddOrEven(10));
console.log(checkStringOddorEven('hello'));