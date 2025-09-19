const express = require("express");
const cors = require("cors");
const sequelize = require("../Database/Config/dbConfig");
const userRoute= require('./Routes/userRoute');
const propertyRoute= require('./Routes/propertyRoute');
const mediaRoute = require('./Routes/mediaRoute');
const sendMailRoute = require('./Routes/sendMailRoute');
const communicationRoute = require('./Routes/communicationRoute');
const ratingRoute = require('./Routes/ratingRoute');
const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors({
  origin: 'http://localhost:3000', // or your frontend URL
  credentials: true
}));
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API STARTED!!!");
});

app.use('/users',userRoute);
app.use('/properties',propertyRoute);
app.use('/media', mediaRoute);
app.use('/sendMail',sendMailRoute);
app.use('/communications', communicationRoute);
app.use('/ratings', ratingRoute);

sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to connect to the database:", error);
  });

module.exports = app; // For standard server use
