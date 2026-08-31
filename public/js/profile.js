const editProfileBtn = document.getElementById("editProfileBtn");
const changeAvatarBtn = document.getElementById("changeAvatarBtn");
const logoutBtn = document.getElementById("logoutBtn");

editProfileBtn.addEventListener("click", () => {
    alert("Edit Profile feature coming soon.");
});

changeAvatarBtn.addEventListener("click", () => {
    alert("Upload profile picture feature coming soon.");
});

logoutBtn.addEventListener("click", () => {

    const confirmLogout = confirm(
        "Are you sure you want to log out?"
    );

    if(confirmLogout){
        console.log("User logged out");

        // Future:
        // localStorage.removeItem("token");
        // window.location.href = "/login";
    }
});