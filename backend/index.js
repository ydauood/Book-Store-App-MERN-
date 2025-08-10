import express from 'express';
import { mongodbURL } from './config.js';
import mongoose from 'mongoose';
import { Book } from './models/bookModel.js';
import bookRoutes from './routes/bookRoutes.js'
import cors from 'cors'


const app = express();

app.use(express.json());
app.use(cors())

const PORT = 4000






app.use('/books' , bookRoutes)


app.get('/books', async (req,res)=>{
    const books = await  Book.find()
    res.status(200).json({message: "Available Books Are" , books})

    
})



















mongoose.connect(mongodbURL).then(
    ()=>{
        console.log('Connected to MongoDB successfully');
        app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
})

    }

).catch((error)=>{
    console.log(error)

})