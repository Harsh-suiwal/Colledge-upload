const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "homepage.html"));
});

app.get("/profile", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "profile.html"));
});

app.get("/subjects", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "subjects.html"));
});

app.get("/upload", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "upload.html"));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});