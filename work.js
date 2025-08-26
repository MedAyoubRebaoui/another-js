function reverse(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

function findMaxMin(arr) {
  let max = arr[0];
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return { max: max, min: min };
}
function factorial(n) {
  if (n < 0) {
    return "Not defined for negatives";
    let result = 1;}
  else {}
  for (let i = 1; i <= n; i++) {
    result = result * i;
    return result;
  }
}

