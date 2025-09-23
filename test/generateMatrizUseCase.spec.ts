import { GenerateMatrizUseCase } from '../src/application/useCases/GenerateMatrizUseCase';
import { Caracol } from '../src/domain/entities/caracol';

jest.mock('../src/domain/entities/caracol');

describe('GenerateMatrizUseCase', () => {
  let generateMatrizUseCase: GenerateMatrizUseCase;

  beforeEach(() => {
    jest.clearAllMocks();
    generateMatrizUseCase = new GenerateMatrizUseCase();
  });

  it('Debe llamar el método de construir matriz con el tamaño dado', () => {
    const size = 5;
    const mockBuildMatriz = jest.fn();
    const mockReturnRoute = jest.fn().mockReturnValue([[1, 2, 3, 4, 5], [16, 17, 18, 19, 6], [15, 24, 25, 20, 7], [14, 23, 22, 21, 8], [13, 12, 11, 10, 9]]);

    (Caracol as jest.Mock).mockImplementation(function (this: any) {
      this.side = size;
      this.buildMatriz = mockBuildMatriz;
      this.returnRoute = mockReturnRoute;
    });

    generateMatrizUseCase.execute(size);

    expect(mockBuildMatriz).toHaveBeenCalledWith(size);
  });

  it('Debe retornar el resultado de la matriz', () => {
    const size = 5;
    const expectedRoute = [[[1, 2, 3, 4, 5], [16, 17, 18, 19, 6], [15, 24, 25, 20, 7], [14, 23, 22, 21, 8], [13, 12, 11, 10, 9]]];
    (Caracol as jest.Mock).mockImplementation(function (this: any) {
      this.side = size;
      this.buildMatriz = jest.fn();
      this.returnRoute = jest.fn().mockReturnValue(expectedRoute);
    });

    const result = generateMatrizUseCase.execute(size);

    expect(result).toBe(expectedRoute);
  });
});