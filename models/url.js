const mongoose=require('mongoose')
const urlschema=new mongoose.Schema({
  shortId:{
    type:String,
    required:true,
    unique:true,
  },
  Redirecturl:{
    type:String,
    required:true,
  },
  visitHistory:[{ timestamp:{type:Number}}],

createdBy:{
  type: mongoose.Schema.Types.ObjectId, 
  ref: 'User',
  required: true,
},
},
{timestamps:true}

)

const URL=mongoose.model('url',urlschema) 

module.exports=URL;