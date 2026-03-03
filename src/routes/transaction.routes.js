import { getAllT, createT,deleteT, updateT } from "../controller/transaction.controller.js";
import { Router } from "express";

export const transactionRouter = Router()

transactionRouter.get('/', getAllT)
transactionRouter.post('/', createT)
transactionRouter.delete('/delete/:id',deleteT)
transactionRouter.patch('/update/:id',updateT)