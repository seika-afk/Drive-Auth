const mongoose = require('mongoose');
const dotenv= require('dotenv');

dotenv.config();

 function connectDB(){



mongoose.connect(process.env.MONGO_URI).then(()=>{


})
 }

 
module.exports=connectDB
