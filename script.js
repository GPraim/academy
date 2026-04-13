const title = "Web Shop";
const screens = "Простые, Сложные, Интерактивные";
let screenPrice = 200;
const rollback = 10;
let fullPrice = 500;
let adaptive = true;

console.log(title);
console.log(fullPrice);
console.log(adaptive);

console.log(screens.length);

console.log(`Стоимость верстки экранов: ${screenPrice} рублей`);

console.log(`Стоимость разработки сайта: ${fullPrice} рублей`);

console.log(screens.toLowerCase().split(", "));

console.log(`Остаток после отката: ${fullPrice * (rollback / 100)} рублей`);