// ! Object Literal
// var dataMhs1 = {
//   nama: "Ihsan Nursyahjiwa",
//   npm: "24073122021",
//   email: "24073122021@fkominfo.uniga.ac.id",
//   jurusan: "Rekayasa Perangkat Lunak",
// };

// var dataMhs2 = {
//   nama: "Rd. Aldy Rivaldi",
//   npm: "24073122022",
//   email: "24073122022@fkominfo.uniga.ac.id",
//   jurusan: "Rekayasa Perangkat Lunak",
// };

// ! Function Declaration
// function buatObjectMhs(nama, npm, email, jurusan) {
//   var mhs = {};
//   mhs.nama = nama;
//   mhs.npm = npm;
//   mhs.email = email;
//   mhs.jurusan = jurusan;

//   return mhs;
// }

// var mhs3 = buatObjectMhs(
//   "Ihsan Nursyahjiwa",
//   "24073122021",
//   "24073122021@fkominfo.uniga.ac.id",
//   "Rekayasa Perangkat Lunak"
// );

// ! Constructor
function Mahasiswa(nama, npm, email, jurusan) {
  this.nama = nama;
  this.npm = npm;
  this.email = email;
  this.jurusan = jurusan;
}

var mhs4 = new Mahasiswa(
  "Ihsan Nursyahjiwa",
  "24073122021",
  "24073122021@fkominfo.uniga.ac.id",
  "Rekayasa Perangkat Lunak"
);
