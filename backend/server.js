const express = require("express")
const app = express();
require("dotenv").config();  // railways 
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const dbconnection = require("./utility/db");
const cors = require("cors");
app.use(cors()); //dev stage 
dbconnection();


app.use(express.json()); //this middleware convert request body into json in tyour request
app.use("/auth", authRoutes);
app.use("/users",userRoutes);


const _p = process.env.PORT;
app.listen(_p, ()=>{
    console.log(`server started on ${_p}`);
});
