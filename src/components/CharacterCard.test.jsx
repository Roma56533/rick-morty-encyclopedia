import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CharacterCard from './CharacterCard'

describe('CharacterCard', () => {
  it('показує фото, ім’я, статус українською та вид', () => {
    render(
      <CharacterCard
        character={{ id: 1, name: 'Rick Sanchez', status: 'Dead', species: 'Human', image: 'rick.png' }}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute('src', 'rick.png')
    expect(screen.getByText('Мертвий')).toBeInTheDocument()
    expect(screen.getByText('Human')).toBeInTheDocument()
  })
})
