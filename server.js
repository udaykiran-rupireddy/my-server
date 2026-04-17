const express = require('express');
const app = express();
app.use(express.json());
app.post('/register',(request,response) =>{
    console.log(request.body);
    response.status(200).json({message: "Received request"})
});
app.listen(5001,()=>{
    console.log('Server started on port 5001');
});