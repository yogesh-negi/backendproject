var express = require("express");
var app = express()
var cors = require('cors')
app.use(cors())
app.use(express.json())
var port = process.env.PORT || 1200

app.get("/",(req,res)=>{
  res.send(`backend server is running`)
})


app.get("/canteenlist/:userid",(req, res)=>{

  const userid = req.params.userid

  fetch(`https://expenseapp-4d103-default-rtdb.firebaseio.com/alluserscanteenlist.json`)
  .then(response => {
    return response.json()
  })
  .then(data => {
    res.send(data)
  })
  .catch(err=>console.log(err))
})


app.get("/data/:activeuser",(req,res)=>{

  var activeuser = req.params.activeuser;

  console.log(activeuser)

  fetch(`https://expenseapp-4d103-default-rtdb.firebaseio.com/database/${activeuser}/plan.json`)
  .then(response => response.json())
  .then(data => 
    res.send(data)
  )
  .catch(err=>console.log(err))
})



app.get("/get-emp-data",(req,res)=>{
  fetch("https://expenseapp-4d103-default-rtdb.firebaseio.com/employeedetails.json")
  .then(response => {
    return response.json()
  })
  .then(data => {
    res.send(data)
  })
})


app.put("/data/:currentuser/plan/:plandate",(req,res)=>{

  let userid = req.params.currentuser;
  let plandate = req.params.plandate;

  fetch(`https://expenseapp-4d103-default-rtdb.firebaseio.com/database/${userid}/plan/${plandate}.json`,{
    method:"put",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(req.body)
  })
  .then(response => {
    return response.json()
  })
  .then(data => {
    res.send(data)
  })
  .catch(err =>{
    console.log(err)
    res.send('data not updated')
  })
})


app.get("/database/:currentuser/plan/:plandate",(req,res)=>{

  let userid = req.params.currentuser
  let plandate = req.params.plandate

fetch(`https://expenseapp-4d103-default-rtdb.firebaseio.com/database/${userid}/plan/${plandate}/visitstatus.json`)
.then(response => {
  return response.json()
})
.then(data => {
  res.send(data)
})
.catch(err =>{
  res.send(err)
})

})



app.listen(port,(err)=>{
    console.log(`your server is running on port ${port}`)
})


