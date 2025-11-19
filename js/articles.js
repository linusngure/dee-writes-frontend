// articles.js

const articlesContainer = document.getElementById("articlesContainer");

if (articlesContainer) {
    async function loadArticles() {
        try {
            const res = await fetch("http://127.0.0.1:5000/api/articles/");
            const articles = await res.json();

            articlesContainer.innerHTML = articles.map(article => `
                <div class="article-card">
                    ${article.image ? `<img src="http://127.0.0.1:5000/static/uploads/${article.image}" alt="${article.title}">` : ""}
                    <h3>${article.title}</h3>
                    <p>${article.content.substring(0, 200)}...</p>
                    <span>Author: ${article.author}</span>
                </div>
            `).join("");

        } catch (err) {
            console.error(err);
            articlesContainer.innerHTML = "<p>Failed to load articles.</p>";
        }
    }

    loadArticles();
}
