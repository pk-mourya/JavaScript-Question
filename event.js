
// var btn = document.querySelector("button")
// div.addEventListener("click", () => {
//     console.log("div");
// })
// btn.addEventListener("click", (event) => {

//     console.log("button")
// })
// btn.addEventListener("click", (event) => {
//     event.stopImmediatePropagation();

//     console.log("button1")
// })
// btn.addEventListener("click", (event) => {

//     console.log("button3")
// })
// a.addEventListener("click", (event) => {
//     event.preventDefault();
//     console.log("buton")
// })

// var sum = function (a) {
//     console.log("pramod " + a);
//     var c = 12;

//     return function (b) {
//         return a + b + c;
//     }
// }
// var store = sum(2);
// console.log(store(5))

// var mul = function (a) {
//     console.log("a = " + 4)
//     var c = 12;


//     return function (b) {
//         return a + b + c
//     }
// }
// var store = mul(3);
// console.log(store(4))
// const datas = [
//     { name: "anuj", proffesion: 'Software engineer' },
//     { name: "Pramod ", proffesion: 'Software engineer2' }
// ]

// function data() {

//     setTimeout(() => {
//         let output = "";
//         datas.forEach((data, index) => {
//             output += '<li>${data.name}</li>';
//         })
//         document.body.innerHTML = output
//     }, 1000);

// }



// const datas = [
//     { name: "anuj", proffesion: 'Software engineer' },
//     { name: "Pramod ", proffesion: 'Software engineer2' }
// ]

// function getData() {
//     setTimeout(() => {
//         let output = "";
//         datas.forEach((data, index) => {
//             output += `<li>${data.name}</li>`;
//         })
//         document.body.innerHTML = output
//     }, 1000)
// }
// function createData(newdata) {
//       return new Promise(resolve,reject)=>{
//         datas.push(newdata);
//         let error=false;
//         if(!error){

//         }6vvopk- 
//       }


// createData({ name: "vivek", profession: "Software Engg" }, getData)

// let userdetails = {
//     name: "pramod", age: 28, position: "Software Engg",


// }
// let print = function () {

//     console.log(this.name)

// }
// print.call(userdetails)



// let userdetails2 = {
//     name: "pramod2", age: 29, position: "Software Engg",

// }
// userdetails.print.call(userdetails2);



// console.log("strat");

// setTimeout(() => {
//     console.log("Set Timeout calback");
// });

// Promise.resolve().then(() => {
//     console.log("Promise Calback")
// })

// console.log("End");



const companies = [
    {
        name: "Google", category: "Product Based", start: 1981, end: 2004
    },
    {
        name: "Amazone", category: "Product Based", start: 1992, end: 2008
    },
    {
        name: "paytm", category: "Product Based", start: 1999, end: 2007
    },
    {
        name: "Mindtree", category: "Service  Based", start: 1989, end: 2010
    }

];
const age = [33, 34, 35, 44, 56, 67, 89, 90, 23, 32, 45, 76, 87]
// for Each
// for (let i = 0; i <= companies.length; i++) {
//     console.log(companies[i]);
// }

// companies.forEach((com) => {
//     console.log(com.name);

// });


// companies.forEach((com, index) => {
//     console.log(com)
// })


// for (let i = 0; i <= age.length; i++) {

//     if (age[i] > 20) {
//         console.log(age[i])
//     }
//     else {
//         console.log("lool")
//     }

// }
// const ans = age.filter((age => {
//     if (age >= 30) {
//         return true;
//     }
// }))
// console.log(age)

// const ans = age.filter(age => age >= 30)
// console.log(ans)

// const p = companies.filter(com => com.category === "Product Based")
// console.log(p);

// const sb = companies.map((comp, index) => {
//     return `${comp.name} ${comp.category}`

// })
// console.log(sb);





// const sorted = companies.sort((c1, c2) => c1.start < c2.start ? 1 : -1)
// console.losorted);
// g(


// let total = 0;
// for (let i = 0; i < age.length; i++) {
//     total = total + age[i];
// }
// console.log(total)


// const sumage = age.reduce(function (total, age) {
//     return total + age;

// }, 0)
// console.log(sumage);


// function Addition(a) {
//     return function (b) {
//         return function (c) {
//             return a + b + c;
//         }
//     }

// }
// let res = Addition(2)(3)(1);
// console.log(res);


// Userobj = {
//     name: "Ajay",
//     age: 28
// }
// function userInfo(obj) {
//     return function (userinfo) {
//         return obj[userinfo];
//     }

// }
// let res = userInfo(Userobj);
// console.log(res('age'))



// function add(a) {
//     return function (b) {
//         if (b) return add(a + b);
//         return a;
//     }

// }

// console.log(add(2)(3)(4) (3));




// function add(a) {
//     return function kuch(b) {iyh
//         if (b) return add(a + b);
//         return a;

//     }
// }

// console.log(add(1)(2)(3))


// function* generator() {
//     yield 1;
//     yield 2;
//     yield 3

// }

// const gen = generator();
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())


// let wm = new WeakMap();
// var obj1 = {}
// var obj2 = {}
// wm.set(obj1, "private data");
// wm.set(obj2, "private data ");
// console.log(wm);


var a = document.querySelector("div")
a.addEventListener("click", () => {
    console.log("Div is clicked");


}
)
