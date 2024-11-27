const express=require('express');
const  mongoose= require('mongoose');
const router=express.Router();
mongoose.connect('mongodb://localhost:27017/cardb')
const adminuser= new mongoose.Schema({

    email:String,
    password:String
})
   
const registerscheme=mongoose.model('adminusers',adminuser)
router.post('/getlogin',(req,res)=>{
    console.log('login apicar')
    const logininfo=req.body
    if(!logininfo.uname||!logininfo.upass)
    {
        res.json('invalid login')
    }
    else{
        const loginusers=mongoose.model('adminusers')
        loginusers.findOne({email:logininfo.uname}||{password:logininfo.upass}).then((result)=>{
            console.log(result)
            res.redirect('/admin/dashboard/home')
            //res.json('successfully login')
        })
    }
})
router.post('/getregister',(req,res)=>{
    console.log('register')

    const reg=req.body;
    console.log(reg.email);
    if(!reg.email||!reg.password||!reg.cpassword)
    {
        console.log('empty')
        res.json('please fill all field')
    }
    else{
        if(reg.password==reg.cpassword)
        {
            const reginfo=new registerscheme({
                email:reg.email,
                password:reg.password,
            });
            reginfo.save()
            console.log('successfull login')
            res.redirect('/login')

        }
        else{
            res.json('invalid register')
        }
        
    }
})
module.exports=router