// var angka = prompt("Masukan angka :");

// switch (angka) {
//   case "1":
//     alert("Angka satu");
//     break;
//   case "2":
//     alert("Angka dua.");
//     break;
//   default:
//     alert("Bukan satu atau dua.");
//     break;
// }

// var item = prompt(
//   "Halooo brad, selamat datang di cek apakah makanan atau minumannya sehat tidak yahh... \n \nCikan Masukan nama makananya brad : \n(Pilihan cuman aya ieu hungkul yah : Bayam, Bala-bala, Alpukat, Kawa-kawa)"
// );

// switch (item) {
//   case "Bayam":
//     alert("Bayam mah sehat atuh boss...");
//     break;
//   case "Bala-bala":
//     alert("Teu pati sehat sih brad ieumah asli...");
//     break;
//   case "Alpukat":
//     alert("Sehat pisan sih brad ieumah asli ngan ulah loba teuing wehh...");
//     break;
//   case "Kawa-kawa":
//     alert(
//       "Ulah nyobaan weh... mun nggs candu rada dikurangan lah brad karunya awak... "
//     );
//     break;
//   default:
//     alert(
//       "Mun ceuk aing sih iqro nya, pan aya pilihanna ai maneh... naha beut nulis nu sejen belegug"
//     );
// }

var item = prompt(
  "Masukan nama makanan / minuman : \nCnth : Nasi, Daging, Susu, Hamburger, Softdrink"
);

switch (item) {
  case "Nasi":
  case "Daging":
  case "Susu":
    alert("Makanan / minuman SEHAT!");
    break;
  case "Hamburger":
  case "Softdrink":
    alert("Makanan / minuman TIDAK SEHAT!");
    break;
  default:
    alert("Anda memasukan makanan / minuman yang salah.");
}
