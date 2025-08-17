const express=require('express');
const mongoose=require("mongoose");
const dotnev=require("dotenv");
const authRouter=require("./routes/auth");
const cors=require('cors');

dotnev.config();

const app=express();
const PORT=process.env.PORT|| 3001;

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
    .then(()=>console.log("MongoDB connected successfully"))
    .catch(err=>console.error("Connection failed: ", err));


app.get('/', (req, res)=>{
    res.send("API is running..");
});

app.use('/api', authRouter);

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});