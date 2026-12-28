const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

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
    {
        ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_Admin01_password
SESSION_SECRET=your_long_random_secret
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
