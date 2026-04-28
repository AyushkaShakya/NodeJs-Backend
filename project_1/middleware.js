const reqAge=(req,res,next)=>{
    const age= req.queryage;
    if(!age){
        res.send("welcome to home page")
    }
    else if (age<18){
        res.send("not applicable")
        next()
    }
}
module.exports= reqAge
