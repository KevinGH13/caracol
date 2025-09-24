import { Caracol } from "../../domain/entities/caracol";

export class GenerateMatrizUseCase {

  execute(size: number, includeDiagonals: boolean = false) {
    const caracol = new Caracol();

    caracol.buildMatriz(size);

    return includeDiagonals ? { matriz: caracol.returnRoute(), ...caracol.generateDiagonal() } : caracol.returnRoute();
  }
}