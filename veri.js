export async function ilanVerisiniGetir(dosyaYolu = "ilanlar.json") {
  const yanit = await fetch(dosyaYolu);
  if (!yanit.ok) {
    throw new Error("İlan verisi alınamadı: " + yanit.status);
  }
  return await yanit.json();
}