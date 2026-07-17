// helpers/clothesRecommender.js

/**
 * Menghasilkan rekomendasi pakaian, warna, aksesori, dan tips berdasarkan parameter cuaca rill.
 * @param {number} temp - Suhu dalam Celcius.
 * @param {string} condition - Teks kondisi cuaca dari API.
 * @param {number} uv - Angka indeks sinar UV.
 * @param {number} humidity - Persentase kelembapan udara.
 * @returns {Object} Bundel rekomendasi gaya.
 */
function getRecommendation(temp, condition, uv, humidity) {
  const cond = condition.toLowerCase();

  // 1. Klasifikasi Tingkat Bahaya Sinar UV
  let uvStatus = "Aman (Low)";
  if (uv >= 3 && uv <= 5) uvStatus = "Sedang (Moderate)";
  if (uv >= 6 && uv <= 7) uvStatus = "Tinggi (High)";
  if (uv >= 8) uvStatus = "Sangat Tinggi / Bahaya (Very High)";

  // 2. LOGIKA UTAMA PERMINTAAN GAYA

  // KONDISI A: Hujan / Badai / Gerimis / Lembap Tinggi
  if (
    cond.includes("rain") ||
    cond.includes("drizzle") ||
    cond.includes("shower") ||
    cond.includes("thunder") ||
    cond.includes("storm")
  ) {
    return {
      uvStatus: uvStatus,
      outfit:
        "Jaket parka/parasut tahan air (windbreaker), baju berbahan nilon/sintetis ringan, celana bahan gelap berpotongan ringkas, dan sepatu karet atau boots antiselip.",
      colors:
        "Waran gelap atau monokrom (Hitam, Navy, Charcoal, Abu-abu gelap) agar cipratan air/lumpur tidak terlihat kontras.",
      items:
        "Payung lipat otomatis, jas hujan portabel, serta raincover (pelindung) untuk tas punggung Anda.",
      tips: "Sangat disarankan menghindari celana jeans tebal. Jika basah kuyup, bahan denim akan menjadi sangat berat, dingin, dan memicu pertumbuhan bakteri karena lama kering.",
    };
  }

  // KONDISI B: Cuaca Dingin / Sejuk / Malam Hari (Di bawah 23°C)
  if (temp < 23) {
    return {
      uvStatus: uvStatus,
      outfit:
        "Jaket denim tebal, sweter rajut bomber, hoodie katun fleece, atau teknik pakaian berlapis (layering kemeja flanel di atas kaos dalam kasual).",
      colors:
        "Warna-warna bumi yang hangat (Earth Tones seperti Cokelat Tua, Olive, Terakota, Camel, dan Mustard).",
      items:
        "Kaus kaki katun tebal, sneakers berbahan kulit, dan lip balm untuk mencegah bibir pecah-pecah.",
      tips: `Suhu saat ini mencapai ${Math.round(temp)}°C dan cenderung berangin kencang. Pastikan area leher dan dada tetap hangat agar tidak mudah masuk angin.`,
    };
  }

  // KONDISI C: Cuaca Panas Terik / Ekstrem (Di atas 31°C)
  if (temp > 31 || cond.includes("sunny") || uv >= 6) {
    return {
      uvStatus: uvStatus,
      outfit:
        "Kaos oblong katun combed (100% cotton) berpori longgar, kemeja bahan linen premium, celana pendek katun chinos, atau celana kulot kasual yang flowy.",
      colors:
        "Warna-warna cerah dan pastel (Putih bersih, Krem, Khaki, Light Blue, Mint) yang memiliki sifat memantulkan radiasi panas matahari.",
      items:
        "Kacamata hitam dengan proteksi UV400, topi jenis baseball/bucket hat, serta botol minum (tumbler) berisi air dingin.",
      tips: `Indeks UV berada pada level *${uvStatus}*. Wajib mengaplikasikan Sunscreen (tabir surya) minimal SPF 30+ pada wajah dan kulit yang terekspos 15 menit sebelum keluar ruangan.`,
    };
  }

  // KONDISI D: Cuaca Normal / Berawan / Nyaman (Default Tropis 23°C - 31°C)
  return {
    outfit:
      "Kemeja kasual lengan pendek bermotif santai, kaos polo semiformal, celana jeans reguler fit, atau celana chinos panjang.",
    colors:
      "Bebas berkreasi! Kombinasi warna netral dan segar sangat disarankan (Sage Green, Sand, Denim Blue, Putih).",
    items:
      "Jam tangan kasual kesayangan, tote bag kanvas rapi, dan sneakers andalan.",
    tips: "Cuaca hari ini tergolong sangat ideal dan bersahabat. Waktu yang tepat untuk beraktivitas di luar ruangan, berkumpul di ruang terbuka, atau Work From Cafe (WFC).",
  };
}

module.exports = { getRecommendation };
