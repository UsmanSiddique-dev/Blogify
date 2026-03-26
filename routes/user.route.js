import express from "express";
import { User } from "../models/user.model.js";
const router = express.Router();

router.get("/signin", (req, res) => {
  res.render("signin");
});
router.get("/signup", (req, res) => {
  res.render("signup");
});
router.post("/signup", async (req, res) => {
  const { userName, email, password } = req.body;

  await User.create({
    userName,
    email,
    password,
  });
  return res.redirect("/");
});
export default router;
