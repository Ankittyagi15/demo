const http = require("http");
const fs=require("fs");
const os=require("os");
const a=createServer((req,res)=>{
    if(req.method==="GET" && req.url==="/updateUser"){
        const time = new Date();
        fs.writeFile("visitor.log",time,(err)=>{
            if(err){
                res.end("error")
            }
            else{
                res.end("all good")
            }
        })
    }
    if(req.method==="POST" && req.url==="/backup"){
        fs.copyFile("visitor.log","save.log",(err)=>{
            if(err){
                res.end("error");
            }
            else{
                res.end("all save")
            }
        })
    }
    if(req.method==="GET" && req.url==="/savelog"){
        fs.readFile("visitor.log",'utf8',(err)=>{
            if(err){
                res.end("error")
            }
            else{
                res.end("all good")
            }
        })
    }
    if(req.method==="GET" && req.url==="/clearlog"){
        fs.writeFile("visitor.log"," ",(err)=>{
            if(err){
                res.end("error");
            }
            else{
                res.end("all good")
            }
        })
    }


}).listen(3000,()=>{
    console.log("server is running");
})
