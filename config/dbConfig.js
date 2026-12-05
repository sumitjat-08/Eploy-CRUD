const mongoose = require('mongoose')

const connectDB = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DB CONNECTION SUCCESS`, conn.connection.name);
    }catch(error){
        console.log("Error in DB CONNECTION", error.message)
    }
}

module.exports = connectDB