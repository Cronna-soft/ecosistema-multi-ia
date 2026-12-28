import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("T1 FAILED: falta la variable de entorno DATABASE_URL.");
  process.exit(1);
}

try {
  const sql = neon(databaseUrl);
  const rows = await sql`SELECT now() AS server_time, current_database() AS database_name`;

  if (!rows[0]?.server_time || !rows[0]?.database_name) {
    throw new Error("La consulta respondió, pero no devolvió los campos esperados.");
  }

  console.log("T1 PASSED: conexión HTTP con Neon establecida.");
  console.log(`Base de datos: ${rows[0].database_name}`);
  console.log(`Hora del servidor: ${new Date(rows[0].server_time).toISOString()}`);
} catch (error) {
  console.error("T1 FAILED: no fue posible validar la conexión con Neon.");
  console.error(error instanceof Error ? error.message : "Error desconocido.");
  process.exit(1);
}
