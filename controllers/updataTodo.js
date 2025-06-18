const Todo = require("../models/Todo") ; 

exports.updateTodo = async (req,res) => {
  try{
    const {id} = req.params ;  
    const {title,description} = req.body ; 

    const todo = await Todo.findByIdAndUpdate(
      {_id : id} ,
      {title , description , updatedAt: Date.now() }
      
    )

    return res.status(200).json({
      success : true , 
      data : todo , 
      message : "Updated successfully"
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