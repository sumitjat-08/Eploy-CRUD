const express = require('express')
const app = express();

app.get('/',(req,res)=>{
    res.json({
        message : "Welcome to Employe API 2.0"
    })
})

app.listen(5000,()=>{
    console.log(`Server Is Running At PORT : 5000`);
})
