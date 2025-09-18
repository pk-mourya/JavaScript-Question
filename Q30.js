// Spread and Rust Operator in javaScript
// Spreed operator
const num = [12, 13, 14];
const num2 = [1, 2, 3];
const finalNums = [...num, ...num2];
console.log(finalNums);

//Rest Operator
function sum(...num) {
    return num;

}
console.log(sum(num, num2, "pramod"));



