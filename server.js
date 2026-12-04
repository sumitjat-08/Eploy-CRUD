const express = require('express')
require('dotenv').config()

const app = express();

const PORT = process.env.PORT

app.get('/',(req,res)=>{
    res.json({
        message : "Welcome to Employe API 2.0"
    })
})

app.listen(PORT,()=>{
    console.log(`Server Is Running At PORT : ${PORT}`);
})
