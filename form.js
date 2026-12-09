const basvuruFormu = document.getElementById("basvuru");
const sonucMetni = document.getElementById("basvuru-ileti");

basvuruFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  sonucMetni.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();
});
