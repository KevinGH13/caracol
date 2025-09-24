import { Request, Response } from "express";
import { GenerateMatrizUseCase } from "../../application/useCases/generateMatrizUseCase";

export default class CaracolController {
  constructor(private generaMatrizUseCase: GenerateMatrizUseCase) { }

  public async generateMatriz(req: Request, res: Response): Promise<void> {
    try {
      const size = req.params.size;
      const includeDiagonals = req.params.diagonals === 'true';

      if (!size || isNaN(Number(size)) || Number(size) < 3 || Number(size) > 15) {
        res.status(400).json({ error: 'Size parameter must be a number between 3 and 15' });
      }

      const data = this.generaMatrizUseCase.execute(Number(size), includeDiagonals);

      res.status(200).json({ data });
    } catch (error) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

}