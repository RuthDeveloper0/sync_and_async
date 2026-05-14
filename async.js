const fs = require('fs');


fs.readFile('f1.txt', 'utf8', (error, data1) => {
    if (error) {
        console.log("error in f1");
    } else {
        console.log("long:", data1.length);
    }
});


fs.readFile('f2.txt', 'utf8', (error, data2) => {
    if (error) {
        console.log("error in f2");
    } else {
        console.log("long:", data2.length);
    }
});


fs.readFile('f3.txt', 'utf8', (error, data3) => {
    if (error) {
        console.log("error in f3");
    } else {
        console.log("long:", data3.length);
    }
});

fs.readFile('missing.txt', 'utf8', (err, data) => {
    if (err) {
        console.log("error in missing file");}
    else{
        console.log("long:", data.length);
    }
});

console.log('end checking');