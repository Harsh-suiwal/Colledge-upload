const searchInput = document.getElementById("subjectSearch");
const cards = document.querySelectorAll(".subject-card");

searchInput.addEventListener("input", () => {

    const searchValue =
        searchInput.value.toLowerCase();

    cards.forEach(card => {

        const title =
            card.querySelector("h2")
            .textContent
            .toLowerCase();

        if(title.includes(searchValue)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

});