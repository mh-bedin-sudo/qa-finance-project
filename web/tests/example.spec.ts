import { test, expect } from '@playwright/test';

test('validar bloqueio de categoria sem descricao', async ({ page }) => {

  await page.goto('http://localhost:5173/categorias', {
    waitUntil: 'networkidle'
  });

  // clicar no botão adicionar categoria
  await page.getByRole('button', { name: /adicionar/i }).click();

  // selecionar finalidade
 await page.locator('select').selectOption({ label: 'Receita' });

  // salvar sem descrição
  await page.getByRole('button', { name: /salvar/i }).click();

  // validar mensagem de erro
  await expect(
    page.getByText(/Descrição é obrigatória/i)
  ).toBeVisible();

});

test('validar navegacao para tela de pessoas', async ({ page }) => {

  await page.goto('http://localhost:5173');

  await page.getByRole('link', { name: /pessoas/i }).click();

  await expect(
    page.getByRole('heading', { name: /pessoas/i })
  ).toBeVisible();

});

test('validar carregamento da tela de categorias', async ({ page }) => {

  await page.goto('http://localhost:5173/categorias');

  await expect(
    page.getByRole('heading', { name: /categorias/i })
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: /adicionar categoria/i })
  ).toBeVisible();

});