const amqp = require("amqplib");

let channel;

async function connectRabbitMQ() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();

  await channel.assertQueue(process.env.QUEUE_NAME, {
    durable: true,
  });

  console.log("✅ RabbitMQ connected");
}

function getChannel() {
  if (!channel) throw new Error("RabbitMQ not connected");
  return channel;
}

module.exports = {
  connectRabbitMQ,
  getChannel,
};