

// path index.js
const path = require('path');
console.log("__filename",`${__filename}`); // file path__filename));
console.log("__dirname",`${__dirname}`); // directory path__dirname););


// 1. join()
const filepath = path.join('folder', 'test', 'test.txt');
console.log(filepath);

const parshedPath = path.parse(filepath);
const resolvedPath = path.resolve(filepath);
const extname = path.extname(filepath);
const baseName = path.basename(filepath);
const direname = path.dirname(filepath);


console.log({
  parshedPath,
  resolvedPath,
  extname,
  baseName,
  direname
});