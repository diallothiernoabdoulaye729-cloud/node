// require http module => core module

const http = require ("http")

// create Port

const Port = 3000

//create a server

http.createServer((request, response)=>{
    response.end("<h1>Hello Node</h1>\n");
}).listen(Port)

//run the server 
console.log(`server is running on http://localhost:${Port}`)



//create a file using fs module
// require fs module => core module
const fs = require ("fs");
const { error } = require("console");
// console.log(fs)

//create a file welcome.txt  using fs

// fs.writeFile("welcome.txt","Hello Node",(error)=>{
//     error? console.log(error)
//     : console.log("File created successfully")
// })


//read file using fs module synchronous way => blocking code

// step 1
console.log('starting')

// step 2
const data = fs.readFileSync("welcome.txt")
console.log(data.toString())

// step 3
console.log('finishing')


// read file using fs module Asynchronous way => Non blocking code

// step 1
// console.log("starting")

// step 2
// fs.readFile("./welcome.txt", (error, data )=>{
//     error ? console.log(error)
//     :console.log(data.toString())
// })

// // step 3
// console.log("finishing")

