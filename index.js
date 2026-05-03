const express = require("express");
const app = express();
const mongoose = require("mongoose");
const corse = require("cors");

app.use(express.json());
const churchRoutes = require("./routes/church.router.js");
const gawparivarRoutes = require("./routes/gawparivar.router.js");
const memberRoutes = require("./routes/member.router.js");
const masterRoutes = require("./routes/master.router.js");

app.use(express.urlencoded({ extended: true }));

app.use(corse());
app.get("/", (req, res) => {
  res.send("Church API is running 🙏");
});
app.use("/api/church", churchRoutes);
app.use("/api/gawparivar", gawparivarRoutes);
app.use("/api/member", memberRoutes);
app.use("/api/master", masterRoutes);

mongoose.connect("mongodb://localhost:27017", {
  dbName: "bahareparis",
  // useNewUrlParser: true,s
  // useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
