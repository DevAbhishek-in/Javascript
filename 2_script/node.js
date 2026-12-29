let targetNumber = 9;

let numberList = [];
for (let current = targetNumber; current > 0; current--) {
  numberList.push(current);
}

const multiply = (accumulator, currentValue) => {
  return accumulator * currentValue;
};

let factorialResult = numberList.reduce(multiply);
console.log(factorialResult);

