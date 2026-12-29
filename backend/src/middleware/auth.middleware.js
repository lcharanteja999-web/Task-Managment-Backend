const jwt = require('jsonwebtoken');

const protect = async(req,res,next)=>{
    try{
        const authHeaders = req.headers.authorization;

        //check authorization header

        if(!authHeaders || !authHeaders.startsWith('Bearer ')){
            return res.status(401).json({
                success:false,
                message:'not authorized. Token missing'
            });
        }

        //extract token
        const token = authHeaders.split(' ')[1];

        //verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();
    }
    catch(error){
        return res.status(401).json({
            success:false,
            message:'Invalid or expired token'
        });
    }
};


//admin authorization

const adminOnly = (req,res,next)=>{
    if(req.user.role !== 'admin'){
        return res.status(403).json({
            success:false,
            message:'Access denied. Admin only'
        });
    }

    next();
};

module.exports = {
    protect,
    adminOnly
};