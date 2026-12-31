import { assignVariant, hash, parseOverrides } from './experiments';

describe('pruebas A/B', () => {
  const variants = ['hablemos', 'cotiza'] as const;

  it('el mismo visitante ve siempre la misma versión', () => {
    const first = assignVariant('visitante-1', 'inicio-boton', variants);
    for (let i = 0; i < 20; i++) expect(assignVariant('visitante-1', 'inicio-boton', variants)).toBe(first);
  });

  it('reparte a los visitantes casi mitad y mitad', () => {
    let b = 0;
    for (let i = 0; i < 10_000; i++) if (assignVariant(`v-${i}`, 'inicio-boton', variants) === 'cotiza') b++;
    expect(b / 10_000).toBeGreaterThan(0.48);
    expect(b / 10_000).toBeLessThan(0.52);
  });

  it('cada prueba reparte por su cuenta', () => {
    let same = 0;
    for (let i = 0; i < 1000; i++) {
      if (assignVariant(`v-${i}`, 'prueba-a', variants) === assignVariant(`v-${i}`, 'prueba-b', variants)) same++;
    }
    expect(same).toBeGreaterThan(420);
    expect(same).toBeLessThan(580);
  });

  it('el hash es estable', () => {
    expect(hash('inicio-boton:abc')).toBe(hash('inicio-boton:abc'));
    expect(hash('a')).not.toBe(hash('b'));
  });

  it('?ab= fuerza una versión válida e ignora las que no existen', () => {
    expect(parseOverrides('inicio-boton:cotiza')).toEqual({ 'inicio-boton': 'cotiza' });
    expect(parseOverrides('inicio-boton:inventada,otra:x,constructor:y')).toEqual({});
    expect(parseOverrides('reset')).toEqual({});
    expect(parseOverrides(null)).toBeNull();
  });
});
