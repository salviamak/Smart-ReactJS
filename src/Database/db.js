import * as SQLite from 'expo-sqlite';

// Ouverture de la base de données
export const openDB = async () => {
    try {
        const db = await SQLite.openDatabaseAsync('Boutiqu.db');
        return db;
    } catch (error) {
        console.error('Erreur ouverture DB:', error);
        throw error;
    }
}