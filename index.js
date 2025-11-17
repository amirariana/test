require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const targetsRouter = require("./routes/targets");
const categoryRoutes = require("./routes/categories");
const ownersRouter = require("./routes/owners");
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/targets", targetsRouter);
app.use("/categories", categoryRoutes);
app.use("/owners", ownersRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
