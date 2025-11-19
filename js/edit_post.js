const editForm = document.getElementById("editPostForm");
const urlParams = new URLSearchParams(window.location.search);
const articleId = urlParams.get("id");

async function loadArticle() {
    try {
        const res = await fetch("http://127.0.0.1:5000/api/articles/");
        const articles = await res.json();

        const article = articles.find(a => a.id == articleId);
        if (!article) {
            alert("Article not found");
            return;
        }

        // Pre-fill form
        document.getElementById("title").value = article.title;
        document.getElementById("content").value = article.content;

    } catch (err) {
        console.error(err);
        alert("Failed to load article");
    }
}

loadArticle();

editForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const image = document.getElementById("image").files[0];

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    try {
        const res = await fetch(`http://127.0.0.1:5000/api/articles/${articleId}`, {
            method: "PUT",
            body: formData
        });
        const data = await res.json();
        if (res.ok) {
            alert(data.message);
            window.location.href = "dashboard.html";
        } else {
            alert(data.error || "Update failed");
        }
    } catch (err) {
        console.error(err);
        alert("Server error");
    }
});
