const express = require('express');
const cors = require('cors');  //enables Cross-Origin Resource Sharing (CORS) so web browsers can make requests to your server from a different origin (domain, port, or protocol)
const app = express();

const authRoutes = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');

app.use(express.json());  //Its job is to read incoming JSON request bodies and make the data available through req.body
app.use(cors());


app.get('/',(req,res)=>{
    res.send("Advanced Task Manager API is running");
});


app.use('/api/auth',authRoutes);
app.use('/api/task',taskRoutes);
module.exports = app;