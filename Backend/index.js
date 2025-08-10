import express from 'express'
import cors from 'cors'
const app=express()
app.use(cors())
app.use(express.urlencoded())
app.use(express.json())
import answerRouter from './src/routes/AnswerRouter.js'

app.use('/calculate',answerRouter)

app.listen(4444,()=>{
    console.log("Connected to Port 4444")
})