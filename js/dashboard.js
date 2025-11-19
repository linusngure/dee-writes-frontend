// dashboard.js

const createPostForm = document.getElementById("createPostForm");

if (createPostForm) {
    createPostForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const title = document.getElementById("title").value;
        const content = document.getElementById("content").value;
        const image = document.getElementById("image").files[0];

        // Get logged-in user
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
            alert("You must login first");
            window.location.href = "login.html";
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("content", content);
        formData.append("author", user.name);
        if (image) formData.append("image", image);

        try {
            const res = await fetch("http://127.0.0.1:5000/api/articles/", {
                method: "POST",
                body: formData
            });

            const data = await res.json();
            if (res.ok) {
                alert(data.message);
                createPostForm.reset();
                window.location.href = "articles.html";
            } else {
                alert(data.error || "Error creating article");
            }
        } catch (err) {
            console.error(err);
            alert("Server error");
        }
    });
}
async function loadDashboardArticles() {
    const container = document.getElementById("dashboardArticles");
    try {
        const res = await fetch("http://127.0.0.1:5000/api/articles/");
        const articles = await res.json();

        container.innerHTML = articles.map(article => `
            <div class="dashboard-article">
                <h4>${article.title}</h4>
                <span>Author: ${article.author}</span>
                <button class="delete-btn" data-id="${article.id}">Delete</button>
            </div>
        `).join("");

        // Add event listeners for delete buttons
        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.getAttribute("data-id");
                if (confirm("Are you sure you want to delete this article?")) {
                    try {
                        const res = await fetch(`http://127.0.0.1:5000/api/articles/${id}`, {
                            method: "DELETE"
                        });
                        const data = await res.json();
                        if (res.ok) {
                            alert(data.message);
                            loadDashboardArticles(); // reload list
                        } else {
                            alert(data.error);
                        }
                    } catch (err) {
                        console.error(err);
                        alert("Failed to delete article.");
                    }
                }
            });
        });

    } catch (err) {
        console.error(err);
        container.innerHTML = "<p>Failed to load articles.</p>";
    }
}

loadDashboardArticles();
const res = await fetch(`http://127.0.0.1:5000/api/articles/${id}`, {
    method: "DELETE"
});
articles.map(article => `
    <div class="dashboard-article">
        <h4>${article.title}</h4>
        <span>Author: ${article.author}</span>
        <button class="edit-btn" data-id="${article.id}">Edit</button>
        <button class="delete-btn" data-id="${article.id}">Delete</button>
    </div>
`).join("");

document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        window.location.href = `edit_post.html?id=${id}`;
    });
});
