let selectedShipping = { id: "kurir_desa", name: "Kurir Komunitas Desa", cost: 5000 };

function renderKeranjangPage() {
  const container = document.getElementById("keranjangPageItems");
  if (!container) return;
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("keranjangCountBadge").textContent = `${totalQty} Produk`;
  document.getElementById("keranjangSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("keranjangTotal").textContent = formatRupiah(subtotal);

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center;padding:30px;">Keranjang masih kosong.</p>`;
    return;
  }
  container.innerHTML = cart.map((item) => `
    <div class="keranjang-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="keranjang-item-info">
        <h4>${item.name}</h4>
        <div class="keranjang-item-price">${formatRupiah(item.price)}</div>
      </div>
      <div class="keranjang-item-actions">
        <div class="qty-control">
          <button type="button" onclick="changeCartQty(${item.id}, -1); renderKeranjangPage();">−</button>
          <span>${item.qty}</span>
          <button type="button" onclick="changeCartQty(${item.id}, 1); renderKeranjangPage();">+</button>
        </div>
        <button type="button" class="remove-item-btn" onclick="removeCartItem(${item.id})">Hapus</button>
      </div>
    </div>
  `).join("");
}

function goToCheckoutPage() {
  if (cart.length === 0) return showToast("Keranjang masih kosong!");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("checkoutSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("checkoutTotal").textContent = formatRupiah(subtotal);
  switchPage("checkout");
}

function goToShippingPage() {
  const form = document.getElementById("checkoutForm");
  if (form && !form.reportValidity()) return;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("shippingSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("selectedShippingName").textContent = selectedShipping.name;
  document.getElementById("selectedShippingCost").textContent = selectedShipping.cost === 0 ? "Gratis" : formatRupiah(selectedShipping.cost);
  document.getElementById("shippingTotal").textContent = formatRupiah(subtotal + selectedShipping.cost);
  switchPage("pengiriman");
}

function selectShipping(id, name, cost, cardEl) {
  selectedShipping = { id, name, cost };
  document.querySelectorAll("#shippingOptionsList .option-card").forEach((el) => el.classList.remove("selected"));
  if (cardEl) cardEl.classList.add("selected");
  goToShippingPage();
}
