const jwt=require('jsonwebtoken')
const secret='peter@123'

  function Setuser(user){
  return jwt.sign({
    _id:user._id,
    email:user.email,
  },secret)
}
function getuser(token){
  if(!token) return null
  try {
    return jwt.verify(token,secret)
  } catch (error) {
    return null;
  }
 
}


module.exports={
  Setuser,
  getuser,
}