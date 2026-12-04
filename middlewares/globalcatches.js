let globalerrors=(err,req,res,next)=>{
    console.error(err.stack)
    res.status(500).sebd('Something went wrong')
    next()
}

module.exports=globalerrors


