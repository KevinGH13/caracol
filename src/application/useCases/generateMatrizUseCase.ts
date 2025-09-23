import { Caracol } from "../../domain/entities/caracol";

export class GenerateMatrizUseCase {

  execute(size: number) {
    const caracol = new Caracol();

    caracol.buildMatriz(size);

    return caracol.returnRoute();
  }
}