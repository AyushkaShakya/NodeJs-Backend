const express= require('express')
const app=express()

const ResFilter = require ('./middleware');
app.use(ResFilter);

// app.use((req,res,next)=>{
//     console.log("middleware called..");
//     return res.json({data:"hello"});
//     // req.name= "ayushka";
//     // next();
// })
// app.use((req,res,next)=>{
//     console.log("Hello from second middleware..", req.name);
//     next()
// })
app.set("view engine","ejs")
app.get('',(req,res)=>{
    let Student={
        name:'Ayushka Shakya',
        uniRoll:24150001239,
        email:'ayushka@gmail.com',
        age:19,
        hobbies: ["reading", "painting"]
        
    }
    res.render('home',{stu:Student})
})

app.listen(3000,()=>{
    console.log("Server is listening at http://localhost:3000")
})

// types of middleware 
// application (common)
// routing
// error handling