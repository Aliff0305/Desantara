function handleLogin() {
  const email = document.getElementById("loginEmail").value;
  showToast(`Selamat datang kembali, ${email}!`);
  switchPage("beranda");
}
function handleRegister() {
  const name = document.getElementById("regName").value;
  const role = document.getElementById("regRole").value;
  showToast(`Akun ${name} (${role}) berhasil didaftarkan!`);
  switchPage("beranda");
}
