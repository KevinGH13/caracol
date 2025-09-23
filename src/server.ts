import express from 'express';
import CaracolController from './infraestructure/controller/CaracolController';
import { GenerateMatrizUseCase } from './application/useCases/generateMatrizUseCase';
import { CaracolRoutes } from './infraestructure/routes/CaracolRoute';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());


  const generaMatrizUseCase = new GenerateMatrizUseCase();
  const caracolController = new CaracolController(generaMatrizUseCase);

  app.use('/caracol', CaracolRoutes(caracolController, express.Router()));


  const server = app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });

  return server;
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});