const listeAlani = document.getElementById("ilan-listesi");

async function ilanlariYukle() {
  try {
    const yanit = await fetch("ilanlar.json");
    if (!yanit.ok) {
      throw new Error("İlan verisi alınamadı: " + yanit.status);
    }
    const ilanlar = await yanit.json();
    ilanlariGoster(ilanlar);
  } catch (hata) {
    listeAlani.innerHTML = `<p>İlanlar yüklenirken hata oluştu: ${hata.message}</p>`;
  }
}

function ilanlariGoster(ilanlar) {
  listeAlani.innerHTML = "";

  ilanlar.forEach((ilan) => {
    const kart = document.createElement("article");
    kart.className = "ilan-karti";

    kart.innerHTML = `
      <div>
        <span class="etiket">${ilan.alan} • ${ilan.tur}</span>
        <h3>${ilan.baslik}</h3>
        <p><strong>Kurum:</strong> ${ilan.kurum}</p>
        <p><strong>Konum:</strong> ${ilan.konum}</p>
        <p><strong>Son Tarih:</strong> ${ilan.sonTarih}</p>
      </div>
    `;

    listeAlani.appendChild(kart);
  });
}

ilanlariYukle();
