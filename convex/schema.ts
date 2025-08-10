// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  entidades: defineTable({
    tipo_entidad: v.string(),
    nombre_entidad: v.string(),
    tipo_respuesta: v.string(),
    contacto_nombre: v.string(),
    contacto_cargo: v.string(),
    contacto_email: v.string(),
    contacto_telefono: v.string(),
    direccion_fisica: v.string(),
  }),

  instalaciones: defineTable({
    entidad_id: v.id("entidades"),
    instalacion_almacenaje: v.optional(v.boolean()),
    tipo_instalacion: v.string(),
    nombre_instalacion: v.string(),
    direccion_gps: v.string(),
    area_total: v.string(),
    altura_libre: v.string(),
    numero_muelles: v.number(),
    capacidad_almacenaje: v.string(),
    tiene_temperatura_controlada: v.boolean(),
    tipo_temperatura_controlada: v.optional(v.string()),
    horarios_operacion: v.string(),
  }),

  certificaciones: defineTable({
    instalacion_id: v.id("instalaciones"),
    tipo_certificacion: v.string(),
  }),

  // Make sure the table name matches your INSERTs
  servicios: defineTable({
    instalacion_id: v.id("instalaciones"),
    servicio: v.string(),
  }),
});
