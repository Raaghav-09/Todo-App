const mongoose = require('mongoose') ; 
require('dotenv').config() ; 

const dbConnect = () =>{
  mongoose.connect(process.env.DATABASE_URL)
   .then(() => console.log("DB Connection successful."))
   .catch((error)=>{
    console.log("Error occured : " , error) ;
    // what is the work of this 
    process.exit(1) ; 
   }) ; 
} 

module.exports = dbConnect ; 