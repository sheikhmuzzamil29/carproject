const express=require('express');
const  mongoose= require('mongoose');
const router=express.Router();
mongoose.connect('mongodb://localhost:27017/cardb')
const adminuser= new mongoose.Schema({

    email:String,
    password:String
})
   
const registerscheme=mongoose.model('adminusers',adminuser)
const newcarreg=new mongoose.Schema({
    img:String,
    price:Number,
    color:String,
    modal:String,
    varient:String,
    engine:String,
    type:String,
    make:String
})
const newreg=mongoose.model('newcarinsert',newcarreg)
const usedcars=mongoose.Schema({
    img:String,
    price:Number,
    color:String,
    modal:String,
    varient:String,
    engine:String,
    type:String,
    make:String
})
const usedcarreg=mongoose.model('usedcars',usedcars)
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
router.get('/insertcar',(req,res)=>{
    console.log('insertcar')
    res.redirect('/admin/dashboard/newcars/insert')
})
router.post('/addcar',(req,res)=>{
    console.log('addcars')
    const cardata=req.body;
    console.log(cardata.carimg)
    if(!cardata.carimg||!cardata.carprice||!cardata.carmodal||!cardata.carvarient||!cardata.carengine||!cardata.cartype||!cardata.carcolor)
    {
        res.json('please fill all fields')
    }
    else{
        const register=new newreg({
            img:cardata.carimg,
            color:cardata.carcolor,
            price:cardata.carprice,
            modal:cardata.carmodal,
            varient:cardata.carvarient,
            engine:cardata.carengine,
            type:cardata.cartype,
            make:cardata.carmake
        })
        register.save()
        console.log('successful register')
        res.json('successfull register')
    }
})
router.get('/getnewcars',(req,res)=>{
    var carreg=mongoose.model('newcarinsert')
    carreg.find().then((result)=>{
        console.log(result)
        return res.json({result})
    })

})
router.get('/getusedcar',(req,res)=>{
    console.log('used car')
   // return res.redirect('/admin/dashboard/used_car')
   var carreg=mongoose.model('usedcars')
    carreg.find().then((result)=>{
        console.log(result)
        return res.json({result})
    })

})
router.post('/addusedcar',(req,res)=>{
    console.log('used car add')
    return res.redirect('/admin/dashboard/used_car/insert')

})
router.post('/usedcarinsert',(req,res)=>{
    console.log('used car insert')
    const usedcarinfo=req.body;
    if(!usedcarinfo.carprice||!usedcarinfo.carprice)
    {

        return res.json('invalid enter value')
    }
    else{

        const regcar=new usedcarreg({
            img:usedcarinfo.carimg,
            color:usedcarinfo.carcolor,
            price:usedcarinfo.carprice,
            modal:usedcarinfo.carmodal,
            varient:usedcarinfo.carvarient,
            engine:usedcarinfo.carengine,
            type:usedcarinfo.cartype,
            make:usedcarinfo.carmake
        })
        regcar.save()
        res.json('successfully added')
       // res.redirect('/admin/dashboard/usedcarinsert')
    }
    
})
module.exports=router