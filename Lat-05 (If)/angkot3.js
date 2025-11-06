var jumlahAngkot = 10;
var angkotBeroperasi = 6;

// if (noAngkot <= 6) {
//   for (noAngkot; noAngkot <= angkotBeroperasi; noAngkot++) {
//     console.log("Angkot No. " + noAngkot + " beroperasi dengan baik.");
//   }
// } else {
//   for (noAngkot = angkotBeroperasi + 1; noAngkot <= 10; noAngkot++) {
//     console.log("Angkot No. " + noAngkot + " tidak beroperasi dengan baik.");
//   }
// }

for (var noAngkot = 1; noAngkot <= 10; noAngkot++) {
  if (noAngkot <= angkotBeroperasi) {
    console.log("Angkot No. " + noAngkot + " beroperasi dengan baik.");
  } else {
    console.log("Angkot No. " + noAngkot + " tidak beroperasi dengan baik.");
  }
}
