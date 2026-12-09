import{rateLimit } from "express-rate-limit";
const aiRateLimiter = rateLimit({
    windowMs: 1* 60 * 1000, // 1 minute
    limit:5,
    //send rate limit information in headers
    standardHeaders:true,
    //disable old headers
    legacyHeaders:false,
    //Message after reaching the limit 
    message:{
        success:false ,
        message :"Too many AI requests.Please try again later."
    }
})    
export default aiRateLimiter;