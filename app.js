import { ilanVerisiniGetir } from "./veri.js";

const listeAlani = document.getElementById("ilanlar");
const durumAlani = document.getElementById("durum");
const alanSecimi = document.getElementById("alan");
const aramaKutusu = document.getElementById("arama");
const listeSayisi = document.getElementById("liste-sayisi");

const ALAN_ETIKETLERI = {
  "on-yuz": "Ön Yüz",
  "arka-uc": "Arka Uç",
  "veri": "Veri",
  "sistem": "Sistem"
};

let tumIlanlar = [];
let basvuracaklarim = JSON.parse(localStorage.getItem("basvuracaklarim")) || [];

function sayaciGuncelle() {
  listeSayisi.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function listeyiKaydet() {
  localStorage.setItem("basvuracaklarim", JSON.stringify(basvuracaklarim));
  sayaciGuncelle();
}

async function ilanlariYukle() {
  try {
    durumAlani.dataset.durum = "yukleniyor";
    durumAlani.textContent = "İlanlar yükleniyor...";
    tumIlanlar = await ilanVerisiniGetir();
    sayaciGuncelle();
    filtreleVeGoster();
  } catch (hata) {
    durumAlani.dataset.durum = "hata";
    durumAlani.textContent = "İlanlar yüklenirken hata oluştu: " + hata.message;
  }
}

function filtreleVeGoster() {
  const seciliAlan = alanSecimi.value;
  const arananKelime = aramaKutusu.value.trim().toLowerCase();

  const suzulenler = tumIlanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "" || ilan.alan === seciliAlan;
    const kelimeUygun =
      ilan.pozisyon.toLowerCase().includes(arananKelime) ||
      ilan.firma.toLowerCase().includes(arananKelime);
    return alanUygun && kelimeUygun;
  });

  ilanlariGoster(suzulenler);
}

function ilanlariGoster(ilanlar) {
  listeAlani.innerHTML = "";

  if (ilanlar.length === 0) {
    durumAlani.dataset.durum = "bos";
    durumAlani.textContent = "Aramanıza uygun ilan bulunamadı.";
    return;
  }

  durumAlani.dataset.durum = "veri";
  durumAlani.textContent = "";

  ilanlar.forEach((ilan) => {
    const kart = document.createElement("article");
    kart.className = "ilan-karti";
    const eklendiMi = basvuracaklarim.includes(ilan.id);
    const alanAdi = ALAN_ETIKETLERI[ilan.alan] || ilan.alan;

    kart.innerHTML = `
      <div>
        <span class="etiket">${alanAdi} • ${ilan.tur}</span>
        <h3>${ilan.pozisyon}</h3>
        <p><strong>Firma:</strong> ${ilan.firma}</p>
        <p><strong>Şehir:</strong> ${ilan.sehir}</p>
        <p><strong>Son Başvuru:</strong> ${ilan.sonBasvuru}</p>
        <p>${ilan.aciklama}</p>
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
