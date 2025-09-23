import { Router } from "express";
import CaracolController from "../controller/CaracolController";

export function CaracolRoutes(caracolController: CaracolController, router: Router) {
  router.get('/:size', (req, res) => caracolController.generateMatriz(req, res));

  return router;
}