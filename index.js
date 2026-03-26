import express from "express";
import { connectDB } from "./config/db.js";
import { PORT } from "./secerts.js";
import userRoute from "./routes/user.route.js";
import path from "path";
const app = express();
connectDB();
app.use(express.static(path.resolve("./public")));
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use("/user", userRoute);
app.get("/", (req, res) => {
  res.render("home");
});
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
