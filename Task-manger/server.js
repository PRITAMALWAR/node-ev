

const express = require("express");
const app = express()
const donenv = require ('dotenv')
const connectDb = require("./config/db")
const getRoutes = require('./routes/routes')
const erroHandler = require('./middleware/errormiddleware')


donenv.config()


connectDb()


app.use(express.json())


app.use('./api/tasks',getRoutes)

app.use(erroHandler);

const PORT = process.env.PORT || 9889;

app.listen(PORT,() => {
    console.log(`server is start PORT ${PORT}`);
})