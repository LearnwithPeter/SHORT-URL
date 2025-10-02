const express=require('express');
const app=express();
const PORT=8000;
const path=require('path')
const {ConnectMongoDB}=require('./connection')
const URL = require('./models/url')
const cookieParser=require('cookie-parser')
const {RstrictToLoggedinUserOnly,CheckAuth}=require('./middlewares/auth')

const urlRoute=require('./routes/url')
const StaticRoute=require('./routes/staticroute')
const userRouter=require('./routes/user')

ConnectMongoDB('mongodb://localhost:27017/urlShortner').then(()=>console.log('Database Connected'))

app.set('view engine','ejs');
app.set('views',path.resolve('./views'));


app.use(express.urlencoded({extended:false}))
app.use(express.json())
app.use(cookieParser( ))


app.use('/url',RstrictToLoggedinUserOnly,urlRoute)
app.use('/',CheckAuth,StaticRoute)
app.use('/user',userRouter)


app.listen(PORT,()=>{return console.log(`Server Started At PORT: ${PORT}`)});

app.delete('/:shortId',async(req,res)=>{
  const shortId=req.params.shortId
  await URL.findOneAndDelete({shortId})
  res.json({msg:'Deleted'})
})