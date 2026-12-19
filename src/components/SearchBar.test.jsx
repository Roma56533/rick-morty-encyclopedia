import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import SearchBar from './SearchBar'

const setup = () => {
  const props = { status: 'all', onSearch: vi.fn(), onStatusChange: vi.fn() }
  render(<SearchBar {...props} />)
  return { user: userEvent.setup(), ...props }
}

describe('SearchBar', () => {
  it('надсилає пошук після натискання Enter', async () => {
    const { user, onSearch } = setup()

    await user.type(screen.getByLabelText('Пошук за ім’ям'), '  morty {Enter}')

    expect(onSearch).toHaveBeenCalledWith('morty')
  })

  it('повідомляє про зміну статусу', async () => {
    const { user, onStatusChange } = setup()

    await user.selectOptions(screen.getByLabelText('Статус'), 'Мертві')

    expect(onStatusChange).toHaveBeenCalledWith('dead')
  })
})
