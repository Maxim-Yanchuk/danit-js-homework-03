'use strick'
// Практичні завдання.
// 1. Попросіть користувача ввести свій вік 
//    за допомогою prompt.
// Якщо вік менше 12 років, виведіть у вікні 
//    alert повідомлення про те,
// що він є дитиною, якщо вік менше 18 років, 
//    виведіть повідомлення про те,
// що він є підлітком, інакше виведіть повідомлення
//    про те, що він є дорослим.


// const ageInput = prompt('Введіть свій вік')


// if (ageInput === null) {
//   console.error('Ви скасували введення')

// } else if (ageInput.trim() === '') {
//   console.error('Помилка: ви нічого не ввели')

// } else {
//   const ageNumber = Number(ageInput.trim())
//   console.log(ageNumber)

//   if (Number.isNaN(ageNumber) || ageNumber <= 0){
//     console.error(`Введіть коректний вік ${ageNumber}`);

//   } else{
//     const yearsTo18 = 18 - ageNumber
//     let yearsWord

//     if (yearsTo18 === 1) {
//       yearsWord = 'рік'

//     } else if (yearsTo18 >= 2 && yearsTo18 <= 4){
//       yearsWord = 'роки'
//     } else {
//       yearsWord = 'років'
//     }

//     if (ageNumber < 12){
//       alert(`Ви ще дитина, приходьте через ${yearsTo18} ${yearsWord}`)

//     } else if (ageNumber < 18){
//       alert(`Ви вже підліток, потерпіть ще ${yearsTo18} ${yearsWord}`)

//     } else {
//       alert('Ви вже дорослий, проходьте')
//     }

//   }
// }


// Завдання з підвищенною складністю.

// Перевірте чи ввів користувач саме число в поле prompt. 
// Якщо ні, то виведіть повідомлення, що введено не число.


// const userInput = prompt('Введіть число')
// let parsedNumber = null

// if (userInput === null) {
//   console.error('Ви скасували введення')

// } else if (userInput.trim() === '') {
//   console.error('Ви залишили пусте поле')

// } else {
//   parsedNumber = Number(userInput.trim())

//   if (Number.isNaN(parsedNumber)) {
//     console.error('Помилка: введено не число');

//   } else {
//     console.log(`Все ок, ви ввели число: ${parsedNumber}`)
//   }
// }


// 2. Напишіть програму, яка запитує у користувача місяць року 
//(українською мовою маленкими літерами) 

// та виводить повідомлення
// скільки днів у цьому місяці. Результат виводиться в консоль.
// Скільки днів в кожному місяці можна знайти тут в розділі Юліанський 
// і Григоріанський календарі

// (Використайте switch case)


const monthInput = prompt('Ведіть місяць року')

if ( monthInput === null) {
  console.error('Ви скасували введення')

} else if (monthInput.trim() === '' ) {
  console.error('Ви нічого не ввели')

}else {

  const monthName = monthInput.trim().toLowerCase()
  const numericValue = Number(monthName)

  if (!Number.isNaN(numericValue)){
    console.error('Не можна вводити цифри')

  }else {
    switch (monthName) {
      case 'січень' : {console.log(`${monthName} 31 день`)} break
      case 'лютий' : {console.log(`${monthName} 28 днів`)} break
      case 'березень' : {console.log(`${monthName} 31 день`)} break
      case 'квітень' : {console.log(`${monthName} 30 днів`)} break
      case 'травень' : {console.log(`${monthName} 31 день`)} break
      case 'червень' : {console.log(`${monthName} 30 днів`)} break
      case 'липень' : {console.log(`${monthName} 31 день`)} break
      case 'серпень' : {console.log(`${monthName} 31 день`)} break
      case 'вересень' : {console.log(`${monthName} 30 днів`)} break
      case 'жовтень' : {console.log(`${monthName} 31 день`)} break
      case 'листопад' : {console.log(`${monthName} 30 днів`)} break
      case 'грудень' : {console.log(`${monthName} 31 день`)} break
  }
}
}