const { odd, even } = require('./var');

function checkOddOrEven(number) {
    if (number % 2) {
        return odd;
    } else {
        return even;
    }
}
//다른 파일 내의 변수를 가져와서 선언할 수 있음

//module.exports = {checkOddOrEven};
exports = checkOddOrEven