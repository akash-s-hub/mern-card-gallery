import { ageFromDob } from "../utils/validation"

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  })

const CardItem = ({ card, onEdit, onDelete }) => (
  <li className="panel flex flex-col transition-shadow hover:shadow-md">
    <div className="flex items-center gap-3">
      <img src={card.photoUrl} alt={`Photo of ${card.fullname}`}
        className="h-16 w-16 shrink-0 rounded-full border border-gray-200 object-cover" />
      <div className="min-w-0">
        <h2 className="truncate font-semibold">{card.fullname}</h2>
        <p className="truncate text-sm text-gray-600">{card.email}</p>
      </div>
    </div>

    <dl className="mt-3 space-y-1 text-sm">
      {[
        ["Phone", card.phone],
        ["DoB", formatDate(card.dob)],
        ["Age", ageFromDob(card.dob.slice(0, 10))],
        ["Gender", card.gender],
        ["Country", card.country],
        ["Newsletter", card.newsletter ? "Subscribed" : "Not subscribed"]
      ].map(([label, value]) => (
        <div key={label} className="flex justify-between gap-2">
          <dt className="text-gray-500">{label}</dt>
          <dd className={label === "Gender" ? "capitalize" : ""}>{value}</dd>
        </div>
      ))}
    </dl>

    {card.bio && (
      <p className="mt-3 line-clamp-3 text-sm whitespace-pre-wrap wrap-anywhere">{card.bio}</p>
    )}

    <div className="mt-auto flex justify-end gap-2 pt-3">
      <button type="button" onClick={() => onEdit(card)}
        className="btn btn-secondary">
        Edit<span className="sr-only"> {card.fullname}</span>
      </button>
      <button type="button" onClick={() => onDelete(card)}
        className="btn btn-danger-outline">
        Delete<span className="sr-only"> {card.fullname}</span>
      </button>
    </div>
  </li>
)

export default CardItem