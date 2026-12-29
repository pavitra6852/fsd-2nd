// import express from "express";
// import fs from "fs";

// const app = express();
//  const data=fs.readFileSync("index.html","utf-8");

// app.get("/home", (req, res)=>{
//     res.send((data))
// })

// const PORT =3000
// app.listen(PORT ,()=>{
//     console.log("Server is running...");
// })

import express from 'express'
import fs from 'fs'
const app=express();
app.use(express.json())
const bookData=JSON.parse(fs.readFileSync("./data/books.json","utf-8"))
app.get("/api/v1/books",(req,res)=>{
    try {
         res.status(200).json({
        status:"success",
        data:{
            book:bookData.length,
        }
    })
    } catch (error) {
        res.status(404).json({
            status:"fail",
            message:"data not found"
        })
    }

})

app.get("/api/v1/books/:id",(req,res)=>{
   try {let id=req.params.id;
    const book=bookData.find((el)=>el.id===id)
    if(!book){
        return res.status(400).json({
            status:"fail",
            message:"book not found for this id"
        })
    } else{
    res.status(200).json({
        status:"success",
        data:{
            book
        }
    })
    }
   }  catch (error) {
    res.status(404).json({
        status:"fail",
        message:"book not found"
    })  
}
});


app.post("/api/v1/books",(req,res)=>{
   bookData.push(req.body)
    fs.writeFileSync("./data/books.json",JSON.stringify(bookData))
    res.status(201).json({
     status:"success",
      message:"data added successfully",
    })
})
 app.patch("/api/v1/books/:id",(req,res)=>{
        let id=req.params.id;
        const bookToUpdate=bookData.find((el)=>el.id===id)
        let index=bookData.indexOf(bookToUpdate)
        const updatedBook= Object.assign(bookToUpdate,req.body)
        bookData[index]=updatedBook
        res.status(200).json({
            status:"success",
            message:"data updated successfully",
        })
    })

    app.delete("/api/vi/books/:id",(req,res)=>{
        const deletedbook =bookData.filter((el)=>el.id!==req.params.id)
        const books = bookData.filter((el)=>el.id===req.params.id)

        res.status(200).json({
            status:"success",
            data:{
                book:books
            }
        })
    })

    app.listen(3000,()=>{
    console.log("server is running....");
})