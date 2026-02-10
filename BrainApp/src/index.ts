// @ts-ignore => if you add this above any line that is complaining, error goes away, but you should avoid using // @ts-ignore.
// If the error came => could not read the declaration file, then type npm i @types/packageName in the terminal
// Also see package.json file in the scripts section.
import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import { ContentModel, LinkModel, UserModel } from './db';
import { JWT_PASSWORD } from './config';
import { userMiddleware } from './middleware';
import { random } from './util';
import cors from "cors";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());
app.post('/api/v1/signup',async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    try{
    await UserModel.create({
        username: username,
        password: password
    })

    res.json({
        "message": "User signed up"
    })
    } catch(e){
        res.status(411).json({
            message: "User already exists"
        })
    }
})

app.post('/api/v1/signin',async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;
    
    const existingUser = await UserModel.findOne({
        username,
        password
    })

    if(existingUser) {
        const token = jwt.sign({
            id: existingUser._id
        }, JWT_PASSWORD)

        res.json({
            token
        })
    }else{
        res.status(403).json({
            message: "Incorrect credentials"
        })
    }
})

app.post('/api/v1/content', userMiddleware ,async (req,res) => {
    const link = req.body.link;
    const title = req.body.title;
    const type = req.body.type;
    await ContentModel.create({
        link,
        title,
        type,
        // @ts-ignore
        userId: req.userId,
        tags: []
    })

    res.json({
        message: "Content added"
    })
})

app.get('/api/v1/content',userMiddleware,async (req,res) => {
    // @ts-ignore
    const userId = req.userId;
    const content = await ContentModel.find({
        userId: userId
    }).populate("userId", "username"); //The populate() method in Mongoose is used to automatically replace a field in a document with the actual data from a related document.

    res.json({
        content
    })
})

app.delete('/api/v1/content',userMiddleware,async (req,res) => {
    const contentId = req.body.contentId;

    await ContentModel.deleteMany({
        contentId,
        // @ts-ignore
        userId: req.userId
    })

    res.json({
        message: "Deleted"
    })
})

app.post('/api/v1/brain/share',userMiddleware,async (req,res) => {
    const share = req.body.share;
    if(share){
        const existingLink = await LinkModel.findOne({
            // @ts-ignore
            userId: req.userId
        })

        if(existingLink){
            res.json({
                hash: existingLink.hash
            })
            return;
        }

        const hash = random(10);
        await LinkModel.create({
            // @ts-ignore
            userId: req.userId,
            hash: hash
        })

        res.json({
            hash
        })
    }else{
        await LinkModel.deleteOne({
            // @ts-ignore
            userId: req.userId
        });

        res.json({
            message: "Removed link"
        })
    }
})

app.get('/api/v1/brain/:shareLink',async (req,res) => {
    const hash = req.params.shareLink;

    const link = await LinkModel.findOne({
        hash
    })

    if(!link){
        res.status(411).json({
            message: "Sorry incorrect input"
        })
        return;
    }

    const content = await ContentModel.find({
        userId: link.userId
    })

    const user = await UserModel.findOne({
        _id: link.userId
    })

    res.json({
        username: user?.username,
        content: content
    })
})

app.listen(port,()=>{
    console.log(`Listening on port ${port}`);
})