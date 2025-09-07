const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors")

//config
const dotenv = require("dotenv");
dotenv.config({path:"config/config.env"});




app.use(cors({ 
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    optionsSuccessStatus: 200,
  }));

  
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


//route
const userRoute = require("./routes/userRoute");
const allDataRoute = require("./routes/allDataRoute");
const contactRoute = require("./routes/contactRoute");
const purchaseRoute = require("./routes/purchaseRoute");
const stateCityRoute = require("./routes/stateCityRoute");


app.use("/api",userRoute);
app.use("/api",allDataRoute);
app.use("/api",contactRoute);
app.use("/api",purchaseRoute);
app.use("/api",stateCityRoute);


// middleware for error
const ErrorMiddleware = require('./middleware/error')


app.use(ErrorMiddleware);


module.exports = app;