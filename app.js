import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { test } from "./backend/controllers/streaming.controllers.js";

// Conexión a la base de datos

dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log("Todo funciona bien en la BD"))
.catch((error) => console.log("No esta funcionando"))

// Creación de un servidor local

const app = express();

app.use(cors());
app.listen(4000, () => console.log("Esta funcionando bien el servidor"))

test();