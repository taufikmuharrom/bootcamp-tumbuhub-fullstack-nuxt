// const namaToko = "Toko Serba Ada";
// let diskon = 0.1; // 10%
// let barang1 = 1000000;
// let barang2 = 500000;
// const totalBelanja = barang1 + barang2;

// // FUNCTION

// function hitungDiskonTanpaArrow(total, persenDiskon) {
//   let totalSetelahDiskon = total - total * persenDiskon;
//   return totalSetelahDiskon;
// }

// const hitungDiskonArrow = (total, persenDiskon) =>
//   hitungDiskonTanpaArrow(total, persenDiskon);

// function functionYangGaNerimaParameter() {
//   console.log("Ini adalah fungsi yang tidak menerima parameter");
// }

// function functionYangNerimaParameter(nama) {
//   console.log(`Halo, ${nama}!`);
// }
// functionYangGaNerimaParameter();
// functionYangNerimaParameter("Andi");

// const totalSetelahDiskon = hitungDiskonArrow(totalBelanja, diskon);
// console.log(
//   `Total belanja di ${namaToko} setelah diskon: Rp ${totalSetelahDiskon.toLocaleString("id-ID")}`,
// );

// // DESTRUCTURING OBJECT & ARRAY

// const contohObject = {
//   nama: "Budi",
//   umur: 25,
//   pekerjaan: "Programmer",
//   sapa: function () {
//     console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`);
//   },
// };
// console.log(contohObject);

// const { nama, umur, pekerjaan } = contohObject;
// console.log("Nama:", nama);
// console.log("Umur:", umur);
// console.log("Pekerjaan:", pekerjaan);

// const contohArray = [1, 2, 3, 4, 5];
// const [a, b, c, ...sisa] = contohArray;
// console.log("a:", a);
// console.log("b:", b);
// console.log("c:", c);
// console.log("sisa:", sisa);

// // SPREAD OPERATOR

// const array1 = [1, 2, 3];
// const array2 = [4, 5, 6];
// const gabunganArray = [...array1, ...array2];
// console.log("Gabungan Array:", gabunganArray);

// const object1 = { nama: "Andi", umur: 30 };
// const object2 = { pekerjaan: "Desainer", kota: "Jakarta" };
// const gabunganObject = { ...object1, ...object2 };
// console.log("Gabungan Object:", gabunganObject);

// TEMPATE LITERALS

const namaDepan = "Siti";
const namaBelakang = "Aisyah";
const umurSiti = 28;
const pesan = `Halo, nama saya ${namaDepan} ${namaBelakang}. Saya berumur ${umurSiti} tahun.`;
// console.log(pesan);

// OPTIONAL CHAINING

const user = {
  nama: "Rudi",
  alamat: {
    kota: "Bandung",
    provinsi: "Jawa Barat",
  },
};

// console.log("Kota:", user.alamat?.kodepos);

// ASYNC /AWAIT

async function fetchData() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
    );
    if (!response.ok) {
      throw new Error("Gagal mengambil data. Status: " + response.status);
    }
    const data = await response.json();
    console.log("Data yang diambil:", data);
  } catch (error) {
    console.error("Error:", error);
  }
}

// fetchData();

// ARRAY METHODS

const products = [
  {
    id: 1,
    name: "Sepatu Lari",
    price: 450000,
    category: "olahraga",
    stock: 12,
  },
  // total 0 => 0 + 450000 * 12 = 5.400.000
  { id: 2, name: "Kaos Polos", price: 85000, category: "fashion", stock: 0 },
  // total 5.400.000 => 5.400.000 + 85.000 * 0 = 5.400.000
  { id: 3, name: "Tas Ransel", price: 320000, category: "fashion", stock: 5 },
  // total 5.400.000 => 5.400.000 + 320.000 * 5 = 7.000.000
  { id: 4, name: "Botol Minum", price: 75000, category: "aksesoris", stock: 8 },
  // total 7.000.000 => 7.000.000 + 75.000 * 8 = 7.600.000
  { id: 5, name: "Topi Bucket", price: 120000, category: "fashion", stock: 3 },
  // total 7.600.000 => 7.600.000 + 120.000 * 3 = 8.000.000
];

const diskon = 0.5; // 50%

const produkDiskon = products.map((product) => {
  // console.log(
  //   `Produk: ${product.name}, Harga Asli: Rp ${product.price.toLocaleString("id-ID")}`,
  // );

  const hargaDiskon = product.price - product.price * diskon;
  // console.log(
  //   `Harga setelah diskon: Rp ${hargaDiskon.toLocaleString("id-ID")}`,
  // );
  return {
    ...product,
    hargaDiskon: hargaDiskon,
  };
});

console.log("Produk dengan diskon:", produkDiskon);

// FILTER, MAP, REDUCE
// Fitur 1: filter produk yang masih ada stoknya
const tersedia = products.filter((product) => product.price > 75000);

// Fitur 2: tampilkan nama + harga format rupiah
const katalog = tersedia.map(
  (p) => `${p.name} — Rp ${p.price.toLocaleString("id-ID")}`,
);

// Fitur 3: hitung total nilai inventori
const totalNilai = products.reduce((total, p) => total + p.price * p.stock, 0);

console.log("📦 Produk tersedia:", katalog);
console.log("💰 Total nilai stok: Rp", totalNilai.toLocaleString("id-ID"));
