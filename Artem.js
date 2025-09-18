//const dogName = 'Луна';
//let age = 3;
//const sex = 'девочка';
//let message = `Это ${dogName}, она ${sex}, ей ${age} года.`
//console.log(message);

//let number = 5;
//let result = number * 2;
//console.log(result);

/*let string = "обычные кавычки";
let str2 = 'тоже норм кавычки';
let str3 = `кавычки где можно применять ${str2}`;
console.log(str3);
*/
/*
let a = 42;
let b = "42";
let c = true;
let d = null;
let e;
let x = "5";
let y = 5;
console.log(x===y);


let a = 1;
let b = 2;
let c = a*b;
console.log(c);


let name = true;
console.log(typeof name);
name = Number(name) * 2;
console.log( name);
let name1 = "name" - '2';
console.log(typeof name1);


console.log(Boolean(" "));


console.log(8 % 3);
console.log(4 ** (1/2));
console.log(1 + "1" + 1);
console.log(1 + 1 + '1');

let name1 = 6 - "2";
console.log(name1);
let name = 6 + "2";
console.log(typeof name);


let x = 14 * 2 / 4;
console.log(x);

let a = 1;
let b = 2;
let c = 3 - (a = b + 1);
console.log( a );
console.log( c );

let n = 2;
n += 5; // теперь n = 7 (работает как n = n + 5)
n *= 2; // теперь n = 14 (работает как n = n * 2)

console.log( n ); // 14


let counter = 2;
console.log(++counter);        // работает как + 1, просто запись короче (учитывает сначала + а потом вывод)
console.log(--counter);        // работает как - 1, просто запись короче



let counter = 0;; // (*) меняем ++counter на counter++

console.log(counter++); // 0 вывод не учитывает ++ если вконце, т.е сначала вывод а потом +1

console.log(counter); //1

let a = (1 + 2, 3 + 4); // если скобки то будет учитывать второе - 7

console.log(a); // 7
a = 1 + 2, 3 + 4; // если без скобок то будет учитывать первый результат - 3
console.log(a);


let a = 1, b = 1;
let c = ++a; // 2
let d = b++; // не учитывает +1
console.log(d); // 1

console.log('' - 1 + 0); // -1
console.log(true + false); // 1
console.log(Boolean(true + false));
console.log("4px" - 2); // nan
console.log("  -9  " + 5); //-9 5
console.log("  -9  " - 5); //-14
console.log(null + 1); // null = 0
console.log(undefined + 1); // nan
console.log(" \t \n" - 2);

console.log('5' == 5 ); // значение = значение = true
console.log('5' === 5 ); // тип = тип = false
console.log( 'Я' > 'А' ); // true
console.log( 'Коты' > 'Кода' ); // true
console.log( 'Сонный' > 'Сон' ); // true

let b = "0";
console.log( Boolean(b) ); // строка в булин будет тру

console.log( 0 !== false ); // число не строгое равно false = true сравнение типов

console.log("33" > "23"); // учитывается 1 цифра тут будет true
console.log("13" > "23"); // учитывается 1 цифра тут будет false
// Число 0, пустая строка "", null, undefined и NaN становятся false. Остальные значения становятся true


???????
 let year = prompt('В каком году была опубликована спецификация ECMAScript-2015?');

if (year == 2015) {
  console.log( 'Да вы знаток!' );
} else {
  console/log( 'А вот и неправильно!' ); // любое значение, кроме 2015
}

let age = 18;
if(age > 18 ) {
  console.log("Доступ разрешён");
} else if (age < 18) {
  console.log("Доступ запрещён")
}
else { // или else if (age = 18) тоже будет
  console.log("О вижу теперь вы взрослый")
}

const year = 2025;
let message = null;
if (year == 2025){
  message = "Начинаю учиться";
} else if( year < 2025) {
  message = "Не учился";
} else {
  message = "Неизвестно";
}
console.log(message);


let age = 18;
let accessAllowed = age > 18;
console.log(accessAllowed);




let age = 26;
const message = age == 24
  ? "Успех"
  : age === 25
  ? "Успех х2"
    : "Не успех"
console.log(message); // тоже самое как if else только сложнее читается если много иначе



// ЗАДАЧИ
let name = "EcmaScript";
let message;
if (name == "EcmaScript") { // == условие , = присвоить значение
  message = 'Правильно';
} else {
  message = "Не правильно";
}
console.log(message);




let age = -11;
let message;
if (age > 0 ){
  message = "Ваше значение больше нуля";
} else if (age < 0){
  message = "Ваше значение меньше нуля";
} else {
  message = "Ваше значение равно нулю";
}
console.log(message);


let a = 2;
let b = 2;
let result = ( a + b <4 ) ? "Мало" : "Много";
console.log(result);


let login = "Ктото";
let message = login == "Сотрудник"
? "Привет"
: login = "Директор"
  ? "Здравстуйте"
    : "Нет логина"
console.log(message);



let login = "Директор";
let message;
if (login == "Сотрудник") {
  message = "Привет";
} else if (login == "Директор"){
  message = "Здравствуйте";
} else {
  message = "Ты кто?";
}
console.log(message);



let age = 25;
let withWhiteTicket = false;
let message;
if (age <= 24 || withWhiteTicket) {
  message = "Пока живи";
} else {
  message = "Пора";
}
console.log(message);


let hour = 11;
let isWeekend = false;
if (hour < 9 || hour > 18 || isWeekend) { // если все false то else, если одно true то закрыто
  console.log("Закрыто")
} else {
  console.log("Открыто")
}

/*
let firstName = "";
let lastName = "";
let nickName = ""; // выведится первое значение true, так как пустые "" это false

console.log( firstName || lastName || nickName || "Аноним");



true || console.log("никогда не сработает"); // сразу видит true поэтому остановился перед ним и тут будет пусто
false || console.log("сработает");




let jonhHasCar = false;
if (jonhHasCar == false) {
    jonhHasCar = 'Нет машины у Джона';
}
console.log(jonhHasCar);


let greeting = '';

if (greeting) {
  greeting = greeting + ", пользователь!"
} else{
  greeting = 0;
}

console.log( greeting )


console.log( !!"непустая строка" ); // true тоже самое что Boolean("непустая строка") преобразование
console.log( !!null ); // false


let age = 43;
if (age >= 14 && age < 90){
  console.log("Переменная в данном диапазоне")
}else {
  console.log("Переменная не в данном диапазоне")
}


let age = 13;
if (!(age >= 14 || age <= 90)){ // сначала выполняется действие в () потом на резльтат идет ! логическое нет
  console.log("No age");
}else {
  console.log("Сюда зайди");
}


const escape1 = false;
const escape = true;
const password = "Я главный";
let message;
const login = "Админ";

if (escape1) {
  message = "Отменено"
} else if (login == "Админ") {
  message = "Пароль?"

  if (escape) {
    message = "Отменено"
  } else if (password == "Я главный") {
    message = "Здравствуйте";
  } else if (password !== "Я главный"){
    message = "Неверный пароль"
  }
} else if (login !== "Админ") {
  message = "Я вас не знаю";
}

console.log(message);

const isAdmin = true;
const password = "1234";
let message;
if (isAdmin && password === "1234") {
  message = "Вход выполнен";
} else{
  message = "Вход запрещён"
}
console.log(message);

let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}



let i = 3;
while (i ) { // когда i будет равно 0, условие станет ложным, и цикл остановится кратко while (i != 0)
  console.log( i-- );
}







let i = 0;
do {
  console.log( i );
  i++;
} while (i < 3);

let a = 3;
do {
  console.log(a);
  a--;
} while (a == 0); // почему выводится 3? если условие тру будет выводится, тут фолс значит 1 раз будет цикл и все





for (let i = 0; i < 3; i++) { // Если объявить і в цикле, console.log за циклов не найдет переменную і
  console.log(i);

}


let i = 0;
for (i = 1; i < 3; i++) {
  console.log(i);
}
console.log(i); // выведет 3, так как цыкл закончился на 3


let i = 0;
for (; i < 3; i++){ // Можно пропустить объявление в цикле так как объявление мы уже делали снаружи
  console.log(i);
}



let i = 0;
for (; i < 3; ){
  console.log(i++); // Можно пропустить объявление и шаг, если уберем середину тело то будет бескон
}



let a = 0;
let b = 1;
let sum;
while (true) {
  sum = a + b;
  console.log(sum);
  a++;
  b++;
  if(sum > 9){
    break;
  }
}



let i = 0;
for (i = 0; i < 10; i++){
  if(i % 2 === 0) continue; // i % 2 === 0 нечетные числа
  console.log(i);
}

let a = 0;
for (a = 0; a < 10; a++){
  if(a % 2 ) continue; // i % 2 четные числа
  console.log(a);
}

let b = 0;
for (b = 0; b < 10; b++){
  if(b === 3 || b === 6 || b === 7) continue;
  console.log(b);
}


let count = 1;
console.log("Цикл начинается");
while (count <= 15) {
  console.log(count);
  if (count % 3 == 0) {
    console.log("Цикл прерывается")
    break;

  };

  count++;
}
console.log("Цикл закончен");



console.log("Цикл начинается");
for (let i = 1; i <= 10; i++) {
  if(i % 3 == 0){
    continue;
  }console.log(i);
}console.log("Цикл завершился");

""ЗАДАЧИ""
let i = 0;
while (i++ < 5) console.log( i ); //выводить первое значение 1 потому что сначала 0 < 5 а потом только ++ и вывод 1
// поэтому последнее значение 5, так как 4 < 5  и потом ++ и получается 5 в выводе



Вывести четные числа с 0 до 10

for (let i = 0; i < 11; i++){
  if (i % 2 ){
    continue;
  }console.log(i);
}



// Переписать код с for на while

for (let i = 0; i < 3; i++) {
  console.log( `number ${i}!` );
}



let i = 0;
while (i < 3) {
  console.log(`number ${i}!`);
  i++;
}





\

let escape = false;
let i = 100;
while ( true ){
  if(escape){
    console.log("Отмена")
    break;
  } else if ( i <= 100 ){
    console.log("Введите число больше 100")
    break;
  } else {
    console.log(`Ваше число ${i}!`);
    break;
  }

  }

/*


let n = 10;

for (let i = 2; i <= n; i++) {
  let isPrime = true; //

  for (let j = 2; j < i; j++) { // j увеличивается тогда когда у нас после деление остается остаток
    if (i % j === 0) { // 6 : 2 = 3 (true), 7 : 2 = 3.5 (false)
      isPrime = false; //
      break; //
    }
  }

  if (isPrime) {
    console.log(i); //
  }
}

  /*

 let a = 3+2;
 switch(a) {
   case 3:
     console.log("Мало");
     break;
   case 4:
     console.log("Нормик");
     break;
   case 5:
     console.log("Много");
     break;
   default:
     console.log("тут такого нема");
 }


let arg = "3"; // строгое равенство
switch (arg) {
  case '0': // можно обьеденить в одно условие и если 0 или 1 будет падать сюда
  case '1':
    console.log( 'Один или ноль' );
    break;

  case '2':
    console.log( 'Два' );
    break;

  case 3:
    console.log( 'Никогда не выполнится!' );
    break;
  default:
    console.log( 'Неизвестное значение' );
}


let browser = "Linux";
if (browser == "Edge"){
  console.log("You've got the Edge!");
} else if(browser == "Chrome" || browser == "Firefox" || browser == "Safari" || browser == "Opera") {
  console.log("Okay we support these browsers too");
} else {
  console.log("We hope that this page looks ok");
}



const number = 0;
switch (number) {
  case 0:
    console.log("Вы ввели 0")
    break;
  case 1:
    console.log("Вы ввели 1")
    break;
  case 2:
  case 3:
    console.log("Вы ввели число 2 или 3");
    break;
}


function showMessage() {
  console.log("Hello Everybody");
  let message = "What is your name?";
}
showMessage();
console.log(message); // обьявлено только в функции работать вне не будет


let userName = "Artem";
function showMessage (){
  let message = `Привет  + ${userName};` // можно обьявить вне функции так как и вне цикла
  console.log(message);
}
showMessage();


let userName = "Sasha";
function showMessage (){
  userName = "Ivan";
  let message = `Hello ${userName} !`;
  console.log(message);
}

console.log(userName); // выводится Саша так как функция идет после
showMessage(); //В функции стало Иван
console.log(userName); // после showmessage теперь Иван


let userName = "Саша";
function showMessage (){
  let userName = "Иван";//можно обьявить внутри функции и она не как не стыкается с этой же переменной за ее пределами
  let message = `Hello ${userName} !`;
  console.log(message);
}
showMessage(); // выведится Привет Иван
console.log(userName); // выведится Саша


// Переменные, объявленные снаружи всех функций, такие как внешняя переменная userName
в вышеприведённом коде – называются глобальными.





function showMessage(from, text) {

  from = '*' + from + '*'; // немного украсим "from"

  console.log( from + ': ' + text );
}

let from = "Аня";

showMessage(from, "Привет"); // *Аня*: Привет

// значение "from" осталось прежним, функция изменила значение локальной переменной
console.log( from ); // Аня

/*

function logMessage(message, count) { // при объявлении в () параметры
  for (let i = 0; i < count; i++) {
    console.log(message);
  }
}
logMessage("Привет", 3); // при вызове в () аргументы (3 раза привет, ниже 2 раза пока)
logMessage("Пока", 2);
видео 8:00



function showMessage(from, text = "текст не добавлен") {
  console.log( from + ": " + text );
}

showMessage("Аня"); // Аня: текст не добавлен


function showMessage(text) {
  // ...
  if (text === undefined) { // если параметр отсутствует
    text = 'пустое сообщение'; // раньше нельзя было в параметры задавать значение, это тоже самое что в 656
  }
  console.log(text);
}
showMessage(); // пустое сообщение


function all (i, j){
  return i - j;
}
let result = all (4, 2);
console.log(result);

 *function casecsgo(skin)
{
  if (skin == "rare") {
    return true;
  } else {
  } return false;
}
let skin = "rare";
  if (casecsgo(skin)) {
    console.log("Мб окуп")
} else {
    console.log("Не окуп")
}




function checkNumber(num){
  if (num % 5 == 0 && num % 3 === 0){
    return "FizzBuzz";
  } else if (num % 5 === 0){
    return "Buzz";
  }
    else if(num % 3 === 0){
      return "Fizz";
  }
    else {
      return "Not divisible";
  }
}

console.log(checkNumber(16));


function doNothing() {
  return; тут есть
}
alert( doNothing() === undefined ); // true (и то и то undefined)

function doNothing() {  пусто
console.log(doNothing() === undefined) тут нет ретурн




function checkCaseDrop(rarity, price){
  if(price > 100 && rarity == "legendary" || rarity == "epic"){
    return "Окупился";
  }else if (rarity == "rare" && price > 50){
    return "Может окуп";
  }else {
    return "Не окупился";
    }

}
let rarity;
let price;
console.log(checkCaseDrop("rare", 51));
console.log(checkCaseDrop("legendary", 101));
console.log(checkCaseDrop("common", 10))





function openCase(chance) {
  let rarity;
  let price;
  if (chance >= 50) {
    rarity = "rare" ;
    price = 5;


  } else if (chance >= 30 && chance < 50) {
    rarity = "mific" ;
    price = 50;

  } else if (chance >= 15 && chance < 30) {
    rarity = "epic" ;
    price = 150;

  } else if (chance <= 15) {
    rarity = "RED" ;
    price = 500;

  }
  if (price > 100){
    return `Окупился \n${rarity}`;
  } else if (price > 50 && price < 100){
    return `Может окуп \n${rarity}`;
  } else {
    return `Не окупился \n${rarity}`;
  }
}

console.log(openCase(50));



function showPrimes (n){
  nextPrime: for(let i = 2; i < n; i++){
    for(let j = 2; j < i; j++){
      if(i % j === 0){
        continue nextPrime;
      }
    }
    console.log(i);
  }

}
showPrimes(10);




function showPrimes(n) {

  for (let i = 2; i < n; i++) {
    if (!isPrime(i)) continue; // если функция не простое число (т.е не true то скип цифру)

    console.log(i);  // простое
  }
}

function isPrime(n) {
  for (let i = 2; i < n; i++) {
    if ( n % i == 0) return false; // если 4 делиться на 2 без остатка, то функция возвращает фолс и сверху скип цифруу
  }
  return true;
}

showPrimes(10);

/*
function showDivisibleNumbers(n, divisor){
  for (let i = 0; i <= n; i++) {
    if(!isDivisible(i, divisor))continue;
    console.log(i);
  }
}
function isDivisible(n, divisor){
    if(n % divisor == 0)return true;

}
showDivisibleNumbers(20,5);

 ЗАДАЧА

function checkAge(age) {
  if (age > 18) {
    return true;
  } else { // else можно убрать и тоже будет работать
    // ...
    return confirm('Родители разрешили?');
  }
}



function min(a,b){
  let result;
  if (a < b) {
    result = a;
    console.log(result);
    return a;

  } else{
    result = b;
    console.log(result);
    return b; // все что выполняется после return уже не читается

  }
console.log(result);
}
min(5,3);


function pow(x,n){
  let result = x ** n;
  console.log(result)

}
pow(2, 2);


function filterEvenNumbers(n) {
  for (let i = 1; i <= n; i++) {
    if (isEven(i)) console.log(i);
  }
}

function isEven(num) {
  return num % 2 === 0;
}

filterEvenNumbers(10);


function showOddNumbers(n){
  for (let i = 1; i <= n; i++){
   if(i % 2 == 0)continue;
     console.log(i);

  }
}
showOddNumbers(10);



let tilt = ["Злость", "Апатия", "Ярость"];
tilt[2] = "Слезы";
tilt[3] = "Пот";
console.log(tilt);
console.log(tilt.length);



const user = {
  name: "Jonh",
  age: 30,
};
user.isAdmin = true;
user["likes ass"] = true;
user.name = "Artem"; // можно менять содержимое обьекта если даже обьявлено через const
console.log(user.name);
console.log(user["likes ass"]);
delete user["likes birds"];


let fruit = "apple";
let bag = {
  [fruit]: 5,
};
console.log(bag.apple);



let fruit = 'apple';
let bag = {
  [fruit + 'Computers']: 5 // bag.appleComputers = 5
};
console.log(bag.appleComputers);


let obj = {
  for: 1,
  let: 2,
  return: 3,
  0: "Тест"
};

console.log( obj.for + obj.let + obj.return );  // 6
console.log(obj[0]);


const user = {
  login: "hatehate",
  password: "qwerty",
  "register date": "10.10.2010",
  "last-auth": "11.10.2010",

};
console.log(user.login);
console.log(user["register date"]); // из=за того что 2 слова или дефис берем в [""]



const user = {};
user.name = "Anton";
user["nameIs"] = "Sasha";
console.log(user.name); // Sasha
console.log(user["nameIs"]); // Anton
user.name = "Artem";
console.log(user.name); // Artem
delete user["nameIs"];
console.log(user["nameIs"]); // undefined


const name = "Ivan";
const age = 20;
const user = {
    name,
    age, // Тоже самое что age: age,
}
console.log(user);


const obj = {
  123: "Example"
}
console.log(obj["123"]); // обращаемся как к строке и js все равно 123 видет как строку



const obj = {
  [`bla-bla-bla ${4*4}`]: true // если сложное значение то обязательно в [] и там будет вычесление если оно есть
}
console.log(obj);


const user = {
  name: "Alex",
  age: 23,
}
console.log("isMan" in user); // проверка есть ли в обькте свойство (всегда boolean)



const user = {
  name: "Alex",
  age: 35,
  isDeveloper: true,
};
for (const key in user) {
  console.log(key); // цикл перебирает все свойства обьекта
  console.log(user[key]); // цикло перебирает все значения в свойствах
}


const nums = {
  name: "Artem",
  2: "Second",
  1: "First",
  3: "Third",
  age: "24"
}
for(const num in nums) {
  console.log(nums[num]); // js будет выводить числа если есть по очереди даже если "2", потом будут идти уже строки подряд
}
console.log(nums);


const arr = [
  "Привет", // 0
  100, // 1
  true, // 2
  {name: "Александр"},
  [true, true, false],
  [2, 3, 4],
]
console.log("Массив:", arr);
console.log("Тип:", typeof arr);
console.log(arr[0]);
console.log(arr[3]);
console.log(arr[3]['name']);
console.log(arr[4]);
console.log(arr[4][0]); // true сначала по массиву целом потом по массиву внутри
console.log(arr[5][0]); // 2


const arr = [
  "Привет",
  100,
  true,
]
console.log("Массив до: ", arr);
arr[0] = "Пока";
arr[1] = 200;
arr[2] = false;
arr[3] = "Алексанлдр"; // добавит элемент в массив
arr[100] = "Вау"; // 96 empty items
console.log("Массив после: ", arr);
console.log(arr.length); // 101 длинна
console.log(arr[arr.length - 1]); //обратились к ласт значению в массиве, длинна 101 - 1 будет индекс 100 ( так как отсчет с 0)\
console.log(arr.at(-1)); // тоже самое что выше но проще


const letters = ["А", "Б", "В"]
console.log("Массив до: ", letters);
letters.push("Г", "Д"); // добавляет в массив
console.log("Массив после: ", letters);
letters.unshift("Э", "Е"); // добавяться в начало, индексы сдвигаются на 2 "А" было 0 теперь 2
console.log("Массив после x2: ", letters);


const letters = ["А", "Б", "В"]
letters.pop(); // удаляет ласт букву console.log(letters.pop()) показывает какую букву удаляет
console.log(letters);
/*
letters.shift(); // удаляет первую букву console.log(letters.shift()) показывает какую букву удаляет
console.log(letters);


const arr = [
  "Привет",
  100,
  true,
  {name: "Александр"},
  [true, true, false],
  [2, 3, 4],
]
console.log(arr.toString()) // преобразует в строку
console.log(arr.join(', '))
console.log(arr.join(''))
console.log(arr.join('\n'))


const message = 'Один, два, три, четыре, пять';
console.log(message);
console.log(
  message.split(', ') // преобразует в массив
)
console.log(
  message.split(', ').join(', ') // назад в строку
)


const arr1 = ['A', 'B', 'C'];
const arr2 = arr1;

arr2[0] = '_';
console.log(arr1);
console.log(arr2);


const arr1 = ['A', 'B', 'C'];
const arr2 = [...arr1]; // копировать массив и уже с копией работать ниже, чтобы arr1 не менялся
arr2[0] = "_";
console.log(arr1);
console.log(arr2);



const arr1 = ['A', 'B', 'C'];
const arr2 = arr1.slice(0, 2); // в скобках можно выборочно брать индексы если с 0 до 2 то будет 0 и 1 (не включая 2)

console.log(arr1);
console.log(arr2);




const arr1 = ['A', 'B', 'C'];
const arr2 = arr1.slice(-1); // если минус (которого не сущ) то будет последний индекс

console.log(arr1);
console.log(arr2);


const arr1 = ['A', 'B'];
const arr2 = ['C', 'D'];
const totalArr = [...arr1, ...arr2]; // Объеденение массивов
console.log(totalArr);


const arr1 = ['A', 'B'];
const arr2 = ['C', 'D'];
const arr3 = ['E', 'F'];
const totalArr = arr1.concat(arr2, arr3); // Объеденение массивов более удобный
console.log(totalArr);



const arr1 = ['A', 'B', 'C'];
const arr2 = ['A', 'B', 'C'];
console.log(arr1 == arr2); // не правильно так сравнивать всегда будет false



const arr1 = ['A', 'B', 'C'];
const arr2 = ['A', 'B', 'C']; // для сравнения нужно перебрать все индексы и по ним сравнить
function arrArray (array1, array2){
  if(array1.length !== array2.length){
    return false;
  }
  for (let i = 0; i < array1.length; i++) {
    const value1 = array1[i];
    const value2 = array2[i];
    if (value1 !== value2) {
      return false
    }
  }
  return true;
}
console.log(arrArray(arr1, arr2));




const arr1 = [1,2,3,4,5];
console.log(arr1[0],arr1[1],arr1[2],arr1[3],arr1[4]);
const sum = arr1[0] + arr1[1] + arr1[2] + arr1[3] + arr1[4];
console.log(sum);



const arr1 = [1,2,3,4,5];
function arrayArr (arr)  {
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] % 2 == 0){
      console.log(arr1[i]);
    }
  }
}
arrayArr(arr1);


const arr1 = [1,2,3,4,5];
function arrayArr(arr) {
  let max = Math.max(...arr1);
  console.log(max);
  let min = Math.min(...arr1);
  console.log(min);
  }
arrayArr(arr1);
indexOf(numbers[i]) !== i // ЗНАЧИТ ЧТО ЧИСЛО УЖЕ ВСТРЕЧАЛОСЬ РАНЬШЕ (только первое повторяющее число) если несколько повторок то не подходит

const numbers = [3, 7, 2, 9, 4, 7, 2, 5, 7, 2];
function numbersArr(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers.indexOf(numbers[i]) !== i) {
      console.log(numbers[i]);
      return true;
    }
  }
  return false;
}

console.log(numbersArr(numbers));


const arr = [1, 2, 3, 4, 5];
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if( arr[i] >= 3 ){
      sum = sum + arr[i]; // принимает значение предыдущего + в цикле

    }

  }
  return sum;
}
console.log(sumArray(arr));



const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function sumArray(arr) {
  let sum = 0;

  function sumArrayresult() {
    for (let i = 0; i < arr.length; i++) {
      if ((arr[i] % 3 == 0 || arr[i] % 5 == 0) && arr[i] % 2 !== 0) {
        sum += arr[i];
      }
    }
  }
  sumArrayresult();
  return sum;
}
console.log(sumArray(arr));





const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function sumArray(arr) {
  let sum = 0;

  function sumArrayresult(num) {
    if ((num % 3 == 0 || num % 5 == 0) && num % 2 !== 0){
     return true;
    }
}
  for (let i = 0; i < arr.length; i++) {
    if (sumArrayresult(arr[i])) {
      sum += arr[i];
    }
  }
  return sum;
}
console.log(sumArray(arr));

todo Метод SPLICE

let arr = ["Я", "изучаю", "JavaScript"];
arr.splice(1, 1); // начиная с индекса 1, удалить 1 элемент arr.splice(start[, deleteCount, elem1, ..., elemN])
console.log( arr );

let arr = ["Я", "изучаю", "JavaScript", "прямо", "сейчас"];
arr.splice(0, 3, "Давай", "танцевать"); // начиная с 0 индекса удалить 3 индекса (0, 1, 2)
console.log(arr);


let  arr = ["Я", "очень", "хочу", "работать"];
let removed = arr.splice(1, 1,) // можно дать значение переменной чтобы потом увидеть что удаляется
console.log(removed);
console.log(arr);
arr.splice(4, 0, "в", "айти");
console.log(arr);


let arr = [1, 2, 5];
arr.splice(-1, 0, 3, 4); // индекс -1 можно использовать (он ставит числа перед предпоследним элементом массива)
console.log(arr);


//todo Метод SLICE
//arr.slice([start], [end]) // Метод arr.slice намного проще, чем похожий на него arr.splice.

let arr = ["t", "e", "s", "t"];

console.log( arr.slice(1, 3) ); // то есть с 1 до 3 не включая 3 (end не включая 3 Элемент)
console.log( arr.slice(-2) ); // то есть start включая идет с предпредпослднего то есть с S
console.log(arr.slice()) // без элементов просто скопирует массив




//todo Метод CONCAT
//arr.concat(arg1, arg2...) Метод arr.concat создаёт новый массив, в который копирует данные из других массивов и дополнительные значения.
// Он принимает любое количество аргументов, которые могут быть как массивами, так и простыми значениями.

let arr = [1, 2];
console.log(arr.concat(3,4));
console.log(arr.concat([3,4,5], [6,7,8])); // как и значения так и массивы




//todo Если элементом является OBJECT

let arr = [1,3];
let arrLike = {
  0: "Ну тут как есть",
}
console.log(arr.concat(arrLike)); // добавляет все полностью с обьекта




//todo ЕСЛИ В ОБЬЕКТЕ ЕСТЬ Symbol.isConcatSpreadable то он выводить просто свойства элемента

let arr = [1,2];
let arrLike = {
  0: "Как есть",
  1: "что-то еще",
  [Symbol.isConcatSpreadable]: true,
  length: 2, // без length работать не будет (Он видит isConcatSpreadable = true, но без длины развернуть нечего.)
}
console.log(arr.concat(arrLike));



//todo Метод Перебора forEach
// Нельзя выйти из цикла forEach с break или continue! Если нужно прерывать — используй обычный for или for...of.
//Метод arr.forEach Метод массива, который выполняет функцию для каждого элемента массива.

// arr.forEach(function(item, index, array) {}); ... делать что-то с item

const numbers = [10, 20, 30];
numbers.forEach(function(num, i) { // (item - элемент, index - индекс, array - сам массив)
  console.log(`Элемент ${i}: ${num}`);
});

 */


/*
const nums = [3, -1, 7, 0, 5, -2];
let sum = 0;
nums.forEach(function (num) {
  if( num > 0){
    sum = sum + num;
  }
});
console.log(sum);


const nums = [3, -1, 7, 0, 5, -2];
let sum = 0;
nums.forEach(function (num, index) {
  if( index > 0){ // будет проверяться условие индекса то есть элементы -1 + 7 + 0 + 5 - 2 = 9
    sum = sum + num;
  }
});
console.log(sum);



// todo Методы поиска в массиве (indexOf/lastIndexOf и includes)

let arr = [1, 2, false];
console.log(arr.indexOf(1));
console.log(arr.indexOf(false)); // выводиться индекс под которым это значение
console.log(arr.includes(2)); // выводиться true если поиск успешен
//Пожалуйста, обратите внимание, что методы используют строгое сравнение ===. Таким образом, если мы ищем false, он находит именно false, а не ноль.

// Если мы хотим проверить наличие элемента в массиве и нет необходимости знать его индекс, предпочтительно использовать arr.includes.



// Метод arr.lastIndexOf похож на indexOf, но ищет справа налево.
let fruits = ["Яблоко", "Апельсин", "Яблоко"];
console.log(fruits.indexOf("Яблоко")); // первое зачение 0
console.log(fruits.lastIndexOf("Яблоко")); //с конца значение 2


// Метод includes правильно обрабатывает NaN
const arr = [NaN];
console.log(arr.includes(NaN)); // true так как успешно нашло в массиве
console.log(arr.indexOf(NaN)); // -1, а должен быть 0




// todo Найти объект с определённым условием. Метод FIND

//let result = arr.find(function(item,index,array)){ // синтаксис (элемент, индекс, массив)
//});



let users = [
  {id: 1, name: "Вася"},
  {id: 2, name: "Петя"},
  {id: 3, name: "Маша"},
];
let user = users.find(function(user, i){
  if (i == 2){
    console.log(user.id);
    console.log(user.name);
    return true; // чтобы остановиться здесь
  }
});



let users = [
  {id: 1, name: "Вася"},
  {id: 2, name: "Петя"},
  {id: 3, name: "Маша"},
  {id: 4, name: "Вася"},
];
let user = users.findIndex(function(user, i){ // если findIndex то 1, если findLastIndex то 4
  if (user.name == "Вася"){
    console.log(user.id);
    return true; // чтобы остановиться здесь
  }
});



// todo Метод filter
let users = [ // выводит все подходящие под условие
  {id: 1, name: "Вася"},
  {id: 2, name: "Петя"},
  {id: 3, name: "Маша"}
];
let someUsers = users.filter(function (user) {
  if (user.id < 3){
    return true
  }
});
console.log(someUsers); // выводит все обьекты подпадающие под условие
console.log(someUsers.length);



// todo Преобразование массива
// todo Метод arr.map, вызывает функцию для каждого элемента массива и возвращает массив результатов выполнения этой функции.

let lengths = ["Артем", "Ярик", "Ваня"];
lengths.map(function(item) {
  console.log(item.length); // пишет сколько букв в словах
})

const numbers = [1, 2, 3, 4, 5, 6];
const result = numbers
  .filter(function(num){ // нужно отобрать числа для того чтобы сделать новый массив
    if (num % 2 == 0){
      return true;
    }
  })
  .map(function (num) { // создание нового массива ( никак не влияет на старый )
    num = num ** 2;
    return `Четное число: ${num}`;
  });

console.log(result);



const numbers = [5, 10, 15, 20, 25, 30];
const filtered = numbers.filter(function(num){
    if (num > 15){
      return true;
    }
});
const result = filtered.map(function(num){
      let res1 = num * 2;
      return `Число ${num} умноженное на 2 = ${res1}`;
    });

console.log(result);





//todo Метод SORT (СОРТИРУЕТ)

const numbers = [3, 15, 4, 8, 100, 9];
numbers.sort(function (a, b) {
  return a - b; // если результат < 0 то а раньше (без фунции будет сортировать как строки)
})
console.log(numbers);


const names = ["Маша", "Аня", "Вася"];
names.sort();
console.log(names);



//todo Метод REVERSE (МЕНЯЕТ ПОРЯДОК)

const arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log(arr);




//todo Метод SPLIT (Преобразует строку в массив)
//str.split(separator, limit) // separator – символ или строка, по которой разбиваем.limit (необязательно) – ограничивает количество элементов в массиве.
let str = "Маша, Петя, Ваня"; // str.split(separator, limit)
let arr = str.split(", ", 2)
console.log(arr);



let word = "Привет";
let letters = word.split("");
console.log(letters);


//todo Метод JOIN (ПРЕОБРАЗУЕТ МАССИВ В СТРОКУ)
//array.join(separator); // separator – строка, которая вставляется между элементами (по умолчанию это запятая ,).

let arr = ["яблоко", "банан", "груша"];
let str = arr.join(", ");
console.log(str);




let numbers = "1,2,3,4,5";
let arr = numbers.split(",");
let result = arr.map(function(i){
  return i * 2;
});
let numbersResault = result.join("; ");
console.log(numbersResault);



let numbers = "5,12,7,20,3,8";
function processNumbers(str){
  let arrnumbers = str.split(",");
  let filtered = arrnumbers.filter(function(number){
    if( number > 7){
      return true;
    }

  });
  let filteredmap = filtered.map(function(number){
    let res1 = number * 3;
    return res1;
  });
  let resultStr = filteredmap.join(" | ");
  return resultStr;
}
console.log(processNumbers(numbers));



let numbers = "5,12,7,20,3,8";
function processNumbers(str){
  return str
    .split(",")
    .filter(function(number){
      if( number > 7){
        return true;
      }
    })
    .map(function(number){
      return number * 3;
    })
    .join(" | ")
}
console.log(processNumbers(numbers));





 */




//todo Метод REDUCE/REDUCERIGHT
//используются для вычисления единого значения на основе всего массива.
// let value = arr.reduce(function(accumulator, item, index, array) {},  [initial]);
//accumulator – результат предыдущего вызова этой функции, равен initial при первом вызове (если передан initial),
//item – очередной элемент массива,
//index – его позиция,
//array – сам массив.

//todo Метод Array.isArray
/*
const numbers = [1, 2, 3,];
console.log(Array.isArray(numbers));
*/

//todo Метод FOR OF
/*
let numbers = [10, 20, 30, 40];
for (let num of numbers) {
  console.log(num);
}

let map = new Map([
  ['a', 1],
  ['b', 2],
]);

for (let [key, value] of map) {
  console.log(key, value);
}
/*
//todo ЗАДАЧИ ГПТ 1.
const arr1 = [];
arr1.push(1,2,3);
console.log(arr1);



//2

const fruits = ["яблоко", "банан", "груша"];
fruits.pop(-1);
console.log(fruits); // console.log(fruits.pop(-1)) показывает какой элемент удален



//3

const numbers = [1, 2, 3];
numbers.unshift(100);
console.log(numbers);


//4
const animals = ["кот", "пёс", "рыбка"];
animals.splice(0, 1, "попугай", "хомяк");
console.log(animals);



//5

const numbers = [1, 2, 3];
numbers.push(4)
numbers.pop(3);
numbers.unshift(0)
console.log(numbers);



//6

const quest = ["task1", "task2", "task3"];
function addAndRemove(arr){
  quest.push("task4")
  quest.shift()
  return quest;
}
console.log(addAndRemove(quest));

 */

//todo push – «засунуть в КОНЕЦ»
// pop – «вынуть с КОНЦА»
// unshift – «засунуть в НАЧАЛО»
// shift – «вынуть с НАЧАЛА»

//todo PART A
//1.
/*
let userName = "Artem";
const BIRTH_YEAR = "2001";
 */
//2.
/*
console.log(typeof null); возвращает обьект - это баг (почему я не знаю)
*/
//3.
/*
5 === 5 true (так как строгое равно number === number) сверяются типы данных
 */
//4.
/*
10 - 2 &&  3 + 5 // 8 = 8
 */
//5.
/*
let result = !!"0" || 0 && 'hi'; // true так как "0" это тру 0 это фолс, потом будет тру и тру
 */
//6.
/*
42 - number
"42" - string
true - boolean
undefined - undefined
null - null
 */
//7.
/*
let x // имеет значение undefined, ну и тип данных undefined
 */
//8. Тип данных используется для обьявления переменных, const в отличии от let нельзя изменять значение
//9.
/*
[] == false - это будет true потому что пустой массив ничего не имеет, [] === false - будет false (Тут я не понял и запутался о чем вопрос)
 */
//10. console.log(3>2>1) выведет false так как 3 > 2 будет true = 1, а при сравнении 1 > 1 будет false так как не является верным //https://stackoverflow.com/questions/49810718/why-is-console-log321-outputs-false
//todo PART B
//1.
/*

let age = 17;
let status
if (age >= 18){
  status = 'adult';
} else {
  status = 'minor';
}
console.log(status);

 */
//2.
/*
let age = 17;
let status = (age >= 18) ? "adult" : "minor"
console.log(status);

 */
//3.
/*
const role = "artem";
switch (role) {
  case "manager":
    console.log("full");
    break;
  case "admin":
    console.log("extended");
    break;
    case "user":
      console.log("limited");
      break;
  default :
    console.log("no access");
}

 */
//4.
/*
const a = 0;
const b = "0";
if (a == b && a !== b) {
  console.log("0 равно 0")
}

 */

//todo PART C
//1.
/*
let sum = 0;
for (let i = 0; i <= 100; i++) {
  sum = sum + i;
}
console.log(sum);

 */
//2.
/*
const nums = [ 3, -1, 7, 0, 5, -2];
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  if (nums[i] > 0 )
  sum = sum + nums[i];
}
console.log(sum); // не знаю как сделать через while ??????????????????

const nums = [ 3, -1, 7, 0, 5, -2];
let sum = 0;
let i = 0;
while (i < nums.length) {
  if(nums[i] > 0){
    sum = sum + nums[i];

  }
  i++;

}
console.log(sum);


//3.
/*
const arr = [2,4,7,8,9,10];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 == 1){
    console.log(arr[i]);
    break
  }
}


 */

/*
const arr = [2,4,7,8,9,10];
for (let result of arr) {
  if(result % 2 == 1){
    console.log(result);
    break;
  }
}

//4.
/*
let hashes = "";
for (let i = 0; i < 5; i++) {
  if( i < 5 ){
    hashes = hashes + "#";
  }
}
console.log(hashes);

 */
//todo PART D
//1.
/*
function square(n, s) {
  return n ** s;
}
console.log(square(5, 3));

// 2.



function greet(name = "guest") {
  return `Hello, ${ name }!`
}
console.log(greet());


function greet(name) {
  return `Hello, ${ name }!`
}
console.log(greet("guest"));

/*
function hotel(x = 6){
  return x;
}
console.log(hotel());



//3.

function applyDiscount(price, percent) {
  return price * (1 - percent / 100); // ЗАПОМНИТЬ используется для вычисления цены со скидкой
console.log(applyDiscount(50, 10));

 */
//4.
/*
function maxOf(a, b) {
  if (a > b){
    return a;
  } else if (b > a) {
    return b;
  }
}
console.log(maxOf(1, 2));




//todo PART E
//1.



const fruits = ["apple"];
fruits.push("banana");
console.log(fruits);
console.log(fruits.includes("apple"));
console.log(fruits.length);


/*
//2.


const user = {
  name: "Alex",
  age: 20,
}
user.age = user.age + 1;
user.isActive = true;
console.log(user);

/*

//3.



let ids = [10, 20, 30];
ids.pop()
console.log(ids);

/*
//todo PART F
//1.


const nums = [1,2,3,4];
const newArray = nums.map(function(num) {
  return num ** 2;
});
console.log(newArray);


/*
//2.



const nums = [5, 8, 11, 3, 14];
const result = nums.filter(function (num) {
  return num % 2 == 0;
})
console.log(result);


/*
//3.



const nums = [1,2,3];
let sum = 0;
nums.forEach(function(num) {
  sum = sum + num;
})
console.log(sum);

/*


//5.
const prices = [100, 50, 80, 30];
const finalPrices = prices
  .map(function (price) {
    return price * 1.2;
  })
  .filter(function (price) {
  if (price > 60)
    return true;
});
console.log(finalPrices);

/*


//4.
const users = [
  {id: 1, name: "Ana", age: 17},
  {id: 2, name: "Ben", age: 21},
  {id: 3, name: "Cat", age: 19},
];
const userOld = users.find(function(user, i){
  if (user.age >= 18){
    return i;
  }
})
console.log(userOld);

 */

