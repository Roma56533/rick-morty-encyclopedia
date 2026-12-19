import { formatStatus } from '../utils/formatStatus'

export default function CharacterCard({ character }) {
  const { name, image, status, species } = character
  const statusKey = String(status).toLowerCase()

  return (
    <article className="card">
      <img className="card__image" src={image} alt={name} loading="lazy" />
      <div className="card__body">
        <h2 className="card__name">{name}</h2>
        <p className="card__status">
          <span className={`status-dot status-dot--${statusKey}`} aria-hidden="true" />
          {formatStatus(status)}
        </p>
        <p className="card__species">{species}</p>
      </div>
    </article>
  )
}
