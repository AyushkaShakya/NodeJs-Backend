const express=require('express')
const app=express()
const Age=require('./middleware')
const router=express.Router()
router=router(regAge)
app.get('',(req,res)=>{
    res.send("welcome to homepage ")
})
app.get('/about',(req,res)=>{
    res.send("welcome to about")
})
app.get('/contact',(req,res)=>{
    res.send("Welcome to contact")
})
app.listen(3000,()=>{
    console.log("Server is listening at http://localhost:3000")
})
