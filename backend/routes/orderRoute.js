// order route

import express from "express"
import authMiddleware from './../middleware/auth.js';
import { listOrders, placeOrder, updateStatus, userOrders  } from "../controlers/orderController.js";


const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.post("/userorders", authMiddleware, userOrders);
orderRouter.get("/list", listOrders)
orderRouter.post("/status", (req, res, next) => {
    console.log("Status route hit");
    next();
}, updateStatus)

export default orderRouter