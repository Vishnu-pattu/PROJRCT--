const express = require("express")
const router = express.Router()

const db = require("../database/connection")
const irrigation = require("../logic/irrigationLogic")


// =====================================
// CREATE IRRIGATION SCHEDULE
// =====================================

router.post("/schedule",(req,res)=>{

const {

name,
phone,
email,
district,
village,
latitude,
longitude,
crop,
soil,
method,
area

} = req.body


// Safety values (avoid null)
const farmerName = name || "Unknown"
const farmerPhone = phone || "-"
const farmerEmail = email || "-"
const farmerDistrict = district || "-"
const farmerVillage = village || "-"
const lat = latitude || 0
const lng = longitude || 0
const cropType = crop || "-"
const soilType = soil || "-"
const irrigationMethod = method || "-"
const farmArea = area || 0


// Calculate water requirement
let water = irrigation.calculateWater(cropType,soilType,irrigationMethod,farmArea)


// Generate irrigation schedule
let schedule = irrigation.generateSchedule()

let date = new Date().toLocaleString()


// Save to database
db.run(

`INSERT INTO farmers
(name,phone,email,district,village,latitude,longitude,crop,soil,method,area,waterRequired,scheduleTime,date)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,

[
farmerName,
farmerPhone,
farmerEmail,
farmerDistrict,
farmerVillage,
lat,
lng,
cropType,
soilType,
irrigationMethod,
farmArea,
water,
schedule.time,
date
],

(err)=>{

if(err){

console.log("Database Insert Error:",err)

res.json({status:"error"})

}
else{

res.json({

status:"success",
water:water,
schedule:schedule

})

}

})

})


// =====================================
// GET FARMERS FOR ADMIN PANEL
// =====================================

router.get("/farmers",(req,res)=>{

db.all(

"SELECT * FROM farmers ORDER BY id DESC",

(err,rows)=>{

if(err){

console.log(err)

res.json([])

}
else{

res.json(rows)

}

})

})


module.exports = router