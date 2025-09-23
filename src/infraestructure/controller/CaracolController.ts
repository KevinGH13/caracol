import { generateMatrizUseCase } from "../../application/useCases/generateMatrizUseCase";
import { Request, Response } from "express";


export default class CaracolController {
  constructor(private generaMatrizUseCase: generateMatrizUseCase) { }

  public async generateMatriz(req: Request, res: Response): Promise<void> {
    try {
      const size = req.params.size;

      if (!size || isNaN(Number(size)) || Number(size) < 3 || Number(size) > 15) {
        res.status(400).json({ error: 'Size parameter must be a number between 3 and 15' });
      }
      const matriz = this.generaMatrizUseCase.execute();
      res.status(200).json({ data: matriz });
    } catch (error) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

}