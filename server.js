// const http = require ('http');
// const serv= http.createServer((request,response)=>{
//     console.log(request);
//     response.end("Welcome to erver node js");
// });
// serv.listen(8000,'localhost',(err)=>{
//     if(err)console.log(err)
//     console.log("server is listening on http://localhost:8000");
// });


// methode change 
// const { resolve } = require('dns');
// const fs = require('fs');
// const http = require ('http')

//  http.createServer((request,response)=>{
//     console.log(request);
//     const date=new Date();
//     fs.appendFile("log.txt",${date}:New request recorded\n,(err)=>{
//         if(err)console.log(err);
//     });
//     response.setHeader("access-control-allow-origin","*")
//     response.write("server started successfully")
//     response.end();
// }).listen(3000,'localhost',()=>{

//     console.log("server is listening on http://localhost:3000");
// });

// const fs=require("fs");
// const http = require('http')
// http.createServer((req, res) => {
//     const date = new Date();
//     fs.appendFile("log.txt",`${date}:New Request recorded\n,`,(err)=>{
//         if(err)console.log("there is an error to generated error")
//     });

//     res.setHeader("Access-Control_allow_Origin", "*");
//     res.setHeader("Name", "New_custom_local_server");
//     res.setHeader("section", "FC2");
//     res.setHeader("class", "backend");
//     res.write("Server Started successfully");
//     res.end();

// }).listen(8000, "localhost", ()=>{
//     console.log("Server is listening on http://localhost:8000");
// });


// home=/
// aboutus
// Contact 
// services 
//  seperate html page 
// 404 page not found (with home button)
// maintained log file 
// path name 



const http = require("http");
const fs = require("fs");
const path = require("path");
const server = http.createServer((req, res) => {
}