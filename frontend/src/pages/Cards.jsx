import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import CardItem from "../components/CardItem"
import ConfirmDialog from "../components/ConfirmDialog"
import { deleteCard, getCards } from "../api/cards"
import { useForm } from "../context/FormContext"
import { getErrorMessage } from "../utils/getErrorMessage"

const Cards = () => {
  const navigate = useNavigate()
  const { formData, editingId, resetForm, loadCardForEdit } = useForm()
  // { card } = wants to edit it, { card: null } = wants to create, null = no question open
  const [replacing, setReplacing] = useState(null)
  const [cards, setCards] = useState(null) // null = not loaded yet
  const [error, setError] = useState("")
  const [attempt, setAttempt] = useState(0) // changing it loads the cards again
  const [selected, setSelected] = useState(null) // card waiting for delete confirmation
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let ignore = false // don't use a reply that arrives after we left the page
    getCards()
      .then((data) => { if (!ignore) setCards(data.cards) })
      .catch((err) => { if (!ignore) setError(getErrorMessage(err)) })
    return () => { ignore = true }
  }, [attempt])

  const retry = () => {
    setError("")
    setAttempt((n) => n + 1)
  }

  const removeFromList = (id) => {
    setCards((prev) => prev.filter((card) => card._id !== id))
    if (id === editingId) resetForm() // we can't update a card that is gone
  }

  // true if the form holds anything that would be lost
  const hasDraft = editingId !== null || Object.values(formData).some(Boolean)

  const openForm = (card) => {
    if (card) loadCardForEdit(card)
    else resetForm()
    navigate("/step1")
  }

  const handleCreate = () => {
    if (hasDraft) setReplacing({ card: null })
    else navigate("/step1")
  }

  const handleEdit = (card) => {
    if (card._id === editingId) navigate("/step1") // continue the same edit
    else if (hasDraft) setReplacing({ card })
    else openForm(card)
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteCard(selected._id)
      removeFromList(selected._id)
      toast.success("Card deleted")
      setSelected(null)
    } catch (err) {
      if (err.response?.status === 404) { // already deleted somewhere else
        removeFromList(selected._id)
        setSelected(null)
      }
      toast.error(getErrorMessage(err))
    } finally {
      setDeleting(false)
    }
  }

  const createButton = (
    <button type="button" onClick={handleCreate}
      className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white">
      Create card
    </button>
  )

  let content
  if (error) {
    content = (
      <div role="alert" className="rounded border border-red-300 bg-red-50 p-6 text-center">
        <p className="text-red-700">{error}</p>
        <button type="button" onClick={retry}
          className="mt-3 rounded border border-red-300 bg-white px-4 py-2">
          Retry
        </button>
      </div>
    )
  } else if (cards === null) {
    content = (
      <div role="status" className="py-12 text-center text-gray-600">
        <span aria-hidden="true"
          className="mx-auto mb-3 block h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        Loading cards… This can take up to a minute if the server was asleep.
      </div>
    )
  } else if (cards.length === 0) {
    content = (
      <div className="rounded border border-dashed border-gray-300 p-10 text-center">
        <p className="mb-4 text-gray-600">No cards saved yet.</p>
        {createButton}
      </div>
    )
  } else {
    content = (
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => <CardItem key={card._id} card={card} onEdit={handleEdit} onDelete={setSelected} />)}
      </ul>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Saved cards</h1>
        {cards?.length > 0 && createButton}
      </div>

      {content}

      {selected && (
        <ConfirmDialog
          title="Delete this card?"
          message={`The selected card will be removed permanently.`}
          confirmLabel="Delete"
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => setSelected(null)}
        />
      )}

      {replacing && (
        <ConfirmDialog
          title="Discard your unsaved draft?"
          message="The details you entered in the form and haven't saved will be lost. To keep them, press Cancel and open Card form."
          confirmLabel="Discard draft"
          onConfirm={() => openForm(replacing.card)}
          onCancel={() => setReplacing(null)}
        />
      )}
    </div>
  )
}

export default Cards