// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const eachShare = (bill - leftover) / friends;
const friendsCheck = friends % 2 === 0;
const canPay = wallet >= eachShare && bill > 0 && friendsCheck === true;

// ბეჭდავს NaN-ს, რადგან სიტყვა "ten" რიცხვად ვერ გადაიქცევა,js სიტყვებს რიცხვად არ თარგმნის ამიტომ ლოგიკურად ვერ ხვდება რა რიცხვს უდრის და აბრუნებს NaN
console.log(Number("ten"));
console.log({ bill, leftover, eachShare, friendsCheck, canPay });