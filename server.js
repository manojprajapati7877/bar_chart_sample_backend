const express = require("express")
const {connectDB} = require('./config');
const users = require("./routes/users");

const cors = require("cors");
const app = express()
app.use(cors());
app.use(express.json())

app.use("/users", users);

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000")
})
connectDB()