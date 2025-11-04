// var mhs = {
//   nama: "Ihsan",
//   umur: "23",
//   IPS: [3.0, 3.0, 3.0, 3.0],
//   alamat: {
//     jalan: "Kp. Merkar sari",
//     Kota: "Kabupaten Garut",
//     Provinsi: "Jawa Barat",
//   },
// };

var dataMahasiswa = {
  namaLEngkap: "Ihsan Nursyahjiwa",
  nomorPokokMahasiswa: "24073122021",
  prodi: "Rekayasa Perangkat Lunak",
  fakultas: "Fakultas Komunikasi dan Informasi",
  ipSemester: [3.49, 3.65, 3.42, 3.84, 3.59, 3.42],

  ipKumulatif: function () {
    var total = 0;
    var ips = this.ipSemester;
    for (var i = 0; 1 < ips; i++) {
      total += ips[i];
    }
    return total / ips.length;
  },

  alamatRumah: {
    alamat: "Kp. Mekar sari",
    kelurahan: "Sukakarya",
    kecamatan: "Tarogong kidul",
    kabupaten: "Garut",
    provinsi: "Jawa Barat",
    kodePos: "44151",
  },
};
