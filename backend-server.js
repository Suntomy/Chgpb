const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

# Copy this file to .env and set your own strong private values.
ADMIN_USERNAME=change-this-admin-name
ADMIN_PASSWORD=use-a-unique-password-at-least-14-characters
SESSION_SECRET=replace-with-at-least-32-random-characters
HOST=127.0.0.1
PORT=3000


let balance = 25000;

app.get('/', (req,res)=>{
    res.send('Global Pilgrim Bank Backend Running');
});

app.post('/login',(req,res)=>{
    const {username,password} = req.body;

    if(username && password){
        return res.json({
            success:true,
            message:'Login successful'
        });
    }

    res.json({
        success:false,
        message:'Invalid login'
    });
});

app.get('/balance',(req,res)=>{
    res.json({
        balance:balance
    });
});

app.post('/transfer',(req,res)=>{
    const {receiver,amount} = req.body;

    if(!receiver || !amount){
        return res.json({
            success:false,
            message:'Missing transfer data'
        });
    }

    balance -= Number(amount);

    res.json({
        success:true,
        message:`Transfer prepared for ${receiver}`,
        balance:balance
    });
});

app.listen(3000,()=>{
    console.log('Server running on port 3000');
});
