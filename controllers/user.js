const User=require('../models/users')
const {Setuser }=require('../service/auth')
const {v4:uuidv4}=require('uuid')
async function handleUserSignup(req,res) {
  const {name,email,password}=await req.body;
  User.create({
    name,
    email,
    password,

  })
  return res.redirect('/')
}
async function handleUserLogin(req,res) {
  const {email,password}=req.body;
  const user=await User.findOne({email,password})
  if(!user){
    return res.render('login',{error:"Invalid Eamil or Password"})
  }

  const token=Setuser(user);
  res.cookie('uid',token)
  return res.redirect('/')
}

module.exports={handleUserSignup,handleUserLogin}