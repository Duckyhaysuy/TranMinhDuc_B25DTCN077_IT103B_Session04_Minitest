let inputNumber = Number(prompt("Mời bạn nhập một số nguyên: "));

if (inputNumber % 2 === 0) {
    console.log(`Số ${inputNumber} là số chẵn`);
}else{
    console.log(`Số ${inputNumber} là số lẻ`);
}

if(inputNumber > 0) {
    console.log(`${inputNumber} là số dương.`);
}else if(inputNumber === 0) {
    console.log(`Số vừa nhập là số 0.`);
}else{
    console.log(`${inputNumber} là số âm.`);
}

if(inputNumber > 0) {
    console.log(`Các số từ 1 đến ${inputNumber}:`);
    for (let i = 1; i <= inputNumber; i++) {
        console.log(i);
    }
}else{
    console.log(`Giá trị ${inputNumber} không hợp lệ để tạo dãy số`);
}
