const mongoose = require('mongoose')

mongoose.connect(process.env.DBCONNECTIONSTRING)
  .then(() => console.log("Database connected"))
  .catch(err => console.log("Database connection failed", err))