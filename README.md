# 🌤️ WeatherVibe - Smart Weather Dashboard & Personal Stylist

WeatherVibe adalah aplikasi dasbor cuaca modern bertema **Glassmorphic** yang dirancang tidak hanya untuk menyajikan data meteorologi secara _real-time_, tetapi juga mengintegrasikannya dengan sistem informasi cerdas untuk memberikan rekomendasi gaya pakaian (_outfit_) dan perawatan diri (_personal care_) yang adaptif.

Proyek ini dibangun dengan fokus yang kuat pada **Software Quality Assurance (SQA)**, menghadirkan panel telemetri pengujian internal (_QA Debug Panel_) yang terisolasi untuk mempermudah deteksi _bug_ dan manajemen _defect_.

---

## ✨ Fitur Unggulan

### 1. 🌐 Live Weather Metrics & Dynamic Theming

- **Real-time Data Fetching**: Mengintegrasikan API cuaca global untuk melacak temperatur, kelembapan, kecepatan angin, indeks UV, dan estimasi temperatur riil (_feels like_).
- **Dynamic Visual & Alerts**: Tema visual aplikasi (Latar belakang & ikon) berubah secara otomatis menyesuaikan kondisi cuaca (Cerah, Mendung, Hujan). Dilengkapi dengan komponen _Severe Weather Alerts_ otomatis jika terjadi anomali cuaca ekstrem.

### 2. 🗺️ Interactive Geospatial Map (Leaflet.js)

- **Draggable Marker Position**: Integrasi OpenStreetMap menggunakan engine Leaflet.js yang memungkinkan pengguna menggeser pin petunjuk lokasi secara dinamis. Pergeseran koordinat otomatis memicu _event re-fetch_ data cuaca ke backend secara instan.

### 3. 🧥 Smart Outfit & Personal Care Assistant

- **Contextual Outfit Picker**: Algoritma cerdas yang merekomendasikan jenis pakaian, kombinasi palet warna yang ideal, serta tips kenyamanan berdasarkan suhu lingkungan.
- **Skincare & Exfoliation Safeguard**: Logika proteksi kulit terintegrasi. Ketika tingkat kelembapan terlalu tinggi atau indeks UV berada pada level berbahaya (skala > 6), sistem secara otomatis memberikan peringatan adaptif untuk mencegah penyumbatan pori (_congested skin_) dan menunda rutinitas _chemical exfoliation_ guna menjaga _skin barrier_.

### 4. 🗄️ Cache Management & User Export

- **Recent Searches Memory**: Riwayat pencarian kota tersimpan dengan aman menggunakan `localStorage` browser tanpa mengotori memori server.
- **User Memo Generator**: Pengguna umum dapat mengekspor ringkasan cuaca dan memo rekomendasi gaya harian mereka ke dalam berkas teks `.txt` formal secara instan.

### 5. 🛠️ QA Debug Mode & Automated Telemetry (Fitur Anti-Mainstream Portfolio)

Diaktifkan melalui kombinasi tombol rahasia **`Ctrl + Shift + Q`**, fitur ini menyediakan modul khusus untuk pengujian kualitas sistem:

- **Real-time Latency Tracer**: Mengukur waktu respons (Response Time) dari _endpoint_ API secara presisi dalam milidetik (ms).
- **HTTP Status Code Logger**: Memantau kode status HTTP (200 OK, 404, 500) untuk mempermudah _telemetry tracking_.
- **Mock Data & Error Injection**: Menyediakan _stub_ pengujian untuk mensimulasikan skenario ekstrim (Cuaca Buruk) atau menyuntikkan kegagalan sistem (_Error 404/500_) guna memvalidasi ketahanan UI.
- **Environment Isolation Guard**: Memisahkan lingkungan uji secara tegas lewat parameter penanda `isMock`, memastikan data simulasi 100% tidak akan mengotori riwayat _Recent Searches_ rill pengguna.
- **QA Test Report Exporter**: Menghasilkan berkas `.txt` laporan pengujian telemetri otomatis berformat _Defect Logging Report_ profesional yang siap diunduh.

---

## 🚀 Arsitektur & Teknologi

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3 (_Glassmorphic Layout, Backdrop Filters_)
- **API & Libraries**: WeatherAPI, Leaflet.js Map Engine, FontAwesome Framework, Axios / Fetch API

---

## 🔧 Panduan Instalasi & Penggunaan Lokal

1. **Clone Repositori**
   ```bash
   git clone [https://github.com/amru2706/weathervibe-dashboard.git](https://github.com/amru2706/weathervibe-dashboard.git)
   cd weathervibe-dashboard
   ```
