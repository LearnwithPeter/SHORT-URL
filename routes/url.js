const express=require('express')
const router=express.Router()
const {handleGenerateNewShortId,handleRedirecturl,handleGetAnalytics}=require('../controllers/url')

router.post('/',handleGenerateNewShortId)
router.get('/:shortId',handleRedirecturl)
router.get('/analytics/:shortId',handleGetAnalytics)


module.exports=router;

