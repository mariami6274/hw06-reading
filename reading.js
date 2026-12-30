// reading.js - a week of reading
// კითხვის ერთი კვირა: პირველ დღეს 11 გვერდი, შემდეგ ყოველ დღე ერთით მეტი.
// მე-4 დღე დასვენებაა.
// დღე 1, გვერდები 11, ჯამი 11
// დღე 2, გვერდები 12, ჯამი 23
// დღე 3, გვერდები 13, ჯამი 36

let sum = 0;         // წაკითხული გვერდების ჯამი
let bigDays = 0;     // დღეები, როცა 13-ზე მეტი გვერდი წავიკითხე
let readDays = 0;    // კითხვის დღეები 

for (let day = 1; day <= 7; day++) {
  if (day === 4) {
    continue;               // დასვენების დღე
  }

  const pages = 10 + day;
  sum += pages;
  readDays++;

  if (pages > 13) {
    bigDays++;
  }
}

// საშუალო ითვლება ციკლის შემდეგ, მხოლოდ კითხვის დღეებზე
const average = sum / readDays;

// 200-გვერდიანი წიგნი, დღეში 15 გვერდი
const bookPages = 200;
const pagesPerDay = 15;
let pagesRead = 0;
let bookDays = 0;

// ციკლი მთავრდება, რადგან pagesRead ყოველ ნაბიჯზე 15-ით იზრდება
while (pagesRead < bookPages) {
  pagesRead += pagesPerDay;
  bookDays++;
}

console.log("კვირაში წაკითხული გვერდები:", sum);
console.log("კითხვის დღეები:", readDays);
console.log("13-ზე მეტგვერდიანი დღეები:", bigDays);
console.log("საშუალო:", average);
console.log("წიგნის წასაკითხად საჭირო დღეები:", bookDays);


