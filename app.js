const listeAlani = document.getElementById("ilan-listesi");
const alanSecimi = document.getElementById("alan");
const aramaKutusu = document.getElementById("arama");
const listeSayisi = document.getElementById("liste-sayisi");

let tumIlanlar = [];
let basvuracaklarim = JSON.parse(localStorage.getItem("basvuracaklarim")) || [];

function sayaciGuncelle() {
  listeSayisi.textContent = basvuracaklarim.length;
}

function listeyiKaydet() {
  localStorage.setItem("basvuracaklarim", JSON.stringify(basvuracaklarim));
  sayaciGuncelle();
}

async function ilanlariYukle() {
  try {
    const yanit = await fetch("ilanlar.json");
    if (!yanit.ok) {
      throw new Error("İlan verisi alınamadı: " + yanit.status);
    }
    tumIlanlar = await yanit.json();
    sayaciGuncelle();
    filtreleVeGoster();
  } catch (hata) {
    listeAlani.innerHTML = `<p>İlanlar yüklenirken hata oluştu: ${hata.message}</p>`;
  }
}

function filtreleVeGoster() {
  const seciliAlan = alanSecimi.value;
  const arananKelime = aramaKutusu.value.trim().toLowerCase();

  const suzulenler = tumIlanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "Tümü" || ilan.alan === seciliAlan;
    const kelimeUygun =
      ilan.baslik.toLowerCase().includes(arananKelime) ||
      ilan.kurum.toLowerCase().includes(arananKelime);
    return alanUygun && kelimeUygun;
  });

  ilanlariGoster(suzulenler);
}

function ilanlariGoster(ilanlar) {
  listeAlani.innerHTML = "";

  if (ilanlar.length === 0) {
    listeAlani.innerHTML = "<p>Aramanıza uygun ilan bulunamadı.</p>";
    return;
  }

  ilanlar.forEach((ilan) => {
    const kart = document.createElement("article");
    kart.className = "ilan-karti";
    const eklendiMi = basvuracaklarim.includes(ilan.id);

    kart.innerHTML = `
      <div>
        <span class="etiket">${ilan.alan} • ${ilan.tur}</span>
        <h3>${ilan.baslik}</h3>
        <p><strong>Kurum:</strong> ${ilan.kurum}</p>
        <p><strong>Konum:</strong> ${ilan.konum}</p>
        <p><strong>Son Tarih:</strong> ${ilan.sonTarih}</p>
      </div>
      <button type="button" class="basvur ${eklendiMi ? "eklendi" : ""}" data-id="${ilan.id}">
        ${eklendiMi ? "Listemden çıkar" : "Listeme ekle"}
      </button>
    `;

    const buton = kart.querySelector(".basvur");
    buton.addEventListener("click", () => {
      if (basvuracaklarim.includes(ilan.id)) {
        basvuracaklarim = basvuracaklarim.filter((id) => id !== ilan.id);
      } else {
        basvuracaklarim.push(ilan.id);
      }
      listeyiKaydet();
      filtreleVeGoster();
    });

    listeAlani.appendChild(kart);
  });
}

alanSecimi.addEventListener("change", filtreleVeGoster);
aramaKutusu.addEventListener("input", filtreleVeGoster);

ilanlariYukle();
