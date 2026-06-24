import {Schema, model} from "mongoose";

const Esqueleto_de_tabla = new Schema({
    Edad_Usuario:Number,
    Genero_Usuario:String,
    Tiempo_uso_diario:Number,
    Tipo_Dispositivo:String,
    Genero_Pelicula:String,
    Duracion_Pelicula:Number,
    Calificacion_Pelicula:Number,
    Vio_Completa:Boolean
})

 export const Tabla = new model("Empresa de Streaming", Esqueleto_de_tabla)