const express = require("express");
const bodyParser = require("body-parser")
const UserRoute = require("./routes/user.routes");
const ToDoRoute = require('./routes/todo.routes');
const app = express();

app.use(bodyParser.json())

app.use("/",UserRoute);
app.use("/",ToDoRoute);
app.get('/', (req, res) => {
    res.send("<h1>Xin chào! Server Backend cho ứng dụng Todo đã hoạt động hoàn hảo! 🚀</h1>");
});
module.exports = app;