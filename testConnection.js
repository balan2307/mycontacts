const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.CONNECTION_STRING)
  .then(() => {
    console.log("Database Connected");
  })
  .catch(err => {
    console.error(err);
  });