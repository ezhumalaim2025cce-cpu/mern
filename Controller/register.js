import mongoose from "mongoose";
import jwt from "jsonwebtoken";
const registerSchema = new mongoose.Schema({
    name: String,
    email:{
        type:String,
        unique:true,
    },
    password: String,
})
const register=async(res,req)=>{
    const newRegister=req.body
    let user =await Register.find(email)
    if(user){
        return res.status(400).json({message:"User already exists"})
    }
    let pass=bcrypt.hash(password,10)
    await Register.create({email,password:pass})
    res.send("User registered successfully")

}
const login=async(req,res)=>{
    const{email,password}=req.body
    let user=Register.find(email)
    if(!user)
    {
        return res.send('user not existed')
    }
    let match=bcrypt.compare(
        password,user.password
    )
    if(!match)
    {
        return res.send('password not matched')
    }
    let token=jwt.sign(
        { id:user._id,
         email:user.email },
    'Malai7810',
    {expiresIn:'1h'}
    
    )

}