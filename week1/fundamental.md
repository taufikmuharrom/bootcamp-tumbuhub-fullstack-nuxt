# Materi Fundamental: HTML, CSS, JavaScript, TypeScript, Vue 3 & Persiapan Nuxt.js

> Kurikulum ini disusun berurutan secara logis, dari dasar HTML/CSS hingga pondasi yang dibutuhkan untuk masuk ke Vue 3 dan Nuxt.js.

---

## Daftar Isi

**Sesi Pagi — Pondasi Fundamental**

1. [HTML: Struktur & SEO Dasar](#1-html-struktur--seo-dasar)
2. [CSS: Layouting & Visual](#2-css-layouting--visual)
3. [JavaScript: Logika Modern & Manipulasi Data](#3-javascript-logika-modern--manipulasi-data)
4. [JavaScript: Asynchronous & Data Fetching](#4-javascript-asynchronous--data-fetching)
5. [TypeScript: Pengenalan Dasar](#5-typescript-pengenalan-dasar)

**Sesi Siang — Styling Modern & Framework** 6. [Tailwind CSS: Utility First](#6-tailwind-css-utility-first) 7. [Vue 3: Composition API](#7-vue-3-composition-api)

**Materi Transisi** 8. [Konsep Arsitektur Web & Ekosistem](#8-konsep-arsitektur-web--ekosistem)

**Quiz**

- [Quiz Sesi Pagi](#quiz-sesi-pagi)
- [Quiz Sesi Siang](#quiz-sesi-siang)
- [Quiz Materi Transisi](#quiz-materi-transisi)
- [Kunci Jawaban](#kunci-jawaban)

---

## ☀️ SESI PAGI: Pondasi Fundamental

## 1. HTML: Struktur & SEO Dasar

### 1.1 Semantic HTML

Semantic HTML berarti menggunakan tag yang menjelaskan _makna_ konten, bukan sekadar tampilan. Ini penting untuk SEO, accessibility, dan keterbacaan kode.

| Tag         | Fungsi                                                |
| ----------- | ----------------------------------------------------- |
| `<header>`  | Bagian kepala halaman/section (logo, judul, navigasi) |
| `<nav>`     | Kumpulan link navigasi                                |
| `<main>`    | Konten utama halaman (hanya boleh 1 per halaman)      |
| `<section>` | Pengelompokan konten yang punya tema/topik sendiri    |
| `<footer>`  | Bagian bawah halaman/section (copyright, kontak)      |

**Contoh: `<div>` vs Semantic**

```html
<!-- ❌ Tidak semantic -->
<div class="header">
  <div class="nav">...</div>
</div>

<!-- ✅ Semantic -->
<header>
  <nav>...</nav>
</header>
```

**Kenapa penting?**

- Search engine (Google) lebih mudah memahami struktur halaman → SEO lebih baik.
- Screen reader (accessibility) bisa "melompat" antar section dengan lebih baik.
- Developer lain lebih mudah membaca struktur kode.

### 1.2 Form & Input

Form adalah cara utama menangkap data dari pengguna.

```html
<form>
  <label for="email">Email</label>
  <input
    type="email"
    id="email"
    name="email"
    placeholder="you@example.com"
    required
  />

  <label for="password">Password</label>
  <input type="password" id="password" name="password" required />

  <label for="role">Role</label>
  <select id="role" name="role">
    <option value="user">User</option>
    <option value="admin">Admin</option>
  </select>

  <button type="submit">Login</button>
</form>
```

**Poin penting:**

- `type="email"` dan `type="password"` memberi validasi & keyboard yang sesuai (khususnya di mobile).
- `<label for="...">` wajib dipasangkan dengan `id` pada input untuk accessibility.
- `<button type="submit">` vs `type="button"` — submit akan mengirim form, button biasa tidak.

### 1.3 Attributes & Meta Tags

**Attribute umum:**

- `id` — unik, hanya boleh dipakai 1 kali per halaman. Biasa dipakai untuk targeting JS/CSS spesifik.
- `class` — bisa dipakai berkali-kali, untuk styling/grouping elemen.
- State attributes: `disabled`, `readonly`, `checked`, `hidden`.

```html
<input type="text" disabled placeholder="Tidak bisa diedit" />
<input type="text" readonly value="Hanya bisa dibaca" />
```

**Meta Tags dasar untuk SEO** (diletakkan di `<head>`):

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Judul Halaman - Sangat Penting untuk SEO</title>
  <meta
    name="description"
    content="Deskripsi singkat halaman, muncul di hasil pencarian Google."
  />
</head>
```

> 💡 **Insight:** `<title>` dan `meta description` adalah dua elemen SEO paling berpengaruh untuk klik dari hasil pencarian.

---

## 2. CSS: Layouting & Visual

### 2.1 The Box Model

Setiap elemen HTML pada dasarnya adalah sebuah "kotak" yang terdiri dari 4 layer:

```
┌─────────────────────────────┐
│         margin              │
│  ┌───────────────────────┐  │
│  │       border           │  │
│  │  ┌─────────────────┐  │  │
│  │  │    padding       │  │  │
│  │  │  ┌───────────┐  │  │  │
│  │  │  │  content   │  │  │  │
│  │  │  └───────────┘  │  │  │
│  │  └─────────────────┘  │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

- **content** — isi asli elemen (teks, gambar).
- **padding** — jarak dalam, antara content dan border.
- **border** — garis pembatas elemen.
- **margin** — jarak luar, antara elemen ini dengan elemen lain.

**`box-sizing: border-box`** — wajib dipahami:

```css
* {
  box-sizing: border-box;
}
```

Tanpa `border-box`, `width` yang kamu set hanya berlaku untuk `content`, sehingga `padding` dan `border` akan **menambah** ukuran total elemen (sering membuat layout "bocor"). Dengan `border-box`, `width` mencakup content + padding + border, jadi ukuran akhir elemen sesuai yang di-set.

### 2.2 Modern Layouting

#### Flexbox (Layout 1 Dimensi)

Flexbox ideal untuk mengatur elemen dalam satu baris atau satu kolom.

```css
.container {
  display: flex;
  justify-content: space-between; /* horizontal alignment */
  align-items: center; /* vertical alignment */
  flex-wrap: wrap; /* boleh pindah baris jika sempit */
}
```

| Property          | Fungsi                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| `justify-content` | Mengatur posisi horizontal (main axis): `flex-start`, `center`, `space-between`, `space-around` |
| `align-items`     | Mengatur posisi vertikal (cross axis): `flex-start`, `center`, `stretch`                        |
| `flex-wrap`       | Menentukan apakah item boleh "turun baris" (`wrap`) atau tetap 1 baris (`nowrap`)               |

**Kapan pakai Flexbox?** Navbar, card dalam 1 baris, tombol sejajar, centering elemen.

#### Grid (Layout 2 Dimensi)

Grid ideal untuk layout yang butuh kontrol baris **dan** kolom sekaligus.

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 kolom sama lebar */
  gap: 16px; /* jarak antar kolom & baris */
}
```

**Kapan pakai Grid?** Layout dashboard, galeri foto, halaman dengan sidebar + konten utama.

> 💡 **Aturan praktis:** Flexbox untuk 1 arah (baris/kolom), Grid untuk layout 2 arah (baris & kolom bersamaan).

### 2.3 Positioning

```css
.static {
  position: static;
} /* default, mengikuti alur normal dokumen */
.relative {
  position: relative;
} /* offset relatif ke posisi aslinya sendiri */
.absolute {
  position: absolute;
} /* keluar dari alur, relatif ke parent terdekat yang position-nya bukan static */
.fixed {
  position: fixed;
} /* relatif ke viewport, tetap di tempat saat scroll */
.sticky {
  position: sticky;
} /* normal sampai titik tertentu, lalu "menempel" */
```

**Contoh kasus nyata:**

- `sticky` → header yang menempel di atas saat di-scroll.
- `fixed` → tombol "back to top" atau chat widget.
- `absolute` → badge notifikasi di pojok icon.

**`z-index`** mengatur elemen mana yang tampil di atas elemen lain (hanya berlaku pada elemen yang punya `position` selain `static`):

```css
.modal {
  position: fixed;
  z-index: 100;
}
.overlay {
  position: fixed;
  z-index: 50;
}
```

Semakin besar nilai `z-index`, semakin elemen tersebut ditampilkan di depan/atas.

---

## 3. JavaScript: Logika Modern & Manipulasi Data

### 3.1 Variabel & Scope

```js
const nama = "Budi"; // tidak bisa diganti nilainya (reassign)
let umur = 25; // bisa diganti nilainya
umur = 26; // ✅ valid

nama = "Andi"; // ❌ Error! const tidak bisa direassign
```

**Kenapa tinggalkan `var`?**

- `var` punya scope yang membingungkan (function-scoped, bisa "bocor" keluar block `{}`).
- `let` dan `const` bersifat **block-scoped** — lebih aman dan predictable.

```js
if (true) {
  var x = 10;
  let y = 20;
}
console.log(x); // 10 (bocor keluar block!)
console.log(y); // ❌ Error, y tidak terdefinisi di luar block
```

> 💡 **Aturan praktis:** Selalu pakai `const` sebagai default. Gunakan `let` hanya jika nilainya memang akan berubah.

### 3.2 Truthy & Falsy

JavaScript otomatis mengonversi nilai ke `true` atau `false` saat dievaluasi sebagai boolean (misalnya dalam `if`).

**Nilai yang dianggap Falsy (hanya ini):**

```js
false;
0;
(""); // string kosong
null;
undefined;
NaN;
```

**Semua nilai lain dianggap Truthy**, termasuk:

```js
"0"     // string berisi "0" tetap truthy!
[]      // array kosong tetap truthy
{}      // object kosong tetap truthy
```

**Contoh kasus nyata (bug umum):**

```js
const jumlah = 0;

if (jumlah) {
  console.log("Ada data");
} else {
  console.log("Tidak ada data"); // ini yang jalan, karena 0 itu falsy
}
```

Ini sering jadi sumber bug ketika mengecek data dari API — misalnya angka `0` dianggap "tidak ada" padahal itu adalah data yang valid.

### 3.3 Arrow Functions

```js
// Function biasa
function tambah(a, b) {
  return a + b;
}

// Arrow function
const tambah = (a, b) => {
  return a + b;
};

// Implicit return (tanpa {} dan return, jika hanya 1 baris ekspresi)
const tambah = (a, b) => a + b;

// Satu parameter, kurung boleh dihilangkan
const kuadrat = (n) => n * n;
```

**Perbedaan penting dengan function biasa:** arrow function tidak punya `this` sendiri — ia mewarisi `this` dari scope di luarnya. Ini sangat relevan nanti di Vue Composition API dan di dalam callback seperti `map()`, `filter()`.

### 3.4 Object & Array

#### Destructuring

Mengambil nilai dari object/array langsung ke variabel baru.

```js
// Object destructuring
const user = { nama: "Sari", umur: 30, kota: "Jakarta" };
const { nama, kota } = user;
console.log(nama); // "Sari"

// Array destructuring
const warna = ["merah", "hijau", "biru"];
const [pertama, kedua] = warna;
console.log(pertama); // "merah"

// Sering dipakai saat fetch API:
const { data } = await response.json();
```

#### Spread & Rest (`...`)

**Spread** — "membuka" isi array/object untuk di-copy atau digabung (tanpa mengubah data asli / immutability):

```js
const arrOriginal = [1, 2, 3];
const arrCopy = [...arrOriginal, 4]; // [1, 2, 3, 4]
// arrOriginal tetap [1, 2, 3], tidak berubah

const userLama = { nama: "Budi", umur: 25 };
const userBaru = { ...userLama, umur: 26 }; // { nama: "Budi", umur: 26 }
```

**Rest** — mengumpulkan sisa elemen/parameter ke dalam satu variabel:

```js
const [pertama, ...sisanya] = [1, 2, 3, 4];
console.log(pertama); // 1
console.log(sisanya); // [2, 3, 4]

function jumlahkanSemua(...angka) {
  return angka.reduce((total, n) => total + n, 0);
}
jumlahkanSemua(1, 2, 3); // 6
```

> 💡 **Kenapa immutability penting?** Di Vue/React, mengubah data secara langsung (mutasi) bisa membuat reactivity tidak terdeteksi. Spread membantu membuat _copy baru_ dari data, bukan mengubah data lama secara langsung.

### 3.5 Array Methods (Persiapan `v-for`)

Method-method ini akan sangat sering dipakai saat menampilkan data dari API ke UI (nanti dengan `v-for` di Vue).

```js
const produk = [
  { nama: "Sepatu", harga: 200000, stok: 5 },
  { nama: "Tas", harga: 150000, stok: 0 },
  { nama: "Baju", harga: 100000, stok: 10 },
];

// map() — transformasi setiap item, hasil array baru dengan panjang sama
const namaProduk = produk.map((p) => p.nama);
// ["Sepatu", "Tas", "Baju"]

// filter() — menyaring item sesuai kondisi, hasil array baru (bisa lebih pendek)
const tersedia = produk.filter((p) => p.stok > 0);
// [{ nama: "Sepatu", ... }, { nama: "Baju", ... }]

// find() — mencari SATU item pertama yang sesuai kondisi
const tas = produk.find((p) => p.nama === "Tas");
// { nama: "Tas", harga: 150000, stok: 0 }

// reduce() — mengakumulasi array menjadi satu nilai
const totalHarga = produk.reduce((total, p) => total + p.harga, 0);
// 450000
```

| Method     | Input → Output                    | Kegunaan Umum                        |
| ---------- | --------------------------------- | ------------------------------------ |
| `map()`    | Array → Array (sama panjang)      | Transformasi data untuk ditampilkan  |
| `filter()` | Array → Array (bisa lebih pendek) | Menyaring data sesuai kondisi        |
| `find()`   | Array → 1 item / undefined        | Mencari data spesifik                |
| `reduce()` | Array → 1 nilai apapun            | Total, rata-rata, atau agregasi lain |

---

## 4. JavaScript: Asynchronous & Data Fetching

### 4.1 Konsep Promise

Promise adalah objek yang merepresentasikan hasil dari operasi asynchronous (misalnya fetch data dari server) yang **belum tentu selesai saat itu juga**.

**3 state wajib dari Promise:**

| State         | Arti                                           |
| ------------- | ---------------------------------------------- |
| **Pending**   | Operasi masih berjalan (loading)               |
| **Fulfilled** | Operasi berhasil (success), menghasilkan nilai |
| **Rejected**  | Operasi gagal (error)                          |

```js
const ambilData = new Promise((resolve, reject) => {
  const berhasil = true;

  setTimeout(() => {
    if (berhasil) {
      resolve("Data berhasil diambil"); // → Fulfilled
    } else {
      reject("Terjadi kesalahan"); // → Rejected
    }
  }, 1000);
});

ambilData
  .then((hasil) => console.log(hasil)) // dijalankan jika Fulfilled
  .catch((error) => console.log(error)); // dijalankan jika Rejected
```

**Kenapa ini penting?** Fetch data dari API (misalnya `fetch()`) selalu mengembalikan Promise, karena request ke server butuh waktu (network latency) dan hasilnya tidak instan.

### 4.2 Async / Await

`async/await` adalah cara penulisan Promise yang lebih modern dan terlihat seperti kode synchronous biasa — lebih mudah dibaca.

```js
// Cara lama (.then chain)
fetch("https://api.example.com/produk")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.log(error));

// Cara modern (async/await)
async function ambilProduk() {
  const response = await fetch("https://api.example.com/produk");
  const data = await response.json();
  console.log(data);
}
```

**Aturan penting:**

- `await` hanya bisa dipakai di dalam function yang dideklarasikan `async`.
- `await` akan "menunggu" Promise selesai sebelum melanjutkan baris kode berikutnya.

### 4.3 Error Handling

```js
async function ambilProduk() {
  try {
    const response = await fetch("https://api.example.com/produk");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Gagal mengambil data:", error.message);
  } finally {
    console.log("Proses fetch selesai (baik berhasil maupun gagal)");
  }
}
```

- `try` — kode yang mungkin gagal, dijalankan dulu.
- `catch` — dijalankan jika ada error di dalam `try`.
- `finally` — selalu dijalankan, apapun hasilnya (opsional, tapi sering dipakai untuk mematikan loading state).

> 💡 **Insight:** Pola `try/catch` dengan `async/await` ini adalah pola yang **akan selalu dipakai** saat fetch data di Vue 3 dan Nuxt.js — baik di `onMounted`, composable, maupun `useFetch` (Nuxt).

---

## 5. TypeScript: Pengenalan Dasar

TypeScript adalah JavaScript + sistem tipe (type system). Kode TypeScript di-_compile_ menjadi JavaScript biasa.

### 5.1 Basic Types

```ts
let namaProduk: string = "Sepatu";
let harga: number = 200000;
let tersedia: boolean = true;

// TypeScript akan memberi error jika tipe tidak sesuai
harga = "murah"; // ❌ Error: Type 'string' is not assignable to type 'number'
```

**Kenapa ini berguna?** Editor (VS Code) akan langsung memberi peringatan **sebelum** kode dijalankan, jika ada kesalahan tipe data — mencegah bug di production.

### 5.2 `interface` dan `type`

Digunakan untuk mendefinisikan **bentuk (shape)** dari sebuah object — sangat berguna saat integrasi dengan API.

```ts
interface Produk {
  id: number;
  nama: string;
  harga: number;
  stok?: number; // tanda "?" berarti opsional, boleh tidak ada
}

const produk: Produk = {
  id: 1,
  nama: "Sepatu",
  harga: 200000,
};
```

Alternatif dengan `type` (fungsinya serupa untuk kasus ini):

```ts
type Produk = {
  id: number;
  nama: string;
  harga: number;
  stok?: number;
};
```

**Contoh kasus nyata — response dari API:**

```ts
interface ApiResponse {
  success: boolean;
  data: Produk[];
}

async function ambilProduk(): Promise<ApiResponse> {
  const response = await fetch("https://api.example.com/produk");
  return response.json();
}
```

Dengan mendefinisikan `interface`, editor akan tahu persis field apa saja yang ada di dalam `data`, dan akan memberi auto-complete serta validasi tipe secara otomatis.

> 💡 **Aturan praktis:** `interface` umum dipakai untuk bentuk object (termasuk API response), `type` lebih fleksibel untuk union type atau tipe primitif kompleks. Untuk pemula, keduanya bisa dianggap serupa dulu.

---

## 🌤️ SESI SIANG: Styling Modern & Masuk ke Framework

## 6. Tailwind CSS: Utility First

### 6.1 Utility-first vs CSS Tradisional

**CSS Tradisional:**

```html
<div class="card">Konten</div>
```

```css
.card {
  display: flex;
  padding: 16px;
  border-radius: 8px;
  background-color: white;
}
```

**Tailwind (Utility-first):**

```html
<div class="flex p-4 rounded-lg bg-white">Konten</div>
```

Dengan Tailwind, kamu menulis styling **langsung di class HTML** menggunakan class-class kecil siap pakai (utility classes), tanpa perlu menulis file CSS terpisah untuk setiap komponen.

**Kelebihan:** development lebih cepat, tidak perlu bolak-balik antara file HTML dan CSS, konsisten karena pakai design token bawaan (spacing, warna, dll).

### 6.2 Penerapan Flexbox, Grid, dan Spacing di Tailwind

```html
<!-- Flexbox -->
<div class="flex justify-between items-center">
  <span>Kiri</span>
  <span>Kanan</span>
</div>

<!-- Grid -->
<div class="grid grid-cols-3 gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- Spacing (padding & margin) -->
<div class="p-4 m-2">
  <!-- padding: 1rem, margin: 0.5rem -->
  Konten
</div>
```

| CSS Native                              | Tailwind Class    |
| --------------------------------------- | ----------------- |
| `display: flex`                         | `flex`            |
| `justify-content: space-between`        | `justify-between` |
| `align-items: center`                   | `items-center`    |
| `display: grid`                         | `grid`            |
| `grid-template-columns: repeat(3, 1fr)` | `grid-cols-3`     |
| `gap: 16px`                             | `gap-4`           |
| `padding: 16px`                         | `p-4`             |

> 💡 **Insight:** Angka di Tailwind (seperti `p-4`, `gap-4`) bukan pixel langsung, tapi berdasarkan skala spacing bawaan (biasanya 1 unit = 0.25rem = 4px). Jadi `p-4` = 16px.

---

## 7. Vue 3: Composition API

### 7.1 Reactivity: `ref` vs `reactive`

Reactivity berarti Vue akan otomatis meng-update tampilan (UI) setiap kali data berubah.

```js
import { ref, reactive } from "vue";

// ref — untuk nilai tunggal (string, number, boolean)
const jumlah = ref(0);
console.log(jumlah.value); // wajib pakai .value untuk akses/ubah nilai
jumlah.value++;

// reactive — untuk object/array
const user = reactive({
  nama: "Budi",
  umur: 25,
});
console.log(user.nama); // tidak perlu .value
user.umur = 26;
```

|                          | `ref`                               | `reactive`                                                |
| ------------------------ | ----------------------------------- | --------------------------------------------------------- |
| Cocok untuk              | Primitive (string, number, boolean) | Object, array                                             |
| Akses nilai              | Perlu `.value`                      | Langsung (tanpa `.value`)                                 |
| Bisa diganti seluruhnya? | Ya (`jumlah.value = 5`)             | Tidak bisa direplace seluruhnya (harus ubah property-nya) |

> 💡 **Aturan praktis:** Kebanyakan developer Vue modern lebih sering pakai `ref` untuk semua jenis data (termasuk object) karena lebih konsisten dan fleksibel — tapi keduanya valid untuk dipelajari.

### 7.2 Directives Dasar

#### `v-if` / `v-else` (Rendering Kondisional)

```html
<template>
  <p v-if="stok > 0">Stok tersedia</p>
  <p v-else>Stok habis</p>
</template>
```

#### `v-for` (Rendering List/Array)

```html
<template>
  <ul>
    <li v-for="produk in daftarProduk" :key="produk.id">
      {{ produk.nama }} - Rp{{ produk.harga }}
    </li>
  </ul>
</template>
```

> ⚠️ **Wajib:** `:key` harus selalu diisi dengan nilai unik (biasanya `id`) agar Vue bisa melacak perubahan list dengan efisien.

#### `v-model` (Two-way Data Binding)

```html
<template>
  <input v-model="nama" placeholder="Masukkan nama" />
  <p>Halo, {{ nama }}!</p>
</template>

<script setup>
  import { ref } from "vue";
  const nama = ref("");
</script>
```

`v-model` menghubungkan nilai input secara dua arah: perubahan di input akan otomatis mengubah variabel, dan sebaliknya.

### 7.3 Komunikasi Komponen: `props` dan `emit`

**`props`** — mengirim data dari komponen parent ke child (satu arah, ke bawah):

```html
<!-- ParentComponent.vue -->
<template>
  <ProdukCard :nama="'Sepatu'" :harga="200000" />
</template>
```

```html
<!-- ProdukCard.vue (child) -->
<script setup>
  defineProps({
    nama: String,
    harga: Number,
  });
</script>

<template>
  <div>{{ nama }} - Rp{{ harga }}</div>
</template>
```

**`emit`** — melempar event dari child ke parent (satu arah, ke atas):

```html
<!-- ProdukCard.vue (child) -->
<script setup>
  const emit = defineEmits(["tambahKeranjang"]);

  function handleClick() {
    emit("tambahKeranjang", { nama: "Sepatu", harga: 200000 });
  }
</script>

<template>
  <button @click="handleClick">Tambah ke Keranjang</button>
</template>
```

```html
<!-- ParentComponent.vue -->
<template>
  <ProdukCard @tambah-keranjang="handleTambah" />
</template>

<script setup>
  function handleTambah(produk) {
    console.log("Ditambahkan:", produk);
  }
</script>
```

> 💡 **Analogi:** `props` seperti orang tua memberi uang saku ke anak (ke bawah). `emit` seperti anak lapor ke orang tua bahwa sesuatu terjadi (ke atas). Data hanya mengalir satu arah di masing-masing mekanisme — inilah yang membuat aliran data di Vue mudah dilacak.

### 7.4 Lifecycle Hook: `onMounted`

`onMounted` menjalankan kode saat komponen **pertama kali selesai dirender** ke DOM. Paling sering dipakai untuk fetch data dari API.

```html
<script setup>
  import { ref, onMounted } from "vue";

  const daftarProduk = ref([]);

  onMounted(async () => {
    try {
      const response = await fetch("https://api.example.com/produk");
      daftarProduk.value = await response.json();
    } catch (error) {
      console.log("Gagal ambil data:", error);
    }
  });
</script>

<template>
  <ul>
    <li v-for="produk in daftarProduk" :key="produk.id">{{ produk.nama }}</li>
  </ul>
</template>
```

> 💡 Inilah titik pertemuan semua materi sebelumnya: `async/await`, `try/catch`, `ref`, dan `v-for` — semua dipakai bersamaan dalam satu component nyata.

---

## 🌉 MATERI TRANSISI: Jembatan ke Nuxt.js

## 8. Konsep Arsitektur Web & Ekosistem

### 8.1 SPA vs SSR

**SPA (Single Page Application)** — seperti Vue murni (dibuat dengan Vite):

- Browser mengunduh 1 file HTML kosong + JavaScript besar.
- Semua rendering terjadi **di browser** (client-side).
- Halaman pertama kali dimuat "kosong" sesaat sebelum JS berjalan.
- **Kelemahan SEO:** search engine crawler kadang kesulitan membaca konten yang di-render oleh JavaScript.

**SSR (Server-Side Rendering)** — seperti Nuxt.js:

- Server sudah merender HTML **lengkap dengan konten** sebelum dikirim ke browser.
- Browser menerima HTML yang sudah "jadi", lalu JavaScript baru mengambil alih untuk interaktivitas (proses ini disebut _hydration_).
- **SEO lebih baik** karena crawler langsung melihat konten jadi, tanpa perlu menjalankan JavaScript.

|                      | SPA (Vue murni)                         | SSR (Nuxt.js)                                 |
| -------------------- | --------------------------------------- | --------------------------------------------- |
| Rendering awal       | Di browser                              | Di server                                     |
| SEO                  | Kurang optimal                          | Optimal                                       |
| Waktu render pertama | Bisa terasa kosong sesaat               | Konten langsung tampak                        |
| Cocok untuk          | Dashboard internal, aplikasi login-only | Company profile, e-commerce, blog (butuh SEO) |

### 8.2 Client vs Server

Di Nuxt, kode yang kamu tulis bisa berjalan di **dua tempat berbeda**:

- **Server (Node.js)** — berjalan di terminal/VPS, tidak punya akses ke `window`, `document`, atau `localStorage`. Biasa dipakai untuk fetch data awal, akses database.
- **Client (Browser)** — berjalan di browser pengguna, punya akses penuh ke DOM dan Web API.

```js
// Contoh: kode yang hanya boleh jalan di client
if (typeof window !== "undefined") {
  console.log(window.innerWidth);
}
```

> ⚠️ **Kesalahan umum pemula Nuxt:** mencoba mengakses `window` atau `localStorage` di kode yang dieksekusi di server → akan error karena objek tersebut tidak ada di Node.js.

### 8.3 Vue Router Dasar

Vue Router mengatur navigasi antar "halaman" di dalam SPA.

```js
const routes = [
  { path: "/", component: HomePage },
  { path: "/produk", component: ProdukPage },
  { path: "/users/:id", component: UserDetailPage }, // dynamic param
];
```

**Dynamic Params** — bagian URL yang bisa berubah-ubah (misalnya ID user):

```html
<!-- UserDetailPage.vue -->
<script setup>
  import { useRoute } from "vue-router";

  const route = useRoute();
  console.log(route.params.id); // ambil nilai :id dari URL, misalnya "/users/42" → "42"
</script>
```

> 💡 Di Nuxt.js, routing ini **otomatis** berdasarkan struktur folder (`pages/users/[id].vue`) — tidak perlu didefinisikan manual seperti di Vue murni. Tapi memahami konsep dynamic params tetap penting.

### 8.4 Pinia (Global State)

Pinia adalah library untuk menyimpan data **global** yang bisa diakses dari halaman/komponen manapun — tanpa perlu passing `props` berlapis-lapis.

**Kapan dibutuhkan?** Data user yang login, isi keranjang belanja, tema (dark/light mode) — data yang dipakai di banyak tempat berbeda.

```js
// stores/user.js
import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore("user", () => {
  const nama = ref(null);
  const isLoggedIn = ref(false);

  function login(namaUser) {
    nama.value = namaUser;
    isLoggedIn.value = true;
  }

  function logout() {
    nama.value = null;
    isLoggedIn.value = false;
  }

  return { nama, isLoggedIn, login, logout };
});
```

```html
<!-- Dipakai di komponen manapun -->
<script setup>
  import { useUserStore } from "@/stores/user";

  const userStore = useUserStore();
</script>

<template>
  <p v-if="userStore.isLoggedIn">Halo, {{ userStore.nama }}!</p>
  <button v-else @click="userStore.login('Budi')">Login</button>
</template>
```

> 💡 **Analogi:** Kalau `props`/`emit` seperti mengirim surat antar tetangga (harus lewat rumah-rumah di antaranya), Pinia seperti papan pengumuman di tengah kota yang bisa dibaca dan ditulis oleh siapa saja — tanpa perlu tahu siapa yang menulis sebelumnya.

---

# 📝 QUIZ

## Quiz Sesi Pagi

**1.** Apa perbedaan utama antara `<div>` dan tag semantic seperti `<section>`?

- A. `<section>` bisa diberi warna, `<div>` tidak
- B. `<section>` menjelaskan makna konten dan lebih baik untuk SEO/accessibility
- C. `<div>` hanya bisa dipakai sekali per halaman
- D. Tidak ada perbedaan, keduanya sama saja

**2.** Manakah pasangan yang benar untuk menghubungkan `<label>` dengan `<input>`?

- A. `<label name="email">` dan `<input id="email">`
- B. `<label for="email">` dan `<input id="email">`
- C. `<label id="email">` dan `<input for="email">`
- D. `<label>` tidak perlu dihubungkan dengan `<input>`

**3.** Dengan `box-sizing: border-box`, apa yang termasuk dalam nilai `width` yang di-set?

- A. Hanya content
- B. Content + margin
- C. Content + padding + border
- D. Content + padding + border + margin

**4.** Kapan sebaiknya menggunakan Flexbox dibanding Grid?

- A. Saat butuh layout 2 dimensi (baris dan kolom sekaligus)
- B. Saat butuh mengatur elemen dalam 1 baris atau 1 kolom
- C. Flexbox dan Grid selalu bisa saling menggantikan tanpa perbedaan
- D. Flexbox hanya untuk mobile

**5.** Elemen dengan `position: sticky` akan berperilaku seperti apa?

- A. Selalu diam di tempat yang sama seperti `fixed`
- B. Normal mengikuti alur dokumen, lalu "menempel" pada titik tertentu saat di-scroll
- C. Selalu keluar dari alur dokumen seperti `absolute`
- D. Tidak terpengaruh oleh scroll sama sekali

**6.** Apa hasil dari kode berikut?

```js
const arr = [1, 2, 3];
const arrBaru = [...arr, 4];
console.log(arr);
```

- A. `[1, 2, 3, 4]`
- B. `[1, 2, 3]`
- C. `[4, 1, 2, 3]`
- D. Error

**7.** Manakah nilai berikut yang bersifat **truthy** di JavaScript?

- A. `0`
- B. `""`
- C. `"0"`
- D. `null`

**8.** Apa fungsi dari method array `filter()`?

- A. Mengubah setiap item menjadi nilai baru dengan panjang array yang sama
- B. Menyaring item sesuai kondisi, hasilnya array baru yang bisa lebih pendek
- C. Menggabungkan semua item menjadi satu nilai
- D. Mencari satu item pertama yang sesuai kondisi

**9.** Apa 3 state wajib dari sebuah Promise?

- A. Start, Progress, Finish
- B. Pending, Fulfilled, Rejected
- C. Loading, Success, Retry
- D. Init, Running, Done

**10.** Kenapa `await` hanya bisa dipakai di dalam function `async`?

- A. Karena itu aturan sintaks JavaScript untuk menandai bahwa function tersebut bisa "menunggu" penyelesaian Promise
- B. Karena `await` sebenarnya bisa dipakai di mana saja
- C. Karena `async` mengubah function menjadi Promise otomatis, tidak berkaitan dengan `await`
- D. Tidak ada hubungannya

**11.** Dalam TypeScript, apa arti tanda `?` pada property interface berikut?

```ts
interface Produk {
  nama: string;
  stok?: number;
}
```

- A. Property tersebut wajib bertipe number
- B. Property tersebut opsional, boleh tidak diisi
- C. Property tersebut akan otomatis bernilai 0
- D. Tanda tersebut tidak valid di TypeScript

---

## Quiz Sesi Siang

**12.** Apa perbedaan pendekatan Tailwind CSS dibanding CSS tradisional?

- A. Tailwind tidak mendukung Flexbox dan Grid
- B. Tailwind menulis styling langsung sebagai class utility di HTML, tanpa file CSS terpisah
- C. Tailwind hanya bisa dipakai di Vue
- D. Tailwind menggantikan HTML sepenuhnya

**13.** Manakah class Tailwind yang setara dengan `display: flex` dan `align-items: center`?

- A. `grid items-center`
- B. `flex items-center`
- C. `flex justify-center`
- D. `block items-center`

**14.** Apa perbedaan utama antara `ref` dan `reactive` di Vue 3?

- A. `ref` untuk object, `reactive` untuk primitive
- B. `ref` butuh akses `.value`, `reactive` untuk object dan diakses langsung
- C. Keduanya sama persis, tidak ada perbedaan
- D. `reactive` tidak reactive, hanya `ref` yang reactive

**15.** Kenapa `:key` wajib diisi saat menggunakan `v-for`?

- A. Agar kode terlihat lebih rapi
- B. Agar Vue bisa melacak perubahan list secara efisien
- C. `:key` sebenarnya opsional dan tidak wajib
- D. Untuk styling CSS

**16.** Bagaimana arah aliran data pada `props` dan `emit`?

- A. `props` dari child ke parent, `emit` dari parent ke child
- B. `props` dari parent ke child, `emit` dari child ke parent
- C. Keduanya dari parent ke child
- D. Keduanya dua arah (two-way)

**17.** Kapan `onMounted` dijalankan?

- A. Sebelum komponen dirender
- B. Setiap kali data berubah
- C. Saat komponen pertama kali selesai dirender ke DOM
- D. Hanya saat halaman di-refresh manual

---

## Quiz Materi Transisi

**18.** Apa kelebihan utama SSR (seperti Nuxt.js) dibanding SPA murni?

- A. SSR selalu lebih cepat di semua kondisi tanpa terkecuali
- B. SEO lebih baik karena search engine langsung menerima HTML dengan konten lengkap
- C. SSR tidak membutuhkan JavaScript sama sekali
- D. SSR tidak bisa dipakai untuk membuat aplikasi interaktif

**19.** Kenapa kode yang mengakses `window` atau `localStorage` bisa error di Nuxt.js?

- A. Karena Nuxt.js tidak mendukung JavaScript
- B. Karena sebagian kode Nuxt berjalan di server (Node.js) yang tidak memiliki objek `window`
- C. Karena `window` sudah dihapus dari JavaScript modern
- D. Karena hanya berlaku untuk Vue murni, bukan Nuxt

**20.** Apa fungsi utama Pinia dalam sebuah aplikasi Vue/Nuxt?

- A. Untuk styling komponen
- B. Untuk routing antar halaman
- C. Untuk menyimpan state/data global yang bisa diakses dari komponen manapun
- D. Untuk membuat animasi

---

## Kunci Jawaban

| No  | Jawaban | No  | Jawaban |
| --- | ------- | --- | ------- |
| 1   | B       | 11  | B       |
| 2   | B       | 12  | B       |
| 3   | C       | 13  | B       |
| 4   | B       | 14  | B       |
| 5   | B       | 15  | B       |
| 6   | B       | 16  | B       |
| 7   | C       | 17  | C       |
| 8   | B       | 18  | B       |
| 9   | B       | 19  | B       |
| 10  | A       | 20  | C       |

---

### Catatan untuk Instruktur

- **Passing grade yang disarankan:** 15/20 (75%) sebelum peserta lanjut ke sesi Nuxt.js.
- Soal-soal di atas fokus pada **konsep dan penerapan**, bukan hafalan sintaks — sesuai dengan tujuan kurikulum untuk membangun fondasi yang matang.
- Soal no. 6, 9, 10, 15, 16 adalah soal-soal "kunci" yang sering menjadi sumber bug bagi pemula saat masuk ke Vue/Nuxt — pastikan dibahas ulang jika banyak peserta salah.
