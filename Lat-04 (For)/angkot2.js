// for (var noAngkot = 1; noAngkot <= 10; noAngkot++) {
//   console.log("hello world : " + noAngkot + "x");
// }

// var jumlahAngkot = 10;
// var noAngkot = 1;
// var angkotBeroperasi = 4;

// while (noAngkot <= angkotBeroperasi) {
//   console.log("Angkot No. " + noAngkot + " beroperasi dengan baik.");

//   noAngkot++;
// }

// for (
//   noAngkot;
//   (noAngkot > angkotBeroperasi) & (noAngkot <= jumlahAngkot);
//   noAngkot++
// ) {
//   console.log("Angkot No. " + noAngkot + " tidak beroperasi dengan baik.");
// }

var jumlahAngkot = 10;
var noAngkot = 1;
var angkotBeroperasi = 9;

while (noAngkot <= angkotBeroperasi) {
  console.log("Angkot No. " + noAngkot + " beroperasi dengan baik");

  noAngkot++;
}

for (noAngkot = angkotBeroperasi + 1; noAngkot <= jumlahAngkot; noAngkot++) {
  console.log("Angkot No. " + noAngkot + " tidak beroperasi dengan baik.");
}
