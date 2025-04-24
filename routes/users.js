var express = require('express');
const { model, default: mongoose } = require('mongoose');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
  console.log('user home')
});
router.get('/profile',(req,res)=>{

  console.log('profile')
  const profile=req.session.user;
    if(profile)
    {
        console.log(profile)
         res.json({message:'welcome',profile})
    }
    else{
        console.log(profile)
       res.json({message:'failed',profile})
    }
})
router.post('/searchcar',(req,res)=>{
  console.log('search car')
  const data=req.body
  console.log(data.searchname)
  const newcars=mongoose.model('newcarinsert')
  newcars.find({varient:data.searchname}).then((result)=>{
    console.log(result)
    return res.json({result})
  })
})
router.post('/getoldcars',(req,res)=>{
  console.log('oldcar route')
  const data=req.body
  console.log(data.searchdata)
  const oldcars=mongoose.model('usedcars')
  oldcars.find({make:data.searchdata}).then((result)=>{
    console.log(result)
    return res.json({result})
  })
})

module.exports = router;
