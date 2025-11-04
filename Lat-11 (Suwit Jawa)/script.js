var ulang = true;
while (ulang) {
  // ? Menangkap pilihan player
  var i = prompt("Pilih satu : Gajah, Semut, Orang");

  // ? Menangkap pilihan computer
  // ! Membangkitkan pilihan random
  var comp = Math.random();

  if (comp < 0.36) {
    comp = "Gajah";
  } else if (comp >= 0.36 && comp < 0.67) {
    comp = "Semut";
  } else {
    comp = "Orang";
  }

  // ? Menentukan rules
  var hasil = "";

  if (i == comp) {
    hasil = "Seri";
  } else if (i == "Gajah") {
    hasil = comp == "Semut" ? "Kalah" : "Menang";
  } else if (i == "Semut") {
    hasil = comp == "Gajah" ? "Menang" : "Kalah";
  } else if (i == "Orang") {
    hasil = comp == "Gajah" ? "Kalah" : "Menang";
  } else {
    hasil = "memasukan nama yang salah";
  }

  alert(
    "Kamu memilih : " +
      i +
      "\nDan komputer memilih : " +
      comp +
      "\nMaka Hasilnya : Kamu " +
      hasil
  );

  ulang = confirm("Apakah ingin ulang Kembali ?");
}

alert("Terima Kasih Sudah Bermain!");

// var hasil = "";

// if (i == comp) {
//   hasil = "Seri";
// } else if (i == "Gajah") {
//   if (comp == "Orang") {
//     hasil = "Kalah";
//   } else {
//     hasil = "Menang";
//   }
// } else if (i == "Semut") {
//   if (comp == "Orang") {
//     hasil = "Kalah";
//   } else {
//     hasil = "Menang";
//   }
// } else if (i == "Orang") {
//   if (comp == "gajah") {
//     hasil = "Kalah";
//   } else {
//     hasil = "Menang";
//   }
// } else {
//   alert("Kamu memasukan isi yang salah!");
// }

// alert(
//   "Kamu " +
//     "'" +
//     i +
//     "'" +
//     " dan comp " +
//     comp +
//     " Hasilnya adalah : Kamu " +
//     hasil
// );
