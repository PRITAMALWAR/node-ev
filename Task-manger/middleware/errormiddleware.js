

const errorHandler = ((err,req,res,next) => {

    console.log("error");
     res.status(404).json({msg:"error"})
})

module.export = errorHandler