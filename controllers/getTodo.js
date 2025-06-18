// importing the model
const Todo = require("../models/Todo") ; 

exports.getTodo = async(req,res) => {
  try{
    const todos = await Todo.find({}) ; // all data from database is stored in todos 
    res.status(200).json({
      success : true , 
      data : todos ,
      message : "Entire todo data is fetched."
    })
  }
  catch(error){
    console.log("Something wrong happened") ; 
    res.status(500).json(
      {
        success : false ,
        message : "Internal Server Error" , 
        error : error.message 
      }
    )
  }
}

exports.getTodoById = async (req,res) =>{
  try{
    // Extract id from url or request
    const id = req.params.id ; 
    const todo = await Todo.findById({_id : id}) ; 
    
    // data for given id not found
    if(!todo){
      return res.status(404).json({
        success : false , 
        message : "No Data Found with given id."
      })
    }
    else{
      return res.status(200).json({
        success : true ,
        data : todo , 
        message : `Todo ${id} data successfully fetched` 
      })
    }
  }
  catch{
    console.error("Something wrong happened") ; 
    res.status(500).json(
      {
        success : false ,
        message : "Internal Server Error" , 
        error : error.message 
      }
    ) ; 
  }
}