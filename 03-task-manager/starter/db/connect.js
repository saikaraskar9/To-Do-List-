const mongoose=require(`mongoose`)

const connectDB = (url)=>{
    return mongoose
    .connect(url,{
        useNewUrlParser:true,
        useUnifiedTopology:true,
        useFindAndModify:false,
        writeConcern:{
            w:"majority",
            wtimeout:5000,
            j:true,
        }
    })
}

module.exports =connectDB