// ======================
// Follow & Share
// ======================
document.querySelector(".follow-btn")?.addEventListener("click", () => {
  alert("You followed this anime ❤️");
});

document.querySelector(".share-btn")?.addEventListener("click", () => {
  alert("Link shared successfully!");
});



// ======================
// Comment System (Separate per Anime)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const commentForm = document.getElementById("commentForm");
  const commentList = document.getElementById("commentList");

  if (!commentForm || !commentList) return;

  // 🔥 ดึงชื่อเรื่องจาก body
  const animeKey =
    document.body.dataset.anime || "default_anime";

  const STORAGE_KEY = `comments_${animeKey}`;

  const savedComments =
    JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  savedComments.forEach(addCommentToDOM);

  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const commentText = document.getElementById("commentText").value.trim();

    if (!username || !commentText) return;

    const commentData = {
      name: username,
      text: commentText,
      time: new Date().toLocaleString("th-TH"),
    };

    savedComments.unshift(commentData);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(savedComments)
    );

    addCommentToDOM(commentData);
    commentForm.reset();
  });

  function addCommentToDOM({ name, text, time }) {
    const div = document.createElement("div");
    div.className = "comment";
    div.innerHTML = `
      <h4>${name}</h4>
      <span>${time}</span>
      <p>${text}</p>
    `;
    commentList.prepend(div);
  }
});
