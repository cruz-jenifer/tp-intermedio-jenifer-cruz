import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Creamos el "Pool"
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 15, 
    queueLimit: 0
});

// Función para probar si la conexión funciona
export const checkConnection = async (): Promise<void> => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Conexión exitosa a la base de datos relacional de Hoteles (MySQL)');
        connection.release(); 
    } catch (error) {
        console.error('❌ Error crítico: La base de datos no responde:', error);
        process.exit(1); 
    }
};

export default pool;