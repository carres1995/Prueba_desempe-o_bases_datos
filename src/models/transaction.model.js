import mongoose from "mongoose";

export const transactionSchema = new mongoose.Schema({
    id: { type: String},
    transaction_id: { type: String, required: true },
    id_user: { type: String, required: true },
    total_line: { type: Number, required: true },
    quantity: { type: Number, required: true },
    message: { type: String, required: false }
}, {
    timestamps: true
})

export const Transaction = mongoose.model('Transaction', transactionSchema)

export const transactionDeletedSchema = new mongoose.Schema({
    id: { type: String},
    transaction_id: { type: String, required: true },
    id_user: { type: String, required: true },
    total_line: { type: Number, required: true },
    quantity: { type: Number, required: true },
    message: { type: String, required: false },
    date:{ type: Date, default:Date.now  }
}, {
    timestamps: true
})

export const DeletedTransaction = mongoose.model('Deleted', transactionSchema)


export const transactionUpdateSchema = new mongoose.Schema({
    id: { type: String},
    transaction_id: { type: String, required: true },
    id_user: { type: String, required: true },
    total_line: { type: Number, required: true },
    quantity: { type: Number, required: true },
    message: { type: String, required: false },
    date:{ type: Date, default:Date.now  }
}, {
    timestamps: true
})

export const UpdatedTransaction = mongoose.model('Updated', transactionUpdateSchema)