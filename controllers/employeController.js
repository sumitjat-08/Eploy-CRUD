const Employe = require('../models/employeModel')

const getEmployes = async(req,res)=>{
    const employes = await Employe.find()
    if(!employes){
        res.status(404)
        throw new Error("Employes Not Found!");
    }
    res.status(200)
    res.json(employes)
}

const addEmploye = async (req,res) =>{
    const { name ,email, department, age} = req.body;
    if(!name || !email || !department || !age){
        res.status(409)
        throw new Error("Please Fill all details")
    }
    const employe = await Employe.create({name,email,department,age})
    if(!employe){
        res.status(409)
        throw new Error("Employe Not Created!")
    }
    res.status(201).json(employe)
}

const getEmploye = async (req,res) =>{
    const employe = await Employe.findById(req.params.id);
    if(!employe){
        res.status(404)
        throw new Error("Employe Not Found!")
    }
    res.status(200).json(employe)
}

const updateEmploye = async (req,res)=>{
    const updatedEmploye = await Employe.findByIdAndUpdate(req.params.id, req.body, {new : true})
    if(!updatedEmploye){
        res.status(409)
        throw new Error("Employe Not Update!")
    }
    res.status(200).json(updatedEmploye)
}

const removeEmploye = async(req,res)=>{

    await Employe.findByIdAndDelete(req.params.id)

    res.status(200).json({
        _id : req.params.id,
        message : "Employe Removed"
    })
}


module.exports = {getEmployes, getEmploye, addEmploye, updateEmploye, removeEmploye}