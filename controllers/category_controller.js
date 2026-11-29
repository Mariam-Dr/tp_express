
import categorieModel from "../models/Category.js";

export async function getAllCategories(req, resp) {
  const categories = await categorieModel.find();
  resp.json(categories);
}

export async function getCategorieById(req, resp) {
  try {
    const id = req.params.id;
    const categorie = await categorieModel.findById(id);

    if (!categorie) {
      return resp.status(404).json({ message: "Categorie introuvable" });
    }

    resp.json(categorie);
  } catch (error) {
    resp.status(400).json({
      message: "Identifiant invalide",
    });
  }
}

export async function addCategorie(req, resp) {
  try {
    const categorie = await categorieModel.create(req.body);
    resp.status(201).json(categorie);
  } catch (error) {
    if (error.name === "ValidationError") {
      return resp.status(400).json({ message: error.message });
    }
    resp.status(500).json({ message: "Erreur interne du serveur" });
  }
}

// UPDATE : Modifier une catégorie
export async function updateCategorie(req, resp) {
  try {
    const id = req.params.id;

    const categorie = await categorieModel.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!categorie) {
      return resp.status(404).json({ message: "Categorie introuvable" });
    }

    resp.json(categorie);
  } catch (error) {
    if (error.name === "ValidationError") {
      return resp.status(400).json({ message: error.message });
    }

    resp.status(400).json({ message: "Erreur lors de la modification" });
  }
}

// DELETE : Supprimer une catégorie
export async function deleteCategorie(req, resp) {
  try {
    const id = req.params.id;

    const categorie = await categorieModel.findByIdAndDelete(id);

    if (!categorie) {
      return resp.status(404).json({ message: "Categorie introuvable" });
    }

    resp.json({ message: "Categorie supprimée avec succès" });
  } catch (error) {
    resp.status(400).json({ message: "Identifiant invalide" });
  }
}
