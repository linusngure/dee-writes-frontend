const commentsContainer = document.getElementById("commentsContainer");
const commentForm = document.getElementById("commentForm");

async function loadComments() {
    try {
        const res = await fetch(`http://127.0.0.1:5000/api/articles/${articleId}/comments`);
        const data = await res.json();
        const comments = data.comments;

        if (!comments || comments.length === 0) {
            commentsContainer.innerHTML = "<p>No comments yet.</p>";
            return;
        }

        commentsContainer.innerHTML = comments.map(c => `
            <div class="comment">
                <strong>${c.name}</strong>: <p>${c.message}</p>
            </div>
        `).join("");

    } catch (err) {
        console.error(err);
        commentsContainer.innerHTML = "<p>Failed to load comments.</p>";
    }
}

loadComments();

// Submit new comment
if (commentForm) {
    commentForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("commentName").value;
        const message = document.getElementById("commentMessage").value;

        try {
            const res = await fetch(`http://127.0.0.1:5000/api/articles/${articleId}/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, message })
            });

            const data = await res.json();
            if (res.ok) {
                alert("Comment posted!");
                commentForm.reset();
                loadComments(); // reload comments
            } else {
                alert(data.error);
            }
        } catch (err) {
            console.error(err);
            alert("Failed to post comment.");
        }
    });
}
