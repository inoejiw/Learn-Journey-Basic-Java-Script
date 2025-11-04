// Membuat object

// // ! cara 1 - function declaration
// function halo() {
//   console.log(this);
//   console.log("halo");
// }

// halo();

// ? This pada function declaration mengembalikan object global

// ! cara 2 - object literal
// var obj = { nama: "Ihsan", no: "10" };
// obj.hallo = function () {
//   console.log(this);
//   console.log("halo2");
// };

// obj.hallo();

// ? This pada obbject literal mengembalikan object yang bersangkutan

// ! cara 3 - constructor
function Halo() {
  console.log(this);
  console.log("Hallo3");
}
new Halo();

// ? This pada contructor mengembalikan object yang baru dibuat
