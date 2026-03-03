import { pool } from "../configdb/postgredb.js";
import { Transaction, DeletedTransaction, UpdatedTransaction } from "../models/transaction.model.js";


// service function to get transactions from PostgreSQL
export const getTransactions = async (req, res) => {

    const query = 'SELECT * FROM carlos.transactions';
    try {
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export const createTransaction = async ({id = null, transaction_id, id_user, total_line, quantity}) => {
    let query
    let values
    if(id != null){
        query = 'INSERT INTO carlos.transactions (id, transaction_id, id_user, total_line, quantity, date) VALUES ($1, $2, $3, $4, $5) RETURNING *';
        values = [id, transaction_id, id_user, total_line, quantity];
    }else{
        query = 'INSERT INTO carlos.transactions (transaction_id, id_user, total_line, quantity, date) VALUES ($1, $2, $3, $4) RETURNING *';
        values = [transaction_id, id_user, total_line, quantity];
    }
    
    try {
        const result = await pool.query(query, values);
        console.log('Transaction created successfully:', result.rows[0]);
        const transactionCreated = result.rows[0];

        const transactionMongo = new Transaction( {
            transaction_id: transactionCreated.transaction_id,
            id_user: transactionCreated.id_user,
            total_line: transactionCreated.total_line,
            quantity: transactionCreated.quantity,
            message:"Tansaction created successfully"
        })
        const resultMongo = await transactionMongo.save()

        return{
            success: true,
            data: transactionCreated
        }
    }catch (error) {
        console.error('Error creating transaction:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export const deleteTransaction = async (id) => {
    const cleanId = parseInt(id, 10);
    
    if (isNaN(cleanId)) {
        return { success: false, message: 'Invalid ID format' };
    }
    const query = 'DELETE FROM carlos.transactions WHERE id = $1 RETURNING id, transaction_id, id_user, total_line, quantity, date';
    const values = [cleanId]
    try {
        const result = await pool.query(query, values);
        console.log("revisar: ", result)
        
        if (result.rowCount === 0) {
            return { 
                success: false, 
                message: 'Transaction not found' };
        }

        const delete_data = result.rows[0]

        const deletedTransaction = new DeletedTransaction({
            id: delete_data.id.toString(),
            transaction_id: delete_data.transaction_id,
            id_user: delete_data.id_user,
            total_line: delete_data.total_line,
            quantity:delete_data.quantity,
            message: "Usuario eliminado"
        })
        await deletedTransaction.save()

        return { 
            success: true, data:deletedTransaction };
    } catch (error) {
        console.error('Error deleting transaction:', error);
        return { success: false, message: 'Internal Server Error' };
    }
}

export const updateTransaction = async (id, fields = {})=> {
    const update= Object.keys(fields)

    if(update.length === 0){
        console.log("There are no fields provided for updating")
    }
    const setData = update.map((key, index) => `${key} = $${index + 1}`).join(", ")

    const values = Object.values(fields)

    values.push(id)
    const idPosition = values.length

    const query = `
        update carlos.transactions set ${setData}
        where id = $${idPosition} returning *
    `
    try {
        const res = await pool.query(query, values)
        const transact = res.rows[0]
        const schemaTransaction = new UpdatedTransaction({
            id: transact.id.toString(),
            transaction_id: transact.transaction_id,
            id_user: transact.id_user,
            total_line: transact.total_line,
            quantity: transact.quantity,
            message:"Transaction updated successfully"
        })
        console.log("schemaTransaction: ", schemaTransaction)
        const mongoUpdate =await schemaTransaction.save()
        return { 
            success: true, 
            data: mongoUpdate };
    } catch (error) {
        console.error('Error updating transaction:', error);
        return { success: false, message: 'Internal Server Error' };
    }
}