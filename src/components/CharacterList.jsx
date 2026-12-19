import CharacterCard from './CharacterCard'

export default function CharacterList({ characters }) {
  return (
    <ul className="grid" aria-label="Персонажі">
      {characters.map((character) => (
        <li key={character.id} className="grid__item">
          <CharacterCard character={character} />
        </li>
      ))}
    </ul>
  )
}
