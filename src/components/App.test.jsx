import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { fetchCharacters } from '../api/characters'

vi.mock('../api/characters', () => ({
  fetchCharacters: vi.fn(),
}))

const makeCharacters = (count, prefix = 'Rick') =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `${prefix} ${i + 1}`,
    status: 'Alive',
    species: 'Human',
    image: `img-${i + 1}.png`,
  }))

const pageOf = (characters, pages = 3) => ({
  info: { count: characters.length * pages, pages, next: null, prev: null },
  characters,
})

const lastCallParams = () => fetchCharacters.mock.lastCall[0]

describe('App', () => {
  beforeEach(() => {
    fetchCharacters.mockReset()
    fetchCharacters.mockResolvedValue(pageOf(makeCharacters(3)))
  })

  it('показує індикатор завантаження, а потім картки', async () => {
    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent('Завантаження')

    const cards = await screen.findAllByRole('article')
    expect(cards).toHaveLength(3)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('пошук за кнопкою «Знайти» надсилає запит з ім’ям', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    fetchCharacters.mockResolvedValue(pageOf(makeCharacters(1, 'Morty'), 1))
    await user.type(screen.getByLabelText('Пошук за ім’ям'), 'morty')
    await user.click(screen.getByRole('button', { name: 'Знайти' }))

    expect(await screen.findByRole('heading', { name: 'Morty 1' })).toBeInTheDocument()
    expect(lastCallParams()).toEqual({ name: 'morty', status: 'all', page: 1 })
  })

  it('зміна фільтра оновлює список', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    fetchCharacters.mockResolvedValue(pageOf(makeCharacters(2, 'Dead'), 1))
    await user.selectOptions(screen.getByLabelText('Статус'), 'dead')

    expect(await screen.findByRole('heading', { name: 'Dead 2' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(lastCallParams()).toMatchObject({ status: 'dead', page: 1 })
  })

  it('«Назад» заблокована на першій сторінці, «Вперед» змінює сторінку', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    const nav = screen.getByRole('navigation', { name: 'Пагінація' })
    expect(within(nav).getByRole('button', { name: 'Назад' })).toBeDisabled()

    await user.click(within(nav).getByRole('button', { name: 'Вперед' }))

    expect(await screen.findByText('Сторінка 2 з 3')).toBeInTheDocument()
    expect(lastCallParams()).toMatchObject({ page: 2 })
    expect(screen.getByRole('button', { name: 'Назад' })).toBeEnabled()
  })

  it('порожній результат показує повідомлення', async () => {
    fetchCharacters.mockResolvedValue({
      info: { count: 0, pages: 0, next: null, prev: null },
      characters: [],
    })
    render(<App />)

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })

  it('помилка мережі показує alert, а «Повторити» повторює запит', async () => {
    const user = userEvent.setup()
    fetchCharacters.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    render(<App />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Не вдалося завантажити дані')
    expect(fetchCharacters).toHaveBeenCalledTimes(1)

    await user.click(within(alert).getByRole('button', { name: 'Повторити' }))

    expect(await screen.findAllByRole('article')).toHaveLength(3)
    expect(fetchCharacters).toHaveBeenCalledTimes(2)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
