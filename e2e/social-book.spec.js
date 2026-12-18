import { test, expect } from '@playwright/test';

test('создание, редактирование, комментарии, удаление и сохранение после перезагрузки', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole('article')).toHaveCount(2);
  await expect(page.getByText('Количество комментарий - 2')).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('initial.png'), fullPage: true });
  const composer = page.getByRole('form', { name: 'Создание нового поста' });
  await composer.getByRole('textbox').fill('Проверочный пост');
  await composer.getByRole('button', { name: 'Добавить' }).click();
  const card = page.getByRole('article').filter({ hasText: 'Проверочный пост' });
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Изменить' }).click();
  const dialog = page.getByRole('dialog', { name: 'Изменение поста' });
  await expect(dialog).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('modal.png'), fullPage: true });
  await dialog.getByRole('textbox').fill('Редактирование отменено');
  await dialog.getByRole('button', { name: 'Закрыть' }).click();
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Изменить' }).click();
  await dialog.getByRole('textbox').fill('Изменённый пост');
  await dialog.getByRole('button', { name: 'Подтвердить' }).click();
  const edited = page.getByRole('article').filter({ hasText: 'Изменённый пост' });
  await expect(edited).toBeVisible();
  await edited.getByRole('button', { name: 'Комментарии' }).click();
  await edited.getByRole('textbox', { name: 'Новый комментарий' }).fill('Первый тестовый комментарий');
  await edited.getByRole('button', { name: 'Добавить' }).click();
  await expect(edited.getByText('Первый тестовый комментарий')).toBeVisible();
  await edited.getByRole('button', { name: 'Спрятать' }).click();
  await expect(edited.getByText('Количество комментарий - 1')).toBeVisible();
  await page.reload();
  await expect(edited.getByText('Количество комментарий - 1')).toBeVisible();
  await edited.getByRole('button', { name: 'Комментарии' }).click();
  await edited.getByRole('button', { name: /Удалить комментарий: Первый тестовый/ }).click();
  await expect(edited.getByText('Комментариев пока нет.')).toBeVisible();
  await edited.getByRole('button', { name: 'Спрятать' }).click();
  await expect(edited.getByText('Количество комментарий - 0')).toBeVisible();
  await edited.getByRole('button', { name: 'Удалить', exact: true }).click();
  await expect(edited).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('редактирование демонстрационного поста и проверка отображения модального окна', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole('button', {name:'Изменить'}).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.screenshot({path:testInfo.outputPath('design-modal.png'), fullPage:true});
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('отзывчивая верстка без горизонтальной прокрутки', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 390, 600, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content, 'ширина ' + width).toBeLessThanOrEqual(dimensions.viewport);
    await expect(page.getByRole('form', { name: 'Создание нового поста' })).toBeVisible();
  }
});
