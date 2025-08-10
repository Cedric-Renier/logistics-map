// convex/mutations.ts
import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const addEntidad = mutation({
  args: {
    tipo_entidad: v.string(),
    nombre_entidad: v.string(),
    tipo_respuesta: v.string(),
    contacto_nombre: v.string(),
    contacto_cargo: v.string(),
    contacto_email: v.string(),
    contacto_telefono: v.string(),
    direccion_fisica: v.string(),
  },
  handler: async ({ db }, args) => db.insert("entidades", args),
});

export const addInstalacion = mutation({
  args: {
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
  },
  handler: async ({ db }, args) => db.insert("instalaciones", args),
});

export const addCertificacion = mutation({
  args: {
    instalacion_id: v.id("instalaciones"),
    tipo_certificacion: v.string(),
  },
  handler: async ({ db }, args) => db.insert("certificaciones", args),
});

export const addServicio = mutation({
  args: {
    instalacion_id: v.id("instalaciones"),
    servicio: v.string(),
  },
  handler: async ({ db }, args) => db.insert("servicios", args),
});
