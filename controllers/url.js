
const shortid=require('shortid')
const URL=require('../models/url')


async function handleGenerateNewShortId(req,res) {
  const body=req.body;
  if(!body.url) return res.status(400).json({error:'url is required'})
  const shortID=shortid();
  await URL.create(
  {
  shortId:shortID,
  Redirecturl:body.url,
  visitHistory:[],
  createdBy:req.user._id,
}
  )
  return res.render("home",{id:shortID})

  }

async function handleRedirecturl(req,res) {
  const shortId=req.params.shortId;
const entry= await URL.findOneAndUpdate(
  {
    shortId,
  },
  {$push:
    {
    visitHistory:
    {
      timestamp:Date.now(),
    },
  },
}
)
if(!entry) return res.status(404).json({error:'Short url not found'})
res.redirect(entry.Redirecturl)
}

async function handleGetAnalytics(req,res){
   const shortId=req.params.shortId;
   const result= await URL.findOne({shortId});
  return res.json({
    totalClicks:result.visitHistory.length,
    Analytics:result.visitHistory,
  })
}


module.exports={
  handleGenerateNewShortId,
  handleRedirecturl,
  handleGetAnalytics,
}

