const express = require("express");

const app = express();
app.use(express.json());

const studentRoute = require("./routes/student");

app.use("/students", studentRoute);

app.listen(3000, () => {
    console.log("Server running");
});