import { Router } from "express";
import CaracolController from "../controller/CaracolController";

export default class CaracolRoute {
  constructor(private caracolController: CaracolController) { }

  routes(app: Router): void {
    app.use('/caracol', this.caracolController.generateMatriz);
  }
}