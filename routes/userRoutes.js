import { Router } from "express";
import {
  changePassword,
  createUser,
  editUser,
  getAllUsers,
  getMe,
  getMonthlyAttandenceReport,
  getSingleEmpDetails,
  handleRefresh,
  monthlySingleUserReport,
  uploadController,
} from "../controllers/userController.js";
import { authentication } from "../middleware/authMiddleware.js";

const userRouter = Router();
userRouter.post("/refresh", handleRefresh);
userRouter.post("/report", getMonthlyAttandenceReport);
userRouter.get("/userReport/:id", monthlySingleUserReport);

userRouter.use(authentication);
userRouter.get("/me", getMe);
userRouter.get("/all", getAllUsers);
userRouter.get("/:id", getSingleEmpDetails);

userRouter.post("/add", createUser);
userRouter.patch("/edit/:id", editUser);
userRouter.post("/upload", uploadController);
userRouter.post("/changepassword", changePassword);

export default userRouter;
