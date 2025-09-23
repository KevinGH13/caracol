import express from 'express';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // app.use('/caracol');


  const server = app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });

  return server;
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});