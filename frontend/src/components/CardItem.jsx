const CardItem = ({ card, onEdit, onDelete }) => (
  <li className="flex flex-col rounded-lg border border-gray-200 bg-white p-4">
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
        ["Age", card.age],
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
        className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100">
        Edit<span className="sr-only"> {card.fullname}</span>
      </button>
      <button type="button" onClick={() => onDelete(card)}
        className="rounded border border-red-300 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50">
        Delete<span className="sr-only"> {card.fullname}</span>
      </button>
    </div>
  </li>
)

export default CardItem