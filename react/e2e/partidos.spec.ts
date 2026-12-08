import { expect, test } from '@playwright/test'

const TOTAL_PARTIDOS = 12

test('HU-1 la portada muestra una tarjeta por partido con equipos, fecha y marcador', async ({ page }) => {
  await page.goto('/')

  const tarjetas = page.getByRole('region', { name: 'Partidos' }).getByRole('article')
  await expect(tarjetas).toHaveCount(TOTAL_PARTIDOS)
  await expect(tarjetas.first()).toContainText('Fecha 1')
  await expect(tarjetas.first().getByRole('listitem', { name: 'Camba Cuá FC' })).toContainText('2')
  await expect(tarjetas.first().getByRole('listitem', { name: 'River Plate' })).toContainText('1')
})

test('HU-2 la tarjeta marca quién ganó', async ({ page }) => {
  await page.goto('/')

  const primera = page.getByRole('region', { name: 'Partidos' }).getByRole('article').first()
  await expect(primera.getByRole('listitem', { name: 'Camba Cuá FC' })).toContainText('Ganó')
  await expect(primera.getByRole('listitem', { name: 'River Plate' })).not.toContainText('Ganó')
})
