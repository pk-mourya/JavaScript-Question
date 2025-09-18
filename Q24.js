// function* generate() {
//     console.log("First");
//     yield 'yield no 1'
//     console.log("Second");
//     yield 'yield no 2'


// }
// let g = generate();
// console.log(g.next());
// console.log(g.next());



function* input() {
    let num = 3;
    while (true) {
        yield num;
        num++;
    }
}

var g = input();
for (let i = 1; i <= 10; i++) {
    console.log(g.next());
}


