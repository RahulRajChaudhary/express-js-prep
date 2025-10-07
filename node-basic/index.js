const http = require('http');
const fs = require('fs');
const crypto = require('crypto');



// simple http server that logs each request to a file

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  // console.log(req);
  // const log = `${new Date().toISOString()} - ${req.method} ${req.url}\n`;
  // fs.appendFile('server.log', log, (err) => {
  //   if (err) {
  //     console.error('Failed to write to log file:', err);
  //   }
  // }); 
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!\n');
});



// gobal object
// console.log(Object.getOwnPropertyNames(global)); // list of all global objects


// setImmediate(() => {
//   console.log('This is setImmediate');
// },0);

// setTimeout(() => {
//   console.log('This is setTimeout');
// }, 0);


console.time('sync start');

const data = fs.readFile('largefile.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log(data);
});
const hash = crypto.pbkdf2Sync('password', 'salt', 100000, 64, 'sha512');

console.log(hash.toString('hex'));
console.log('File read and hash generated');
console.timeEnd('sync end');


server.listen(4000, () => {
  console.log('Server running at http://localhost:3000');
});
