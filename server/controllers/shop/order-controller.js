
const paypal = require('../../helpers/paypal');
const Order = require('../../models/Order');
const orders = require('../../models/Order')
const Cart = require('../../models/Cart')
const Product = require('../../models/Product')


const createOrder =async(req ,res )=>{
    try {

        const {userId,cartItems,addressInfo,orderStatus,paymentMethod,paymentStatus,totalAmount,orderDate,orderUpdateDate,paymentId,payerId,cartId}=req.body


        const numericTotalAmount = Number(totalAmount);

        const create_Payment_json = {
            intent : 'sale',
            payer : {
                payment_method : 'paypal'

            },
            redirect_urls : {
                return_url : `${process.env.CLIENT_BASE_URL}/shop/paypal-return`,
                 cancel_url : `${process.env.CLIENT_BASE_URL}/shop/paypal-cancel`         
            },
            transactions :[
                {
                    item_list:  {
                        items : cartItems.map(item=>({
                            name: item.title,
                            sku : item.productId,
                           // price : item.price.toFixed(2),
                           price: Number(item.price).toFixed(2),   // ✅ safer if price is string/number

                            currency : 'USD',
                            quantity : item.quantity
                        }))
                    },amount: {
                        currency : 'USD',
                       // total : totalAmount.toFixed(2)
                       total : numericTotalAmount.toFixed(2)

                    },
                    description : 'description'
                }
            ]

        }

        paypal.payment.create(create_Payment_json,async(error,paymentInfo)=>{
            if(error ){
                console.log(error)

                return res.status(500).json({
                    success :false,
                    message : 'Error While creating paypal payment'
                })
            }else{
                const newlyCreatedOrder = new Order({
                    userId,cartItems,cartId,addressInfo,orderStatus,paymentMethod,paymentStatus,totalAmount,orderDate,orderUpdateDate,paymentId,payerId,
                })
                await newlyCreatedOrder.save();
                const approvalURL = paymentInfo.links.find(link => link.rel === 'approval_url')?.href
                res.status(201).json({
                    success :true,
                    approvalURL,
                    orderId :newlyCreatedOrder._id
                })
            }
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            success : false,
            message : 'Some error occured'
        })
    }
}








const capturePayment = async (req, res) => {
  try {
    console.log("capturePayment body:", req.body);   

    const { paymentId, payerId, orderId } = req.body;

    let order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";
    order.paymentId = paymentId;
    order.payerId = payerId;

    // STOCK LOOP (use the fixed version you already pasted)
    for (let item of order.cartItems) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found for id ${item.productId}`,
        });
      }

      if (product.totalStock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Not enough stock for product ${product.title}`,
        });
      }

      product.totalStock = product.totalStock - item.quantity;
      await product.save();
    }

    const getCartId = order.cartId;
    if (getCartId) {
      await Cart.findByIdAndDelete(getCartId);
    }

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order Confirmed",
      data: order,
    });
  } catch (e) {
    console.error("capturePayment error:", e);   // <-- add this
    return res.status(500).json({
      success: false,
      message: "Some error occured",
      error: e.message,
    });
  }
};








const getAllOrdersByUser= async(req,res)=>{
    try{
        const {userId}=req.params

        const orders = await Order.find({userId})

        if(!orders.length){
            return res.status(404).json({
                success : false,
                message : 'No orders found!'
            })
        }

        res.status(200).json({
            success : true ,
            data: orders 
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            success : false,
            message : " Some error Occured !"
        })
    }
}

const getOrderDetails = async(req,res)=>{
    try{
         
     const {id} = req.params;

     const order =await Order.findById(id)

     if (!order) {
        return res.status(401).json({
            success : false,
            message : " Order not found "
        })
        
     }
      res.status(200).json({
            success : true ,
            data: order
        })


    }catch(e){
        console.log(e);
        res.status(500).json({
            success : false,
            message : " Some error Occured !"
        })
    }
}

module.exports = {createOrder,capturePayment,getAllOrdersByUser,getOrderDetails}