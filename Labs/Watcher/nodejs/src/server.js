const express = require("express");
const morgan = require("morgan");

const app = express();
app.use(morgan('combined'));

app.use('/', (req, res) => res.status(200).json("UP").end());
app.listen(8080, '0.0.0.0', console.log);
