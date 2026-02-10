
import { calcularNuevoMarcador } from './rules';

describe('calcularNuevoMarcador', () => {

  test('Escenario A: suma correctamente una canasta de +2 puntos', () => {
    const puntajeActual = 10;
    const puntosAnotados = 2;

    const resultado = calcularNuevoMarcador(puntajeActual, puntosAnotados);

    expect(resultado).toBe(12);
  });

  test('Escenario B: suma correctamente un triple de +3 puntos', () => {
    const puntajeActual = 10;
    const puntosAnotados = 3;

    const resultado = calcularNuevoMarcador(puntajeActual, puntosAnotados);

    expect(resultado).toBe(13);
  });

  test('Extra: el marcador arranca desde 0 si no hay puntos previos', () => {
    const resultado = calcularNuevoMarcador(0, 2);
    expect(resultado).toBe(2);
  });

  test('Extra: acumula correctamente varias anotaciones seguidas', () => {
    let marcador = 0;
    marcador = calcularNuevoMarcador(marcador, 3); // Triple
    marcador = calcularNuevoMarcador(marcador, 2); // Canasta
    marcador = calcularNuevoMarcador(marcador, 3); // Triple

    expect(marcador).toBe(8);
  });

});