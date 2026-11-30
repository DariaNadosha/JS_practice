"use strict";

let number = 5;
const letBorderWith = 1;

number = 10;
console.log(number);

const obj = {
    a: 50,
};

obj.a = 10;

console.log(obj);

const a = 5000;
const b = 4000;

console.log("Ширина кузова автомобиля: " + a + ", длина: " + b);

// alert("Hello");
// const result = confirm("Are you here?");
// console.log(result);

// const answer = +prompt("Вам есть 18", "");
// console.log(answer + 5);

// const answers = [];

// answers[0] = prompt("Как ваше имя?", "");
// answers[1] = prompt("Как ваша фамилия?", "");
// answers[2] = prompt("Сколько вам лет?", "");

// console.log(typeof answers);

const category = "toys";

console.log(`https://someurl.com/${category}/5`);

const user = "Daria";

alert(`Привет, ${user}`);

let incr = 10,
    decr = 10;

// ++incr;
// --decr;

console.log(++incr);
console.log(--decr);

if (4 == 9) {
    console.log("Ok!");
} else {
    console.log("Error");
}

// if (num < 49) {
//     console.log("Error");
// } else if (num > 100) {
//     console.log("Error");
// } else {
//     console.log("Ok!");
// }

// (num === 50) ? console.log("Ok!") : console.log('Error');

const num = 51;

switch (num) {
    case 49:
        console.log("Неверно");
        break;
    case 100:
        console.log("Неверно");
        break;
    case 50:
        console.log("Верно");
        break;
    default:
        console.log("Не в этот раз");
        break;
}
