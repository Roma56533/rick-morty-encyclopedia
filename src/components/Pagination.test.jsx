import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Pagination from './Pagination'

describe('Pagination', () => {
  it('блокує «Вперед» на останній сторінці та викликає перехід назад', async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    render(<Pagination page={3} totalPages={3} onPageChange={onPageChange} />)

    expect(screen.getByRole('button', { name: 'Вперед' })).toBeDisabled()
    expect(screen.getByText('Сторінка 3 з 3')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Назад' }))
    expect(onPageChange).toHaveBeenCalledWith(2)
  })
})
