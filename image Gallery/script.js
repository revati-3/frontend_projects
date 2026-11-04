
const buttons = document.querySelectorAll(".buttons button");
const images = document.querySelectorAll(".gallery img");

/* FILTER */
buttons.forEach(btn => {
    btn.addEventListener("click", function () {

        // remove active
        buttons.forEach(b => b.classList.remove("active"));
        this.classList.add("active");

        const filter = this.getAttribute("data-filter");

        images.forEach(img => {

            if (filter === "all") {
                img.style.display = "block";
            }
            else if (img.classList.contains(filter)) {
                img.style.display = "block";
            }
            else {
                img.style.display = "none";
            }

        });

    });
});