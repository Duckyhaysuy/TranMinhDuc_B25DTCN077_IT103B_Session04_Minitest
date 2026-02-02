let inputNumber = Number(prompt("Nhập số từ 1 đến 50: "));

if (inputNumber <= 0 || inputNumber > 50) {
    console.log("Nhập sai số, vui lòng nhập lại!");
} else {
    if (inputNumber % 3 === 0 && inputNumber % 5 === 0) {
        console.log("FizzBuzz");
    } else if (inputNumber % 3 === 0) {
        console.log("Fizz");
    } else if (inputNumber % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(`Số ${inputNumber} không chia hết cho 3 hoặc 5`);
    }
}

let result = 0;

for (let k = 1; k <= 50; k++) {
    if (k % 3 === 0 && k % 5 !== 0) {
        result += k;
    }
}

console.log("Kết quả là:", result);
