let selectedShipping = { id: "kurir_desa", name: "Kurir Komunitas Desa", cost: 5000 };
let latestOrder = null;

function renderKeranjangPage() {
  const container = document.getElementById("keranjangPageItems");
  if (!container) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("keranjangCountBadge").textContent = `${totalQty} Produk`;
  document.getElementById("keranjangSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("keranjangTotal").textContent = formatRupiah(subtotal);

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-state">Keranjang masih kosong. <a href="#" onclick="switchPage('katalog'); return false;">Jelajahi katalog produk.</a></p>`;
    return;
  }
  container.innerHTML = cart.map((item) => `
    <div class="keranjang-item">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
      <div class="keranjang-item-info">
        <h4>${escapeHTML(item.name)}</h4>
        <div class="keranjang-item-price">${formatRupiah(item.price)}</div>
      </div>
      <div class="keranjang-item-actions">
        <div class="qty-control">
          <button type="button" aria-label="Kurangi jumlah" onclick="changeCartQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button type="button" aria-label="Tambah jumlah" onclick="changeCartQty(${item.id}, 1)">+</button>
        </div>
        <button type="button" class="remove-item-btn" onclick="removeCartItem(${item.id})">Hapus</button>
      </div>
    </div>
  `).join("");
}

function renderCheckoutPage() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("checkoutSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("checkoutTotal").textContent = formatRupiah(subtotal);
  document.getElementById("checkoutItemsList").innerHTML = cart.length
    ? cart.map((item) => `
      <div class="checkout-item">
        <span>${escapeHTML(item.name)} <strong>× ${item.qty}</strong></span>
        <strong>${formatRupiah(item.price * item.qty)}</strong>
      </div>
    `).join("")
    : `<p class="empty-state">Keranjang masih kosong.</p>`;
}

function changeCartQty(productId, delta) {
  changeQty(productId, delta);
}

function removeCartItem(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartUI();
  renderKeranjangPage();
}

function goToCheckoutPage() {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    return;
  }
  renderCheckoutPage();
  switchPage("checkout");
}

function goToShippingPage() {
  const form = document.getElementById("checkoutForm");
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    switchPage("keranjang");
    return;
  }
  if (form && !form.reportValidity()) return;

  updateShippingSummary();
  switchPage("pengiriman");
}

function updateShippingSummary() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("shippingSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("selectedShippingName").textContent = selectedShipping.name;
  document.getElementById("selectedShippingCost").textContent =
    selectedShipping.cost === 0 ? "Gratis" : formatRupiah(selectedShipping.cost);
  document.getElementById("shippingTotal").textContent =
    formatRupiah(subtotal + selectedShipping.cost);
}

function selectShipping(id, name, cost, cardEl) {
  selectedShipping = { id, name, cost };
  document.querySelectorAll("#shippingOptionsList .option-card").forEach((el) => {
    el.classList.remove("selected");
  });
  cardEl.classList.add("selected");
  cardEl.querySelector('input[name="shippingMethod"]').checked = true;
  updateShippingSummary();
}

function goToPaymentPage() {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    switchPage("keranjang");
    return;
  }
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm && !checkoutForm.reportValidity()) {
    switchPage("checkout");
    return;
  }
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("paymentTotal").textContent =
    formatRupiah(subtotal + selectedShipping.cost);
  switchPage("pembayaran");
}

function selectPayment(cardEl) {
  document.querySelectorAll("#page-pembayaran .option-card").forEach((el) => {
    el.classList.remove("selected");
  });
  cardEl.classList.add("selected");
  cardEl.querySelector('input[name="paymentMethod"]').checked = true;
}

function completeOrder() {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    switchPage("keranjang");
    return;
  }
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm && !checkoutForm.reportValidity()) {
    switchPage("checkout");
    return;
  }

  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
  if (!paymentMethod) {
    showToast("Pilih metode pembayaran terlebih dahulu.");
    return;
  }

  latestOrder = {
    id: `DS-${Date.now().toString().slice(-6)}`,
    status: "Menunggu konfirmasi pembayaran",
  };
  cart = [];
  updateCartUI();
  switchPage("beranda");
  showToast(`Pesanan #${latestOrder.id} berhasil dibuat.`);
}
