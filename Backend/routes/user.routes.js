import express from "express";
import {
  AllUsers,
  login,
  logout,
  signup,
} from "../controllers/user.controller.js";
import secureRoute from "../middleware/secureRoute.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/allusers", secureRoute, AllUsers);
export default router;
