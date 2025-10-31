const express = require('express');
const router = express.Router();
const userModel= require('../models/user.model') 
const bcrypt=require('bcrypt');
const jwt= require("jsonwebtoken")

//########### REGISTERING

router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register',async (req,res)=>{
const userData=req.body
const {email,username,password}=req.body;

const hashPassword=await bcrypt.hash(password,10);

const newUser= await userModel.create({
email,
username,
password:hashPassword})
res.json(newUser)
console.log("New user created")

})


//#################### LOGIN

router.get('/login',(req,res)=>{

res.render('login')


})


router.post('/login',async (req,res)=>{
const userData=req.body
const {username,password}=req.body;

const user = await userModel.findOne({
	username:username,


})

  if (!user) {
    return res.status(400).json({ message: "Username or password is incorrect" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Username or password is incorrect" });
  }
	

	//# GENERATING TOKEN NOW AFTER AUTHENTICATION : 2:50
const token=jwt.sign({
	userId:user._id,
	email:user.email,
	username:user.username


},
process.env.JWT_SECRET,
	  
)

res.cookie('token',token)
res.send("logged in")


})


module.exports = router;



	  
