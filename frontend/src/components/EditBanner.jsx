import { startTransition, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import ConfirmDialog from "./ConfirmDialog"
import { useForm } from "../context/FormContext"

// shown on every form page while a saved card is being edited
const EditBanner = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { formData, editingId, resetForm } = useForm()
  const [asking, setAsking] = useState(false)

  if (!editingId || pathname === "/cards") return null

  const cancelEdit = () => {
    setAsking(false)
    navigate("/cards")
    startTransition(() => resetForm()) // same reason as in Preview
    toast("Edit cancelled")
  }

  return (
    <div className="mx-auto mb-4 flex max-w-md items-center justify-between gap-3 rounded border border-amber-300 bg-amber-50 p-3 text-sm">
      <p className="min-w-0 wrap-anywhere">
        Editing the card
      </p>
      <button type="button" onClick={() => setAsking(true)}
        className="shrink-0 font-medium text-red-700 hover:underline">
        Cancel edit
      </button>

      {asking && (
        <ConfirmDialog
          title="Cancel editing?"
          message="Your changes will be lost. The saved card will stay as it was."
          confirmLabel="Discard changes"
          onConfirm={cancelEdit}
          onCancel={() => setAsking(false)}
        />
      )}
    </div>
  )
}

export default EditBanner