const Todo = require('../models/Todo') ; 

exports.deleteTodo = async (req,res)=>{
  try{
    const id = req.params.id ; 
    await Todo.findByIdAndDelete({_id : id}) ; 
    res.status(200).json({
      success : true ,
      message : "Todo Deleted"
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
    ) ; 
  }
}