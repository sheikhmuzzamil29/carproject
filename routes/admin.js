const express=require('express');
const  mongoose= require('mongoose');
const router=express.Router();
mongoose.connect('mongodb://localhost:27017/cardb')
const adminuser= new mongoose.Schema({

    email:String,
    password:String,
    account_type:String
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
    make:String,
    milliage:String,
    bodycondition:String,
    enginecondition:String
})
const usedcarreg=mongoose.model('usedcars',usedcars)
const autopart=mongoose.Schema({
    img:String,
    price:Number,
    year:String,
    modal:String,
    varient:String
})
const autopartreg=mongoose.model('autopart',autopart)
const bike=mongoose.Schema({
    bike_img:String,
    bike_price:Number,
    bike_modal:String,
    bike_make:String,
    bike_varient:String,
    bike_engine:String,
    bike_color:String
})
const bike_reg=mongoose.model('newbike',bike)
const postdb=mongoose.Schema({
    post_title:String,
    post_desc:String,
    post_img:String,
    post_price:Number,
    post_date:String
})
const post_reg=mongoose.model('posts',postdb)
router.post('/getlogin',(req,res)=>{
    console.log('login apicar')
    
    const logininfo=req.body
    if(!logininfo.uname||!logininfo.upass)
    {
        res.json('invalid login')
    }
    else{
       
        const loginusers=mongoose.model('adminusers')
        loginusers.findOne({email:logininfo.uname}||{password:logininfo.upass}||{account_type:logininfo.account}).then((result)=>{
            //console.log(result.email)
            if(result)
            {
                if(result.account_type=='admin')
                {
                req.session.user={id:result._id,username:result.email,accounttype:result.account_type}
            res.redirect('/admin/dashboard/home')
            //res.json('successfully login')
                }
                else{
                    req.session.user={id:result._id,username:result.email,accounttype:result.account_type}
            res.redirect('/users/dashboard/home')
                }
            }else{
                res.json({message:'failed',result})
            }
            
        })
    }
})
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
                account_type:reg.account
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
            make:usedcarinfo.carmake,
            milliage:usedcarinfo.carmilliage,
            bodycondition:usedcarinfo.carbodycondition,
            enginecondition:usedcarinfo.carenginecondition
        })
        regcar.save()
        res.json('successfully added')
       // res.redirect('/admin/dashboard/usedcarinsert')
    }
    
})
router.post('/findcars',(req,res)=>{
   
    const data=req.body;
    console.log(data.carmodal)
    if(!data)
    {
        res.json('car not found')
    }else{
        var findcar=mongoose.model('usedcars')
        findcar.find({modal:data.carmodal}).then((result)=>{
            if(result){

                console.log(result)
                return res.json({message:'found',result})
            }else{
                res.json('car not found')
            }
           
        })
    }

})
router.post('/getfilternewcar',(req,res)=>{


    console.log('hello')
    const data=req.body
    console.log(data.filterdata)
    if(!data){

    }
    else{
        const newreg=mongoose.model('newcarinsert')
        newreg.find({varient:data.filterdata}).then((result)=>{
            console.log(result);
            return res.json({result})
        })
    }
    
})
router.post('/addautopart',(req,res)=>{
   return res.redirect('/admin/dashboard/autostore/addpart')
})
router.post('/addpart',(req,res)=>{
    console.log('addpart')
    const data=req.body;
    console.log(data.partprice)
    if(!data.partprice||!data.partyear||!data.partmodal||!data.partvarient)
    {
        return res.json('invalid entity')
    }
    else{

        var itmes=new autopartreg({
            img:data.partimg,
            year:data.partyear,
            price:data.partprice,
            modal:data.partmodal,
            varient:data.partvarient
        })
        itmes.save()
        return res.redirect('/admin/dashboard/autostore/addpart')
    }
    
})
router.get('/getautoparts',(req,res)=>{
    console.log('get autopart')
    autopartreg.find().then((result)=>{
        console.log(result)
        return res.json({result})
    })
})
router.post('/filterautopart',(req,res)=>{
    console.log('autopart filter')
    const data=req.body;
    console.log(data.filterdata)
    if(!data)
    {
        res.json('data not found')
    }else{
        autopartreg.find({year:data.filterdata}).then((result)=>{
            console.log(result)
            res.json({result})
        })
    }
})
router.get('/getoveralldata',(req,res)=>{
    console.log('overview')
    newreg.countDocuments().then((result)=>{
        console.log(result)
        res.json({result})
    })


})
router.post('/editpart',(req,res)=>{
    console.log('edit')
    return res.redirect('/admin/dashboard/autostore/editautopart')
   // return res.json('hello')

})
router.post('/getcheckdata',(req,res)=>{
    console.log('get check data')
    const id=req.body
    console.log(id.getid)
    autopartreg.find({_id:id.getid}).then((result)=>{
        console.log(result)
        return res.json({result})

    })
})
router.post('/updateautostore',(req,res)=>{
    console.log('update autopart')
    const part=req.body;
    console.log(part.hid)
    autopartreg.findOneAndUpdate({_id:part.hid},{price:part.partprice,year:part.partyear,modal:part.partmodal,varient:part.partvarient}).then((result)=>{
        console.log(result)
        res.json('successfully updated')
    })
})
router.post('/getusedcar',(req,res)=>{
    const value=req.body
    console.log(value.info)
    usedcarreg.find({_id:value.info}).then((result)=>{
        console.log(result)
        res.json({result})
    })
})
router.post('/saveedit',(req,res)=>{
    console.log('save')
    const info=req.body
    if(!info.editcarprice){
        res.json('please fill complete form')
    }else{
        usedcarreg.findOneAndUpdate({_id:info.hid},{price:info.editcarprice,make:info.editcarmake,modal:info.editcarmodal,varient:info.editcarvarient,engine:info.editcarengine,type:info.cartype,milliage:info.editcarmilliage,bodycondition:info.editbodycondition,enginecondition:info.editenginecondition}).then((result)=>{
            console.log(result)
            return res.json('edit successfully')
        })
    }
})
router.post('/fetchnewcar',(req,res)=>{
    console.log('fetch new car')
    const data=req.body
    console.log(data.hid)
    newreg.find({_id:data.hid}).then((result)=>{
        console.log(result)
       return res.json({result})
    })

})
router.post('/savenwcaredit',(req,res)=>{
    console.log('save new car')
})
router.post('/addbike',(req,res)=>{
    console.log('bike add')
    return res.redirect('/admin/dashboard/bikes/newbike')
})
router.post('/newbikereg',(req,res)=>{
    console.log('bike register')
    const data=req.body
    if(!data.bikeprice||!data.bikemodal||!data.bikemake||!data.bikevarient)
    {
        return ('please fill all entites')
    }else{
        const newbikereg=new bike_reg({
            bike_img:data.bikeimg,
            bike_price:data.bikeprice,
            bike_make:data.bikemake,
            bike_modal:data.bikemodal,
            bike_varient:data.bikevarient,
            bike_engine:data.bike_engine,
            bike_color:data.bikecolor
        })
        newbikereg.save()
        return res.json('successfully added bike')
    }
})
router.get('/getallbikes',(req,res)=>{
    console.log('get all bikes')
    bike_reg.find().then((result)=>{
        console.log(result)
        return res.json({result})
    })
})
router.post('/checkbikedata',(req,res)=>{
    console.log('check bike data')
    const data=req.body
    console.log(data.getid)
    bike_reg.find({_id:data.getid}).then((result)=>{
        console.log(result)
        return res.json({result})

    })
})
router.post('/editbikes',(req,res)=>{
    console.log('edit bikes')
    const data=req.body
    console.log(data.hid)
    if(!data)
    {
        res.json('invalid information')
    }
    else{
        bike_reg.findOneAndUpdate({_id:data.hid},{bike_img:data.bikeimg,bike_price:data.bikeprice,bike_modal:data.bikemodal,bike_make:data.bikename,bike_varient:data.bikevarient,bike_engine:data.bike_engine}).then((result)=>{
            console.log(result)
            res.json('successfully updated')
        })
    }
})
router.get('/getadpost',(req,res)=>{
    console.log('adpost router')
    post_reg.find().then((result)=>{
        console.log(result)
        return res.json({result})
    })
    
})
router.post('/postad',(req,res)=>{
    console.log('post ad')
    const data=req.body
    if(!data){
        res.json('invalid information')
    }else
    {

        const create=new post_reg({
            post_title:data.pt,
            post_desc:data.post_desc,
            post_img:data.postimg,
            post_price:data.postprice,
            post_date:data.postdt
        }) 
        create.save()
        return res.json('post are uploaded')
    }
})
router.post('/logout',(req,res)=>{
    console.log('logout')
    req.session.destroy()
    return res.redirect('/login')
})
module.exports=router