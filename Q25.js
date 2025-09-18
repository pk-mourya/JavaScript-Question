let originalObj = {
    name: "Rohan",
    address: {
        city: "Noida"
    }
}
// let shellowCopy = Object.assign({}, originalObj);

let shellowCopy = { ...originalObj }
let deepCopy = JSON.parse(JSON.stringify(originalObj))
console.log(deepCopy);

originalObj.address.city = "Mumbai";

