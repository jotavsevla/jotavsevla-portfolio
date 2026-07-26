import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('portfolio_lang') === null) {
      localStorage.setItem('portfolio_lang', 'pt');
    }
  });
});

test('apresenta os projetos como evidências e abre links públicos válidos', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: /João Victor Araújo/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Projetos em destaque' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Água Viva OOP' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Retinopatia Diabética — IC' })).toBeVisible();

  const aguaVivaDetails = page.getByRole('button', { name: 'Ver detalhes: Água Viva OOP' });
  await aguaVivaDetails.click();

  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText('Produto atual privado · protótipo público relacionado')).toBeVisible();
  await expect(page.getByRole('link', { name: /Protótipo público no GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/jotavsevla/aguaVIVA',
  );
  await expect(page.getByRole('link', { name: /Demo do protótipo/ })).toHaveAttribute(
    'href',
    'https://agua-viva.vercel.app',
  );

  await expect(page.locator('a[href="https://github.com/jotavsevla/agua-viva-oop"]')).toHaveCount(0);
});

test('troca o idioma e preserva a preferência', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Toggle language' }).click();
  await expect(page.getByRole('heading', { name: 'Selected Works' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Selected Works' })).toBeVisible();
});

test('expõe metadados canônicos e dados estruturados', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://portfolio.jvapa.com.br/',
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    'https://portfolio.jvapa.com.br/',
  );

  const structuredData = await page.locator('script[type="application/ld+json"]').textContent();
  expect(structuredData).toContain('"@type": "Person"');
  expect(structuredData).toContain('"@type": "ItemList"');
});
