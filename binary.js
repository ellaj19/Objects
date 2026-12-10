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

function decToBinary(x) {
  let place = 0;
  let decimal = 0;
  let binary = "";
  let i = 0;
  let num = x;
  while (x > 0) {
    i++;
    let dec = 0;
    place = x.length - i - 1;
    decimal = 2 ** place;
    dec += x[i] * decimal;
    if (x - dec >= 0) {
      binary += "1";
    } else {
      binary += "0";
    }
  }

  console.log(binary);
}

decToBinary(34);
