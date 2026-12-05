const mongoose = require('mongoose');
const employeSchema = new mongoose.Schema({
    name : {
        type : String,
        require : true,
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    department : {
        type : String,
        required : true
    },
    isActive : {
        type : Boolean,
        required : true,
        default : true
    },
    age : {
        type : Number,
        required : true
    }
},{timestamps:true})

module.exports = mongoose.model("Employe", employeSchema)