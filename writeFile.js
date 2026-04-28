const fs = require('fs');
fs.writeFile("dummy.txt","hello mere bachho ",(err)=>{
    if(err){
        console.log(err);
        }
        else{
            console.log("file created successfully");
        }
});





// reqeust or response object 
// url module 
// path- absolute , relative and directory 
// os module 
// express- http reqeust meathod 
// 