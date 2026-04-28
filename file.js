const fs = require('fs');
const fd = fs.openSync("temp","w+");
const write = fs.writeSync(fd,"hello world\n im ayushka"); 

const read = fs.readSync(fd,"utf-8");
console.log(write);

