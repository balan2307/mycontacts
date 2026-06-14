//@desc Register a user
//@route GET /api/users/register
//@access public


const asyncHandler=require("express-async-handler")
const User=require("../models/userModel")
const brcypt=require("bcrypt")
const jwt=require("jsonwebtoken")


const registerUser =asyncHandler(async(req,res)=>{

     const {username,email,password}=req.body

     if(!username || !email || !password){

          res.status(400)
          throw new Error("All fields are mandatory")
     }

     const userAvl=await User.findOne({email})
     if(userAvl) {
          res.status(400)
          throw new Error("User already registered")
     }

     const hashedPassword= await brcypt.hash(password,10)
     console.log("hashedPass ",hashedPassword)

     const user=await User.create({username,email,password:hashedPassword})

     console.log("User created successfully")

     if(user){
          res.status(201).json({_id:user.id,email:user.email})
     }
     else{
           res.status(400)
           throw new Error("User data not valid")
     }
})

const loginUser =asyncHandler(async(req,res)=>{


     const {email,password}=req.body
     if(!email || !password){
          res.status(400)
          throw new Error("All fields are mandatory")
     }

     const user=await User.findOne({email})

     if(user && (await brcypt.compare(password,user.password))){
          
          let accessToken= jwt.sign({
               user:{
                    username:user.username,
                    email:user.email,
                    id:user.id
               },
              
          },process.env.ACCESS_TOKEN_SECRET,
     {expiresIn:"15m"})

         res.status(200).json({accessToken})
     }

     else {
          res.status(401)
          throw new Error("Email or password is not valid")
     }


})



const currentUser =asyncHandler(async(req,res)=>{

     

     res.status(200).json(req.user)
})


module.exports={registerUser,loginUser,currentUser}


