const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 1000;

const startServer = async(req,res)=>{
    try{
        await connectDB();

        app.listen(PORT ,()=>{
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch(error){
        console.log(`Server startup failed:`,error.message);
        process.exit(1);
    }
};

startServer();