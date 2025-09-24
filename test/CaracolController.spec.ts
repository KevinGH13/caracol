import { Request, Response } from "express";
import CaracolController from "../src/infraestructure/controller/CaracolController";
import { GenerateMatrizUseCase } from "../src/application/useCases/generateMatrizUseCase";

describe('CaracolController', () => {
  let generateMatrizUseCase: GenerateMatrizUseCase;
  let controller: CaracolController;
  let req: Partial<Request>;
  let res: Partial<Response>;

  beforeEach(() => {
    generateMatrizUseCase = {
      execute: jest.fn()
    } as unknown as GenerateMatrizUseCase;

    controller = new CaracolController(generateMatrizUseCase);

    req = {
      params: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  it('Debe retornar un código 400 si no es recibido el tamaño de la matriz', async () => {
    req.params = {};
    await controller.generateMatriz(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Size parameter must be a number between 3 and 15' });
  });

  it('Debe retornar un código 400 si el parametro recibido no es un número', async () => {
    req.params = { size: 'abc' };
    await controller.generateMatriz(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Size parameter must be a number between 3 and 15' });
  });

  it('Debe retornar un código 400 si el tamaño recibido es menor de 3', async () => {
    req.params = { size: '2' };
    await controller.generateMatriz(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Size parameter must be a number between 3 and 15' });
  });

  it('Debe retornar un código 400 si el tamaño recibido es mayor a 15', async () => {
    req.params = { size: '16' };
    await controller.generateMatriz(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Size parameter must be a number between 3 and 15' });
  });

  it('Debe returnar un código 200 si el tamaño de la matriz es válido', async () => {
    req.params = { size: '5' };
    const matrizMock = [[[1, 2, 3, 4, 5], [16, 17, 18, 19, 6], [15, 24, 25, 20, 7], [14, 23, 22, 21, 8], [13, 12, 11, 10, 9]]];
    (generateMatrizUseCase.execute as jest.Mock).mockReturnValue(matrizMock);

    await controller.generateMatriz(req as Request, res as Response);

    expect(generateMatrizUseCase.execute).toHaveBeenCalledWith(5, false);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ data: matrizMock });
  });

  it('Debe retornar un código 200 y las diagonales si el parámetro diagonals es true', async () => {
    req.params = { size: '5', diagonals: 'true' };
    const matrizConDiagonalesMock = {
      matriz: [[[1, 2, 3, 4, 5], [16, 17, 18, 19, 6], [15, 24, 25, 20, 7], [14, 23, 22, 21, 8], [13, 12, 11, 10, 9]]],
      diagonal: [1, 17, 25, 21, 9],
      diagonalInversa: [5, 19, 25, 23, 13]
    };
    (generateMatrizUseCase.execute as jest.Mock).mockReturnValue(matrizConDiagonalesMock);

    await controller.generateMatriz(req as Request, res as Response);

    expect(generateMatrizUseCase.execute).toHaveBeenCalledWith(5, true);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ data: matrizConDiagonalesMock });
  });

  it('Debe retornar un código 500 si se lanza alguna excepción', async () => {
    req.params = { size: '5' };
    (generateMatrizUseCase.execute as jest.Mock).mockImplementation(() => { throw new Error('error'); });

    await controller.generateMatriz(req as Request, res as Response);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Internal Server Error' });
  });
});