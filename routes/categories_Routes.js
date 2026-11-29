import express from "express";
import {
  getAllCategories,
  getCategorieById,
  addCategorie,
  updateCategorie,
    deleteCategorie
} from "../controllers/category_controller.js";

const router = express.Router();

router.get("/", getAllCategories);
router.get("/:id", getCategorieById);
router.post("/", addCategorie);

export default router;