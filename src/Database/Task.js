import { openDB } from "./db";

const InitDB = async () => {
  try {
    const db = await openDB();

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS Users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT,
        email TEXT UNIQUE,
        password TEXT
      );
    `);

    console.log("Table 'Users' créée avec succès");
    return db;
  } catch (error) {
    console.error("Erreur initialisation DB:", error);
    throw error;
  }
}

export default InitDB;