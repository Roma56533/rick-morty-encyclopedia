import { useState } from 'react'
import CharacterList from './components/CharacterList'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'
import { useCharacters } from './hooks/useCharacters'

const INITIAL_QUERY = { name: '', status: 'all', page: 1 }

export default function App() {
  const [query, setQuery] = useState(INITIAL_QUERY)
  const { status, characters, info, retry } = useCharacters(query)

  const handleSearch = (name) => setQuery((prev) => ({ ...prev, name, page: 1 }))
  const handleStatusChange = (value) =>
    setQuery((prev) => ({ ...prev, status: value, page: 1 }))
  const handlePageChange = (page) => setQuery((prev) => ({ ...prev, page }))

  return (
    <div className="app">
      <header className="header">
        <h1>Енциклопедія персонажів</h1>
        <p className="header__subtitle">Верховна рада України</p>
      </header>

      <SearchBar
        initialName={query.name}
        status={query.status}
        onSearch={handleSearch}
        onStatusChange={handleStatusChange}
      />

      <main className="content">
        {status === 'loading' && (
          <p className="message" role="status">
            Завантаження…
          </p>
        )}

        {status === 'error' && (
          <div className="message message--error" role="alert">
            <p>Не вдалося завантажити дані. Перевірте з’єднання.</p>
            <button type="button" onClick={retry}>
              Повторити
            </button>
          </div>
        )}

        {status === 'success' && characters.length === 0 && (
          <p className="message">Нічого не знайдено</p>
        )}

        {status === 'success' && characters.length > 0 && (
          <>
            <p className="summary">Знайдено: {info.count}</p>
            <CharacterList characters={characters} />
            <Pagination
              page={query.page}
              totalPages={info.pages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  )
}
