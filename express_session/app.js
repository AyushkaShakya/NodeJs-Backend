const express=require('express')
const session=require('express-session')
const path=require('path')
const FileStore=require('session-file-store')(session)
const app=express()
app.use(express.urlencoded({extended:true}))
app.use(
  session({
    store:new FileStore({
        path:'./session'
    }),
    secret:"mysecretkey",
    resave:false,
    saveUninitialized:false,
   
  })
)
app.set('view engine', 'ejs')
app.get("/login",(req,res)=>{
 return res.render("login");
})

app.post("/login",(req,res)=>{
  const {user_data}=req.body;
  req.session.user_name="user_data"
 res.redirect("/home");
})

app.get("/home", (req, res) => {
   if(!req.session.user_name){
      return res.redirect("login")
  }else{
       return res.render("home",{user_name:req.session.user_name})
  }

  res.render("home",{user_name:"data"})
});

app.get('/profile', (req, res) => {
    if (!req.session.username) {
        return res.redirect('/login')
    }
    res.render('profile')
});

app.get("/logout",(req,res)=>{
    req.session.destroy(()=>{
        res.render("login");
    })
})
app.listen(3000,()=>{
  console.log("http://localhost:3000")
})