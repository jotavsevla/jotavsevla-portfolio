import { describe, expect, it } from 'vitest';
import en from './locales/en.json';
import pt from './locales/pt.json';

const ptProjects = pt.poc2.works.items;
const enProjects = en.poc2.works.items;

describe('catálogo de projetos', () => {
  it('mantém os mesmos projetos nos dois idiomas', () => {
    expect(enProjects.map((project) => project.code)).toEqual(
      ptProjects.map((project) => project.code),
    );
  });

  it('declara evidência, destaques e links explícitos em todos os projetos', () => {
    for (const project of [...ptProjects, ...enProjects]) {
      expect(project.source.length).toBeGreaterThan(0);
      expect(project.bullets.length).toBeGreaterThan(0);
      expect(project.links.length).toBeGreaterThan(0);

      for (const link of project.links) {
        expect(() => new URL(link.url)).not.toThrow();
        expect(link.url).toMatch(/^https:\/\//);
      }
    }
  });

  it('não fabrica um repositório público para o produto privado Água Viva OOP', () => {
    const aguaViva = ptProjects.find((project) => project.code === 'agua-viva-oop');

    expect(aguaViva).toBeDefined();
    expect(aguaViva?.links.map((link) => link.url)).not.toContain(
      'https://github.com/jotavsevla/agua-viva-oop',
    );
    expect(aguaViva?.links.map((link) => link.url)).toContain(
      'https://github.com/jotavsevla/aguaVIVA',
    );
  });
});
