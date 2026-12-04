const getEmployes = (req,res)=>{
    res.json({
        message : "All Employes"
    })
}

const addEmploye = (req,res) =>{
    res.json({
        message : "Create Employe"
    })
}

const getEmploye = (req,res) =>{
    res.json({
        message : "Single Employe"
    })
}

const updateEmploye = (req,res)=>{
    res.json({
        message : "Update Employe"
    })
}

const removeEmploye = (req,res)=>{
    res.json({
        message : "Remove Employe"
    })
}


module.exports = {getEmployes, getEmploye, addEmploye, updateEmploye, removeEmploye}