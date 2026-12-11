import { Router } from "express";
import { createSite, editSite, getSites } from "../controllers/siteController.js";

const siteRouter = Router();

siteRouter.post("/create", createSite);
siteRouter.put("/update/:id", editSite);
siteRouter.get("/", getSites);

export default siteRouter;
