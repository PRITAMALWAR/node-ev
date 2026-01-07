


const  Task = require("../model/Task")



// create task



exports.createTask = async ((req,res) => {
    
    try {
        const task  = await  Task.create(req.body);
        res.status(201).json({msg:"task is created",task})
        
    } catch (error) {
        res.status(400).json({msg:"task is not created"})
        
    }
})


// get all task 


exports.getAllTask = async ((req,res) => {
     try {
        const tasks = await Task.find(req.body)
         res.status(200).json({msg:"task is created",tasks})
     } catch (error) {
        res.status(500).json({msg:"server error"})
     }
})



// get  single Task 


exports.getSingleTask = async ((req,res) => {
     try {
        const tasks = await Task.findById(req.body)
        
        if(!tasks){
           return res.status(404).json({msg:"Task is not found"})
        }
         res.status(200).json({msg:"task is available",tasks})
     } catch (error) {
        res.status(404).json({msg:"Task is not found"})
     }
})



// update all tasks

exports.updataTask = async ((req,res) => {
     try {
        const tasks = await Task.findByIdAndUpdate(req.params.id,req.body)

        if(!tasks){
            res.status(404).json({msg:"Task is not found"})
        }
         res.status(200).json({msg:"task is available",tasks})
     } catch (error) {
        res.status(404).json({msg:"Task is not found"})
     }
})


// delete task


exports.deleteTask = async ((req,res) => {
   try {
     const tasks = await Task.findByIdAndDelete(req.params.id,req.body)
    
   if(!tasks){
     res.status(404).json({msg:"Task is not found"})
   }
   
   res.status(200).json({msg:"Task is deleted",tasks})
    
   } catch (error) {
    res.status(404).json({msg:"Task is not found"})
    
   }
})


