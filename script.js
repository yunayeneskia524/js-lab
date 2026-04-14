// Menggunakan var
var nama = "Yuna";

// Menggunakan let
let umur = 20;

// Menggunakan const
const jurusan = "Informatika";

console.log("Nama:", nama);
console.log("Umur:", umur);
console.log("Jurusan:", jurusan);

document.getElementById("output").innerHTML =
    "Nama: " + nama + "<br>" +
    "Umur: " + umur + "<br>" +
    "Jurusan: " + jurusan;

// Number
let angka = 10;

// String
let teks = "Belajar JavaScript";

// Boolean
let isActive = true;

// Array
let buah = ["Apel", "Jeruk", "Mangga"];

// Object
let mahasiswa = {
    nama: "Yuna",
    umur: 20,
    jurusan: "Informatika"
};

console.log(typeof angka);      // number
console.log(typeof teks);       // string
console.log(typeof isActive);   // boolean
console.log(typeof buah);       // object (array dianggap object)
console.log(typeof mahasiswa);  // object

let a = 10;
let b = 5;

// Operasi aritmatika
let tambah = a + b;
let kurang = a - b;
let kali = a * b;
let bagi = a / b;

// Tampilkan di console
console.log("Penjumlahan:", tambah);
console.log("Pengurangan:", kurang);
console.log("Perkalian:", kali);
console.log("Pembagian:", bagi);

// Perbandingan
console.log(a > b);   // true
console.log(a < b);   // false
console.log(a == b);  // false
console.log(a != b);  // true

// Logika
let hasilLogika = (a > b) && (b > 0);
console.log("Hasil logika:", hasilLogika);

