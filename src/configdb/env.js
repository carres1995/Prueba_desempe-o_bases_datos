import 'dotenv/config';

// Environment variables configuration
export const env = {
    PORT: process.env.PORT || 3003,
    MONGODB_URI: process.env.MONGO_URI ,
    DB:{
        PG_HOST: process.env.PG_HOST,
        PG_USER: process.env.PG_USER,
        PG_PSW: process.env.PG_PSW,
        PG_PORT: process.env.PG_PORT,
        PG_DATABASE: process.env.PG_DATABASE
    }
}