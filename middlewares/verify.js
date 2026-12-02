import jwt from 'jsonwebtoken'
export const verify=(req,res,next)=>{
    let user=req.header.authorization
    if(!user&&!user.startsWith("Bearer")){
        return res.status(400).json({
            message:'invalid token or expaired'
        })
    }


let token=user.split(' ')[1]

let valid=jwt.sign(
    token,'Malai7810'
)
if(!valid){
    return res.send('Not Valid User')
}
next()
}