const { sendOrderToQueue } = require("../services/orderService");

async function createOrder(req, res) {
  try {
    const order = req.body;

    if (!order.orderId || !order.amount) {
      return res.status(400).json({ error: "Invalid order data" });
    }

    await sendOrderToQueue(order);

    res.status(200).json({
      message: "Order sent to queue",
      data: order,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = {
  createOrder,
};