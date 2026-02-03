import app from './app';
import dotenv from 'dotenv';
import { checkConnection } from './config/database';

dotenv.config();
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
       
        await checkConnection(); 
    
      
        app.listen(PORT, () => {
            console.log(`
            #################################################
            🏨 Sistema de Reservas Online - Cadena Hotelera 🏨
            🚀 Servidor activo en puerto: ${PORT}
            #################################################
            `);
        });
    } catch (error) {
        console.error('❌ Error al iniciar el servicio de hoteles:', error);
    }
};

startServer();