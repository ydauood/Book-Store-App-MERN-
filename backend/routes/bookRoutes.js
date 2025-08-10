
import express, { Router } from 'express'
import {Book} from '../models/bookModel.js'



const router = express.Router()







router.get('/:id' , async(req, res)=>{
    try {
         const {id} = req.params
    const book = await Book.findById(id)
    if(!book){
        res.status(404).json({message: "Book Not Found"})
    }
    res.status(201).json({message:"Book Find Successully", book})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Internal Server Error"})
        
    }
   

})



router.post('/', async (req, res) => {
    const { title, author, publishYear } = req.body;

    try {
        if (!title || !author || !publishYear) {
            return res.status(400).send("All fields must be filled");
        }

        const book =  Book({ title, author, publishYear });
        await book.save();

        res.status(200).json({ message: "Book saved successfully" , book });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});


router.put('/:id' , async(req,res)=>{
    const {id} = req.params
    const {title, author, publishYear} = req.body
    
    try {
        if(!title || !author || !publishYear){
            res.status(404).json("All Fields must be filled")
        }
        const book = await Book.findByIdAndUpdate(id, {title , author , publishYear} , {new:true})
        res.status(200).json({message:"Book Update Successully" , book})




        
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal Server Error"})
        
    }

})

router.delete('/:id', async(req,res)=>{
    try {
        const {id} = req.params
        const book = await Book.findByIdAndDelete(id)
        if(!book){
            res.status(404).json({message:"Cannot Find Book"})
        }
        res.status(201).json({message: "Book Deleted Successfully"})

        
    } catch (error) {
        res.status(500).json({message:"Internal Server Error"})
        
    }



})

export default router