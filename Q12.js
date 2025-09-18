document.getElementById("#outer").addEventListener("click", () => {
    console.log("outer div has been clicked");
    alert("div is clicked")

}, true)


document.getElementById("#mid").addEventListener("click", () => {
    console.log("mid div has been clicked");

}, true)
document.getElementById("#inner").addEventListener("click", () => {
    console.log("inner div has been clicked");

}, true)