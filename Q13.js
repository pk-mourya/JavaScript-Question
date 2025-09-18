// What are the Higher-order Function? Can you give an example.

const number = [12, 13, 13, 2, 4, 5, 6]
const higher = number.map((function (num) {
    return num * 2;

}))
console.log(higher);

