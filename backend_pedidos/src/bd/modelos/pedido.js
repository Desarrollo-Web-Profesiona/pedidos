import mongoose, { Schema } from "mongoose";

const pedidoSchema = new Schema(
  {
    nombre: { type: String, required: true },
    telefono: { type: String, required: true, length: 10 },
    direccion: { type: String, required: true },
    fecha_solicitud: { type: Date, required: true },
    fecha_envio: { type: Date, required: true },
    total: { type: Number, default: 0.0 },
    pagado: [String],
    comentario: { type: String },
    cliente: { type: Schema.Types.ObjectId, ref: 'usuario' },
  },
  { timestamps: true },
);

export const Pedido = mongoose.model("pedido", pedidoSchema);