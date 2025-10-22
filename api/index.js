const express = require("express");
const cors = require("cors");
const os = require("os");
const http = require("http");
const productRoutes = require("../routes/products");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
server.on("request", (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
});

app.use("/api", productRoutes);

// Root route - helpful welcome message
app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'Ecommerce API is running',
    routes: [
      { method: 'GET', path: '/api/products' },
      { method: 'POST', path: '/api/products' }
    ]
  });
});

// 404 fallback for other routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

const PORT = process.env.PORT || 4000;

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try another port or stop the process using it.`);
    process.exit(1);
  }
  console.error('Server error:', err);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Platform: ${os.platform()}`);
  console.log(`CPU Cores: ${os.cpus().length}`);
});
