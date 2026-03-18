const express = require("express")
const cors = require("cors")
const path = require("path")

const scheduleAPI = require("./api/scheduleAPI")

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Serve frontend
app.use(express.static(path.join(__dirname,"../client")))

// API routes
app.use("/api", scheduleAPI)

// Default page
app.get("/", (req,res)=>{
res.sendFile(path.join(__dirname,"../client/home.html"))
})

// Start server
app.listen(3000,()=>{
console.log("===================================")
console.log("Smart Irrigation System Server")
console.log("Server running at http://localhost:3000")
console.log("===================================")
})