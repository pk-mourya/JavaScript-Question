var a = document.getElementById("myList");
a.forEach(item => {
    a.addEventListener("click", function () {
        console.log("clicked", this.textContent);
    })

});