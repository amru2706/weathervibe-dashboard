// server.js
require("dotenv").config();
const express = require("express");
const axios = require("axios");
const path = require("path");
const { getRecommendation } = require("./helpers/clothesRecommender");

const app = express();
const PORT = process.env.PORT || 3000;

// Menyajikan berkas statis dari folder 'public' (HTML, CSS, JS Frontend)
app.use(express.static(path.join(__dirname, "public")));

/**
 * Endpoint Utama untuk Mengambil Data Cuaca, Rekomendasi, dan Peringatan Cuaca
 * Menerima query '?city=NamaKota' ATAU '?lat=-6.2&lon=106.8'
 */
app.get("/api/weather", async (req, res) => {
  const { city, lat, lon } = req.query;
  let queryParam = "";

  // 1. Validasi dan Normalisasi Parameter Pencarian
  if (lat && lon) {
    const cleanLat = parseFloat(lat).toFixed(4);
    const cleanLon = parseFloat(lon).toFixed(4);
    queryParam = `${cleanLat},${cleanLon}`;
  } else if (city) {
    queryParam = city.trim();
  } else {
    return res.status(400).json({
      status: "error",
      message:
        "Parameter pencarian tidak lengkap! Masukkan nama kota atau koordinat lokasi.",
    });
  }

  try {
    const apiKey = process.env.WEATHER_API_KEY;

    // 2. Memanggil endpoint WeatherAPI (Mengaktifkan fitur ALERTS=YES)
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${queryParam}&alerts=yes`;

    const response = await axios.get(url);
    const weatherData = response.data;

    // Jika data dari API luar kosong / tidak valid
    if (!weatherData || !weatherData.current || !weatherData.location) {
      throw new Error("Format data cuaca dari penyedia layanan tidak valid.");
    }

    // 3. Ekstraksi data mendalam
    const temperature = weatherData.current.temp_c;
    const conditionText = weatherData.current.condition.text;
    const humidity = weatherData.current.humidity;
    const windSpeed = weatherData.current.wind_kph;
    const uvValue = weatherData.current.uv;
    const feelsLikeValue = weatherData.current.feelslike_c;

    const locationName = weatherData.location.name;
    const regionName = weatherData.location.region || "";
    const countryName = weatherData.location.country;

    // Tangkap data alert jika ada dari API
    const alertsData =
      weatherData.alerts && weatherData.alerts.alert
        ? weatherData.alerts.alert
        : [];

    // // Mengisi data palsu secara paksa untuk keperluan testing alert
    // const alertsData = [
    //   {
    //     event: "Siaga Darurat Badai Tropis",
    //     headline:
    //       "Peringatan badai angin kencang disertai hujan lebat ekstrem. Tetap di dalam rumah!",
    //   },
    // ];
    // Memproses data cuaca ke mesin logika pakaian
    const recommendation = getRecommendation(
      temperature,
      conditionText,
      uvValue,
      humidity,
    );

    // 4. Mengirimkan response sukses gabungan ke frontend
    // 4. Mengirimkan response sukses gabungan ke frontend (Pastikan lat & lon masuk)
    res.json({
      status: "success",
      location: {
        name: locationName,
        region: regionName,
        country: countryName,
        lat: weatherData.location.lat, // <-- BARIS BARU: Wajib dikirim
        lon: weatherData.location.lon, // <-- BARIS BARU: Wajib dikirim
      },
      weather: {
        temp: Math.round(temperature),
        condition: conditionText,
        humidity: humidity,
        wind: Math.round(windSpeed),
        uv: uvValue,
        feelsLike: Math.round(feelsLikeValue),
      },
      recommendation: recommendation,
      alerts: alertsData,
    });
  } catch (error) {
    // Log detail error di terminal Laragon untuk kebutuhan debugging/QA
    console.error("=== DETAIL ERROR BACKEND ===");
    console.error("Query dikirim:", queryParam);
    if (error.response) {
      console.error("Status dari WeatherAPI:", error.response.status);
      console.error("Pesan dari WeatherAPI:", error.response.data);
    } else {
      console.error("Pesan Error internal:", error.message);
    }
    console.error("============================");

    if (error.response && error.response.status === 400) {
      return res.status(404).json({
        status: "error",
        message:
          "Lokasi koordinat atau wilayah kota tidak dikenali oleh sistem cuaca global.",
      });
    }

    res.status(500).json({
      status: "error",
      message: `Gagal memproses data cuaca (${error.message}). Coba cari nama kota secara manual.`,
    });
  }
});

// Menjalankan server aplikasi
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` 🚀 GayaCuaca Server stands up elegantly on Port ${PORT} `);
  console.log(` 🌐 Akses aplikasi lokal Anda di: http://localhost:${PORT} `);
  console.log(`=======================================================`);
});
