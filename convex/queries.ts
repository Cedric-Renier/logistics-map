// convex/queries.ts
import { query } from "./_generated/server";
import { v } from "convex/values";

export const listEntidades = query(async ({ db }) => {
  return await db.query("entidades").collect();
});

export const instalacionesPorEntidad = query({
  args: { entidad_id: v.id("entidades") },
  handler: async ({ db }, { entidad_id }) => {
    return await db
      .query("instalaciones")
      .filter(q => q.eq(q.field("entidad_id"), entidad_id))
      .collect();
  },
});

export const listInstalaciones = query(async ({ db }) => {
  return await db.query("instalaciones").collect();
});
