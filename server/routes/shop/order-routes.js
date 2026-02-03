const express = require("express");

const { getAllOrdersByUser,getOrderDetails,createOrder, capturePayment } = require("../../controllers/shop/order-controller");


const router  = express.Router();

router.post("/create", createOrder);
router.post("/capture", capturePayment);
router.get("/list/:userId", getAllOrdersByUser);
router.get("/details/:id", getOrderDetails);

module.exports= router;