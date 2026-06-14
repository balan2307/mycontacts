const express=require("express")
const app=express()
const errorHandler=require('./middleware/errorHandler');
const connectDb = require("./config/dbConnection");
const dotenv=require("dotenv").config({ override: true });

const port=process.env.PORT || 5000
connectDb()
app.use(express.json()) //create parser for body
app.use("/api/contacts",require("./routes/contactRoutes"))
app.use("/api/users",require("./routes/userRoutes"))
app.use(errorHandler) //it is not executed on every request unline a normal middleware
//its executed when a error is thrown

app.listen(port,()=>{
    console.log(`Server running on port ${port}`)
})


