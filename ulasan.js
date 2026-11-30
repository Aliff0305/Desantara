function addReview() {
  const input = document.getElementById("reviewText");
  const text = input.value.trim();
  if (!text) return;

  const review = document.createElement("div");
  review.className = "review-card";
  const author = document.createElement("strong");
  author.textContent = "Budi Santoso";
  const rating = document.createTextNode(" • ⭐⭐⭐⭐⭐");
  const comment = document.createElement("p");
  comment.textContent = text;
  review.append(author, rating, comment);
  document.getElementById("ulasanList").prepend(review);
  input.value = "";
  showToast("Ulasan berhasil ditambahkan!");
}
