const express = require("express")

const router = express.Router()

const applications = []

router.post("/", (req,res)=>{

 applications.push(req.body)

 console.log(applications)

 res.json({
  message:"saved"
 })

})


router.get("/", (req,res)=>{

 res.json(applications)

})


module.exports = router