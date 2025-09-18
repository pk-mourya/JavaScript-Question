// filter Method 

// let a = [12, 13, 1, 2, 1.2, 14, 15, 16, 17];
// const b = a.filter((item) => {
//     return item > 3;

// })
// console.log(b);



/// Reduce Method in javaScript
let A = [12, 13, 13, 12, 13, 122];
let b = A.reduce((prev, item) => {
    return prev + item;

}, 1)

console.log(b);


// Some Method in javaScript

let C = A.some((item) => {
    return item > 3;
})
console.log(C);

// Every method in javaScript

let D = A.every((item) => {
    return item > 3;

})

console.log(D)


// Find MEthod

let E = A.find((item) => {
    return item > 10
})
console.log(E);

