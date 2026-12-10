function binaryToDec(x) {
  x = x.toString();
  let dec = 0;
  let place = 0;
  let decimal = 0;
  for (let i = 0; i < x.length; i++) {
    place = x.length - i - 1;
    decimal = 2 ** place;
    dec += x[i] * decimal;
  }

  console.log(dec);
}

decToBinary(5);

function decToBinary(x) {
  let binary = "";
  while (x > 0) {
    binary += x % 2;
    x = Math.floor(x / 2);
  }

  console.log(binary);
}

decToBinary(6);

let x = [1, 2, 6, 9, 5];
let y = [1, 6, 3, 8];
let z = [];

/* x.forEach((el) => z.push(x)); */

z = [...x]; // spread operator
y.forEach((el) => {
  if (!z.includes(el)) {
    z.push(el);
  }
});

/* y.forEach((el) => {
  for (let i = 0; i < z.length; i++) {
    if (z[i] !== el) {
      z.push(el);
    }
  }
}); */

console.log(z);
z = new Set(x, y);
console.log(z);
