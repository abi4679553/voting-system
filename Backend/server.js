const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let voters = {}; // DB simulation

// Login
app.post("/login", (req,res)=>{
  const { aadhaar } = req.body;
  if(voters[aadhaar]?.voted){
    return res.json({ status:false, message:"Already Voted" });
  }
  res.json({ status:true });
});

// Upload Voter ID
app.post("/upload", (req,res)=>{
  const { aadhaar, name } = req.body;
  voters[aadhaar] = {
    name,
    mobile:"9876543210",
    voted:false
  };
  res.json({ status:true });
});

// Face verify
app.post("/face-verify",(req,res)=>{
  const matched = Math.random() > 0.2;
  res.json({ matched });
});

// Vote
app.post("/vote",(req,res)=>{
  const { aadhaar, candidate } = req.body;
  voters[aadhaar].voted = true;
  voters[aadhaar].vote = candidate;
  res.json({ status:true, mobile:voters[aadhaar].mobile });
});

app.listen(5000,()=>console.log("Backend running on 5000"));
