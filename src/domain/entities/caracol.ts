export class Caracol {
  readonly matriz: number[][] = [];
  constructor(public readonly side: number) {
  }

  buildMatriz(size: number) {
    let num = 1;
    const matriz = Array.from({ length: size }, () => Array(size).fill(0));
    let top = 0, bottom = size - 1, left = 0, right = size - 1;

    while (top <= bottom && left <= right) {
      for (let i = left; i <= right; i++) matriz[top]![i] = num++;
      top++;
      for (let i = top; i <= bottom; i++) matriz[i]![right] = num++;
      right--;
      if (top <= bottom) {
        for (let i = right; i >= left; i--) matriz[bottom]![i] = num++;
        bottom--;
      }
      if (left <= right) {
        for (let i = bottom; i >= top; i--) matriz[i]![left] = num++;
        left++;
      }
    }
    this.matriz.length = 0;
    this.matriz.push(...matriz);
  }

  generateDiagonal() {
    const diagonal: number[] = [];
    for (let i = 0; i < this.matriz.length; i++) {
      if (this.matriz[i] !== undefined && this.matriz[i]![i] !== undefined) {
        diagonal.push(this.matriz[i]![i]!);
      }
    }
    return diagonal;
  }

  returnRoute() {
    return JSON.stringify(this.matriz);
  }
}