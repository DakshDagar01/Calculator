import { InfixToPostifx } from "../utils/InfixToPostfix.js"
import { PostfixToValue } from "../utils/PostfixToValue.js"
const getAnswer=async(req,res)=>{
    console.log("These are params",req.body)
    let input=req.body.expression
    const postfix=InfixToPostifx(input)

    const value=PostfixToValue(postfix)

    res.send(value)

}

export {getAnswer}