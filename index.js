const express = require('express')
const path = require("node:path")
const app = express()
const port = 3000

// app.use(function (req, res, next) {
//   console.log('pozdrownienia z middleware', req.path)
//   req.moje_pole = 5;
//   if(req.path == "/secret")
//   {
//     res.sendStatus(403);
//   }
//   else{
//     next();
//   }
// })

app.use(function logger (req, res, next){
  console.log("Adres: " , req.path);
  console.log(new Date().toLocaleString());
  next();
})

app.use(function lucky_number (req, res, next){
  let random = Math.floor(Math.random() * 9) + 1
  if(random <= 5)
  {
    res.sendStatus(404);
  }
  else{
    next();
  }
})

app.use(express.static("assets"));
app.use(express.static("public"));

// app.get('/', (req, res) => {
// res.sendFile('index.html', {
//   root: path.join(__dirname, 'public')
// });
// })

// app.get('/podstr1', (req, res)=>{
// res.sendFile('podstr1.html', {
//   root: path.join(__dirname, 'public')
// });
// })

// app.get('/podstr2', (req, res)=>{
// res.sendFile('podstr2.html', {
//   root: path.join(__dirname, 'public')
// });
// })

// app.get("/test", (req, res) =>{
//   console.log('test', req.moje_pole);
//   res.send("<html><body>wynik: " + req.moje_pole + "</body></html>")
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
  