// Curring in javaScript

function Addition(a) {
    return function (b) {

        return function (c) {

            return a + b + c;

        }
    }
}

let res = Addition(2)(2)(2)
console.log(res)
