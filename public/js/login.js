const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const identifier = document.getElementById("identifier").value.trim();
    const password = document.getElementById("password").value;

    console.log("Login Attempt:");
    console.log("Identifier:", identifier);
    console.log("Password:", password);

    alert("Login button clicked!");
});

const createAccountBtn = document.querySelector(".create-account-btn");

createAccountBtn.addEventListener("click", () => {
    alert("Redirect to Create Account page");
});