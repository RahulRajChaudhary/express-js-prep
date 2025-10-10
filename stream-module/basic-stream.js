const http = require('http');
const fs = require('fs');



const server = http.createServer((req, res) => {

  // 1st* bad way to downloading big data file(sample.text(90mb sample)) which increase loading time
  // const file = fs.readFileSync('./smaple.txt', 'utf-8');
  // res.end(file);


  // 2nd* method using stream
   
  const readableStream = fs.createReadStream("smaple.txt")
  readableStream.pipe(res)
  // res.end()  
  // transfer encoded in chunked

  // copy file

  const readStream = fs.createReadStream("smaple.txt")
  const writeStream = fs.createWriteStream("output.txt")
   
  readStream.on("data", (chunk)=>{
    console.log("chuk:", chunk)
    writeStream.write(chunk)
  })

});



server.listen(3000 ,() => {
  console.log('Server is listening on port 3000');
});

// req : readableStream
// res : writeableStream