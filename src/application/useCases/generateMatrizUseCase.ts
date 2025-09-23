import { Caracol } from "../../domain/entities/caracol";

export class generateMatrizUseCase {
  private caracol: Caracol;

  constructor(size: number) {
    this.caracol = new Caracol(size);
  }

  execute() {
    this.caracol.buildMatriz(this.caracol.side);
    return this.caracol.returnRoute();
  }
}