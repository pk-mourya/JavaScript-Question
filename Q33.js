

let wm = new WeakMap();
let obj1 = { name: "pramod" };
let obj2 = { name: "Mahesh" };
wm.set(obj1, "obj1 value");
wm.set(obj2, "obj2 value");
console.log(wm.get(obj1));
console.log(wm.has(obj1));



