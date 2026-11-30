function addReview() {
  const text = document.getElementById("reviewText").value.trim();
  if (!text) return;
  document.getElementById("ulasanList").insertAdjacentHTML("afterbegin", `
    <div class="flow-card" style="margin-bottom:10px;">
      <strong>Budi Santoso</strong> • ⭐⭐⭐⭐⭐
      <p style="font-size:0.9rem; color:var(--text-muted); margin-top:4px;">${text}</p>
    </div>
  `);
  document.getElementById("reviewText").value = "";
  showToast("Ulasan berhasil ditambahkan!");
}
