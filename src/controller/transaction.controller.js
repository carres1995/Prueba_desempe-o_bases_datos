import { getTransactions, createTransaction, deleteTransaction, updateTransaction} from "../services/transaction.service.js";

export const getAllT = async (req, res) => {
    try {
        const transactions = await getTransactions(req, res);
        res.status(200).json({
            success: true,
            data: transactions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }
}
export const createT = async (req, res) => {
const { id, transaction_id, id_user, total_line, quantity } = req.body;

    try {
        const newTransaction = await createTransaction({transaction_id, id_user, total_line, quantity});
        res.status(201).json({
            success: true,
            data: newTransaction
        });
    } catch (error) {
        console.error('Error creating transaction:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }
}

export const deleteT = async (req, res) => {

    const {id}= req.params
    try{
        const deleted = await deleteTransaction(id)
        if(!deleted.success){
            return res.status(404).json({
                success: false,
                message: deleted.message
            })
        }
        return res.status(200).json({
            success:true,
            message: "Transaction deleted successfull",
            data: deleted
        })
    } catch(error){
        console.error('Error delete transaction:', error)
        res.status(500).json({
            success: false,
            message: "it doesn't delete transaction"
        })
    }
}

export const updateT = async (req, res) => {
    try{
        const {id} = req.params
        const fields = req.body
        console.log("fields: ", fields)
        const updated = await updateTransaction(id, fields)
        if(!updated.success){
            return res.status(404).json({
                success: false,
                message: updated.message
            })
        }
        return res.status(200).json({
            success:true,
            message: "Transaction updated successfull",
            data: updated
        })
    } catch(error){
        console.error('Error update transaction:', error)
        res.status(500).json({
            success: false,
            message: "it doesn't update transaction",
            error: error.message
        })
    }}