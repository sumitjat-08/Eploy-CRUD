const express = require('express');

const { getEmployes, addEmploye, getEmploye, updateEmploye, removeEmploye } = require('../controllers/employeController');

const router = express.Router();

router.get("/", getEmployes);
router.post("/", addEmploye);
router.get("/:id", getEmploye);
router.put("/:id", updateEmploye);
router.delete("/:id", removeEmploye)

module.exports = router