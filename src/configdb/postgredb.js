import { Pool } from "pg";
import { env } from "./env.js";

export let pool

// create a new pool instance

export const poolPg = new Pool({
    host: env.DB.PG_HOST,
    user: env.DB.PG_USER,
    password: env.DB.PG_PSW || '',
    port: env.DB.PG_PORT,
    database: env.DB.PG_DATABASE
})

// Verified connection to PostgreSQL
export const connectPostgres = async() => {
    try{
        await poolPg.connect()
        console.log("Postgre is connected")
        pool = poolPg
    } catch(error){
        console.log(error)
        process.exit(1)
    }
} 