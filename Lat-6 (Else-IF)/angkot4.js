// for (var ulang = true; ulang; ) {
//   var nilai = prompt("Masukan Nilai :");

//   if (nilai % 2 == 0) {
//     alert("Angka " + nilai + " adalah Genap.");
//   } else {
//     alert("Angka " + nilai + " adalah Ganjil.");
//   }

//   var ulang = confirm("Ulang ?");
// }

// var nilai = prompt("Masukan nilai :");

// if (nilai % 2 == 0) {
//   alert("Angka " + nilai + " dalah Genap.");
// } else if (nilai % 2 == 1) {
//   alert("Angka " + nilai + " Adalah Ganjil.");
// } else {
//   alert("Yang anda masukan bukan angka !");
// }

// for (var ulang = true; ulang; ) {
//   var angka = prompt("Masukan Angka :");

//   if (angka % 2 == 0) {
//     alert(angka + " Merupakan nilai genap.");
//   } else if (angka % 2 == 1) {
//     alert(angka + " Merupakan angka ganjil.");
//   } else {
//     alert("Yang anda masukan bukan angka!");
//   }

//   ulang = confirm("Ulang kah ?");
// }

var jumlahAngkot = 10;
var angkotBeroperasi = 6;
var angkotLembur = 7;

for (var noAngkot = 1; noAngkot <= 10; noAngkot++) {
  if (noAngkot <= angkotBeroperasi) {
    console.log("Angkot No. " + noAngkot + " beroperasi dengan baik");
  } else if (noAngkot == angkotLembur) {
    console.log("Angkot No. " + noAngkot + " sedang lembur.");
  } else {
    console.log("Angkot No. " + noAngkot + " tidak beroperasi dengan baik.");
  }
}
