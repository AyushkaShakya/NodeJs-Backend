const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
app.use(cookieParser());
app.get('/setcookie', (req, res) => {
    res.cookie("Uname", "SectionFC", {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: false
    });
    res.send("Cookie has been set successfully");
});
app.get('/getcookie', (req, res) => {
    const userCookie = req.cookies.Uname;
    if (data) {
        res.send(data)
    } else {
        res.send("cookie not found")
    }
});
app.get('/deletecookie', (res,req)=>{
    res.clearCookie("Uname")
    res.send("cookies deleted successfully")
})
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});