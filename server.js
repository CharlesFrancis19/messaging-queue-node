require("dotenv").config();

const app = require("./src/app");
const { connectRabbitMQ } = require("./src/config/rabbitmq");

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectRabbitMQ();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
  }
}

startServer();