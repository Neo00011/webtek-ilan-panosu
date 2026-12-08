const basvuruFormu = document.getElementById("basvuru");
const sonucMetni = document.getElementById("basvuru-sonuc");

basvuruFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  sonucMetni.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();
});