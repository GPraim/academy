'use strict';

const title = prompt("Как называется ваш проект?");
const screens = prompt("Какие типы экранов нужно разработать?");
const screenPrice = +prompt("Сколько будет стоить данная работа?");
const rollback = 10;
const adaptive = confirm("Нужен ли адаптив на сайте?");
const service1 = prompt("Какой дополнительный тип услуги нужен?");
const service1Price = +prompt("Сколько будет стоить данная работа?");
const service2 = prompt("Какой дополнительный тип услуги нужен?");
const service2Price = +prompt("Сколько будет стоить данная работа?");
const fullPrice = screenPrice + service1Price + service2Price;
const servicePercentPrice = Math.floor(fullPrice - (fullPrice * rollback / 100));

console.log(title);
console.log(fullPrice);
console.log(adaptive);

console.log(screens.length);

console.log(`Стоимость верстки экранов: ${screenPrice} рублей`);

console.log(`Стоимость разработки сайта: ${fullPrice} рублей`);

console.log(screens.toLowerCase().split(", "));

console.log(`Остаток после отката: ${servicePercentPrice} рублей`);

switch (true) {
    case fullPrice > 30000:
        console.log("Даем скидку в 10%");
        break;
    case fullPrice > 15000 && fullPrice <= 30000:
        console.log("Даем скидку в 5%");
        break;
    case fullPrice > 0 && fullPrice <= 15000:
        console.log("Скидка не предусмотрена");
        break;
    default:
        console.log("Что-то пошло не так");
}