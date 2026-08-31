const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const uploadBtn = document.getElementById("uploadBtn");

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();

    if (!query) {
        alert("Please enter a search term.");
        return;
    }

    console.log("Searching for:", query);

    // Future:
    // window.location.href = `/search?q=${encodeURIComponent(query)}`;
});

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

uploadBtn.addEventListener("click", () => {
    console.log("Upload button clicked");

    // Future:
    // window.location.href = "/upload";
});