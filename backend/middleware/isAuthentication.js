import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export const isAuthentication = async(req,res,next)=>{
    try {
        const token = req.cookies.token;
        if(!token){
            return res.status(409).json({
                message:"User Not Authenticate",
                success:false
            })
        };
        const decode = await jwt.verify(token,process.env.SECRET_KEY) 
        if(!decode){
            return res.status(401).json({
                message:"Invalid Token",
                success:false
            })
        };
       req.id = decode.userId
       next()
    } catch (error) {
        console.log(error)
    }
}