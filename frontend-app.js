const API = 'http://localhost:3000';

async function login(){
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const res = await fetch(API + '/login',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({username,password})
    });

    const data = await res.json();
    alert(data.message);
}

async function loadBalance(){
    const res = await fetch(API + '/balance');
    const data = await res.json();
    document.getElementById('balance').innerText = '$' + data.balance;
}

async function transfer(){
    const receiver = document.getElementById('receiver').value;
    const amount = document.getElementById('amount').value;

    const res = await fetch(API + '/transfer',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({receiver,amount})
    });

    const data = await res.json();
    alert(data.message);
}
