import mongoose from "mongoose";

const categorieSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
});

const Categorie = mongoose.model("Categorie", categorieSchema);

export default Categorie;