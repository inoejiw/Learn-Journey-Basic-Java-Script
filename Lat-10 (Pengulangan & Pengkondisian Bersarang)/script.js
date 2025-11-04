// var s = "";

// for (var i = 0; i < 10; i++) {
//   for (var x = 0; x < 5; x++) {
//     s += "*";
//   }
//   s += "\n";
// }

// console.log(s);

// var s = "";

// for (var i = 1; i <= 7; i++) {
//   for (var f = 1; f <= 10; f++) {
//     s += "*";
//   }

//   s += "\n";
// }

// console.log(s);

// var s = "";

// for (var i = 10; i >= 1; i--) {
//   for (var p = 0; p < i; p++) {
//     s += "*";
//   }

//   s += "\n";
// }

// console.log(s);

// var s = "";

// for (var i = 1; i <= 10; i++) {
//   for (var a = 1; a <= i; a++) {
//     s += "*";
//   }

//   s += "\n";
// }

// console.log(s);

// var s = "";

// for (var i = 1; i <= 10; i++) {
//   for (var h = 1; h <= i; h++) {
//     s += "*";
//   }

//   s += "\n";
// }

// var l = "";

// for (var i = 10; i >= 1; i--) {
//   for (var h = 1; h < i; h++) {
//     l += "*";
//   }

//   l += "\n";
// }

// console.log(s + l);

// var s = "";

// for (var i = 1; i <= 5; i++) {
//   for (var e = 1; e <= i; e++) {
//     s += " ";
//   }

//   for (var o = 5; o >= i; o--) {
//     s += "*";
//   }

//   s += "\n";
// }

// console.log(s);

var a = "";
var z = "";

for (var i = 1; i <= 5; i++) {
  for (var b = 5; b >= i; b--) {
    a += " ";
  }

  for (var c = 1; c <= i; c++) {
    a += "*";
  }

  for (var d = 1; d < i; d++) {
    a += "*";
  }

  a += "\n";
}

for (var l = 1; l <= 4; l++) {
  for (var e = 0; e <= l; e++) {
    z += " ";
  }

  for (var f = 5; f > l; f--) {
    z += "*";
  }

  for (var g = 4; g > l; g--) {
    z += "*";
  }

  z += "\n";
}

console.log(a + z);
