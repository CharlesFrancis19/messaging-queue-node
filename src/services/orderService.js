const { getChannel } = require("../config/rabbitmq");

async function sendOrderToQueue(order) {
  const channel = getChannel();

  channel.sendToQueue(
    process.env.QUEUE_NAME,
    Buffer.from(JSON.stringify(order)),
    { persistent: true }
  );

  console.log("📤 Order queued:", order);
}

module.exports = {
  sendOrderToQueue,
};