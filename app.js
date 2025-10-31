const express = require('express');
const dotenv=require('dotenv');
const cookieParser=require("cookie-parser")

const userRouter = require('./routes/user.routes');
const connectToDB= require('./config/db');
const indexRouter=require('./routes/index.routes')


connectToDB();

dotenv.config()


const app = express();
app.set('view engine', 'ejs');
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));

app.use('/user', userRouter);
app.use('/',indexRouter)

app.get('/', (req, res) => {
  res.render('index');
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));

