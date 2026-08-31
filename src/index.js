const express = require("express");
const path = require("path");
const app = express();
PORT = 3000;

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});