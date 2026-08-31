const uploadForm =
    document.getElementById("uploadForm");

uploadForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const title =
        document.getElementById("title").value;

    const subject =
        document.getElementById("subject").value;

    const description =
        document.getElementById("description").value;

    const file =
        document.getElementById("noteFile")
        .files[0];

    console.log({
        title,
        subject,
        description,
        file
    });

    alert("Note upload submitted!");
});