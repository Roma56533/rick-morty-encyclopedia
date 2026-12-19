import { useId, useState } from 'react'
import { STATUS_OPTIONS } from '../constants'

export default function SearchBar({ initialName = '', status, onSearch, onStatusChange }) {
  const [value, setValue] = useState(initialName)
  const nameId = useId()
  const statusId = useId()

  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch(value.trim())
  }

  return (
    <form className="toolbar" role="search" onSubmit={handleSubmit}>
      <div className="field field--grow">
        <label htmlFor={nameId}>Пошук за ім’ям</label>
        <div className="search">
          <input
            id={nameId}
            type="search"
            value={value}
            placeholder="Наприклад, Rick"
            onChange={(event) => setValue(event.target.value)}
          />
          <button type="submit">Знайти</button>
        </div>
      </div>

      <div className="field">
        <label htmlFor={statusId}>Статус</label>
        <select
          id={statusId}
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </form>
  )
}
