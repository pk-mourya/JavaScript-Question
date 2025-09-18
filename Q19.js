
function cook(a, b, c) {
    console.log(`${this.name} is having a meal with ${a},${b} and ${c}`);

}
let mahesh = { name: "Mahesh" };
cook.call(mahesh, "Daal", "Roti", "Water")
cook.apply(mahesh, ["Daal", "Roti", "Water"])
const cookForAdom = cook.bind(mahesh, "Daal", "Roti", "Water");

cookForAdom();

