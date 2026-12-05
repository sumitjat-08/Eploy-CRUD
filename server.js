const express = require('express')
const app = express();
const connectDB = require('./config/dbConfig')

require('dotenv').config()
const PORT = process.env.PORT

//DB Connection
connectDB();

//body-parser
app.use(express.json())
app.use(express.urlencoded())

app.get('/',(req,res)=>{
    res.json({
        message : "Welcome to Employe API 2.0"
    })
})

app.use("/api/employe", require("./routes/employesRoutes"))

app.listen(PORT,()=>{
    console.log(`Server Is Running At PORT : ${PORT}`);
})
