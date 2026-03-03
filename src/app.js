import express from 'express'
import { poolMongo } from './configdb/mongodb.js'
import { connectPostgres } from './configdb/postgredb.js'
import { transactionRouter } from './routes/transaction.routes.js'

await poolMongo()
await connectPostgres()

const app = express()
app.use(express.json())

app.use('/transaction',transactionRouter)

export default app