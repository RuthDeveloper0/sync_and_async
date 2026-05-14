
const fs = require('fs')


const startTime = Date.now();


const length1 = fs.readFileSync('f1.txt', 'utf8');
console.log(length1.length);

const length2 = fs.readFileSync('f2.txt', 'utf8');
console.log(length2.length);

const length3 = fs.readFileSync('f3.txt', 'utf8');
console.log(length3.length);

const startEnd = Date.now();

console.log(`${startEnd-startTime} miliseconds`)