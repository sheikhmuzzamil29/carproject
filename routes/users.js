var express = require('express');
const { model, default: mongoose, Types } = require('mongoose');
var router = express.Router();
const paypal=require('paypal-rest-sdk');
paypal.configure({
  'mode':'sandbox',
  'client_id':'AaRPOVImQn_w2xH9lNgSX8ECGA2w4swAbZLsfgy60YXsaQIOSPhOUki6-cAXhDKVKVm7GpaIe3v1529I',
  'client_secret':'ECE30N-mrdWPCpT_wzFhzHOFWx89D4guBIHKYGnJj2ZWyzUkDbHVag7D7zmVW5pWioaIdIvB_8sw-68Z',
});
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
router.post('/getpurchase',(req,res)=>{
  console.log('purchase get')
  return res.redirect('/users/dashboard/oldcars/purchase')
})
router.post('/create-payment', (req, res) => {
  const paymentJson = {
    intent: 'sale',
    payer: {
      payment_method: 'paypal'
    },
    redirect_urls: {
      return_url: 'http://localhost:9000/users/execute-payment',
      cancel_url: 'http://localhost:3000/cancel'
    },
    transactions: [{
      amount: {
        currency: 'USD',
        total: '10.00' // Example amount
      },
      description: 'Example transaction'
    }]
  }
  paypal.payment.create(paymentJson, (error, payment) => {
    if (error) {
      res.status(500).json({ error });
    } else {
      for (let i = 0; i < payment.links.length; i++) {
        if (payment.links[i].rel === 'approval_url') {
          res.json({ approvalUrl: payment.links[i].href });
          break;
        }
      }
    }
  });
});
router.get('/execute-payment', (req, res) => {
  console.log('execute payment')
  const payerId = req.query.PayerID;
  const paymentId = req.query.paymentId;

  const executePaymentJson = {
    payer_id: payerId,
    transactions: [{
      amount: {
        currency: 'USD',
        total: '10.00' // Example amount, must match create payment
      }
    }]
  };

  paypal.payment.execute(paymentId, executePaymentJson, (error, payment) => {
    if (error) {
      res.status(500).json({ error });
    } else {
      console.log('Payment successful',payment)
     //res.json({ message: 'Payment successful', payment });

        return res.redirect('http://localhost:3000/users/dashboard/oldcars')
      
    }
  });
});
router.post('/getuserpart',(req,res)=>{
  console.log('get user part router')
  const data=req.body
  console.log(data.searchinfo)
  const partmodal=mongoose.model('autopart')
  partmodal.find({varient:data.searchinfo}).then((result)=>{
    console.log(result)
    res.json({result})
  })
})
router.post('/getsearch',(req,res)=>{
  console.log("get search bikes")
  const data=req.body
  console.log(data.getdata)
  const bike_reg=mongoose.model('newbike')
  bike_reg.find({bike_make:data.getdata}).then((result)=>{
    console.log(result)
    res.json({result})
  })
})

module.exports = router;
