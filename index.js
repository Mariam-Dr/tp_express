
import express from 'express';

 import mongoose from 'mongoose';

 import router from './routes/book_routes.js';

 import dotenv from 'dotenv';
 import bookRouter from './routes/book_routes.js';
 import categorieRoutes from './routes/categories_Routes.js';
 import loginRoutes from './routes/login_Routes.js';
 dotenv.config()
 // Creer une application Express
 const app = express();

 // Middleware JSON
 app.use(express.json());

 // Route d’accueil
 app.get("/", (req, resp) => {
 resp.send("Bienvenue dans notre API");
 });

 // Routes des livres
 app.use("/api/books", bookRouter);
 app.use("api/categories",categorieRoutes);
 app.use("/",loginRoutes)

 // Connexion a MongoDB
mongoose.connect(
 process.env.DB_URI
 )
 .then(() => {

 console.log("DB connected");

 app.listen( process.env.PORT, () => {
 console.log("Server is running !!");
 });

 })
 .catch((error) => {

 console.log(
 "Erreur MongoDB :",
 error.message
);

 });