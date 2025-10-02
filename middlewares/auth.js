const{getuser}=require('../service/auth')

async function RstrictToLoggedinUserOnly(req,res,next) {
  const useruid=req.cookies?.uid;

  if (!useruid) return res.redirect('/login');
  const user=getuser(useruid);

  if(!user) return res.redirect('/login');
  
  req.user=user;
  next();  
  
 
}
async function CheckAuth(req,res,next) {
  const useruid=req.cookies?.uid;
  const user=getuser(useruid);
  req.user=user;
  next();  
}
module.exports={
  RstrictToLoggedinUserOnly,
  CheckAuth
}