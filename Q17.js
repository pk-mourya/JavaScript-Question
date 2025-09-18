const data = { name: 'pramod', age: 28, village: "Nasraul" }
function fetchdata() {
    return (
        new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(data);
            }, 2000)
        })
    )
}
fetchdata().then(
    data => {
        console.log("Data", data);
    }
).catch(err => {
    console.log("Error in the code", err);

})