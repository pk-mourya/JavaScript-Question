async function fetchdata() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posos/1");

        const data = await response.json();
        console.log("Data fetch is Succcessssfully ", data);

    }
    catch (err) {
        console.log("Error", err);

    }
}
fetchdata();
