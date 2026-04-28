const fs = require('fs');
const resultFilter =(req,res,next)=>{
    console.log("middleware called..");
    return res.json({data:"hello"});
    // req.name= "ayushka";
    next()
}
const logFile = (req,res,next)=>{
console.log("Middleware second call..");
const date = new Data();
fs.appendFile('log.txt',`${date.getData()}/${data.getMonth()+1} /${data.getFullYear()}:${req.method}: ${req.path}`,(err)=>{
    if(err)console.log(err);
console.log("log file generated...");
})
next()
}

module.exports = {resultFilter,logFile};