async function fetchData() {
    try {
        const result1 = await fetchData ();
        const result2 = await fetchData();
        console.log(result2)
    } catch (err) {
        console.log(err)

    }
}
fetchData()