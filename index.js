var express = require("express");
var app = express()
var port = process.env.PORT || 1200


app.get("/",(req,res)=>{

    res.send({
  "empid": "LSF0825",
  "name": "RAJESH VISHWAKARMA",
  "password": 765150,
  "position": "SO"
})
})



app.listen(port,(err)=>{
    console.log(`your server is running on port ${port}`)
})


