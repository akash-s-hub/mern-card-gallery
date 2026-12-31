import { startTransition, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import PhotoPreview from "../components/PhotoPreview"
import { createCard, updateCard } from "../api/cards"
import { useForm } from "../context/FormContext"
import { getErrorMessage } from "../utils/getErrorMessage"

// field names must match what the backend reads
const TEXT_FIELDS = ["fullname", "email", "dob", "country", "gender", "phone", "bio", "newsletter"]

const buildCardData = (formData) => {
  const data = new FormData()
  TEXT_FIELDS.forEach((name) => data.append(name, formData[name]))
  if (formData.photo) data.append("photo", formData.photo)
  return data // age is not sent, the backend works it out from dob
}

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  })

// one block per form step, with its own Edit link
const Section = ({ title, to, disabled, rows, errors }) => (
  <section className="rounded border border-gray-200 bg-white p-4">
    <div className="mb-2 flex items-center justify-between">
      <h2 className="font-semibold">{title}</h2>
      {!disabled && (
        <Link to={to} className="text-sm font-medium text-blue-600 hover:underline">
          Edit<span className="sr-only"> {title}</span>
        </Link>
      )}
    </div>
    <dl className="space-y-2">
      {rows.map(([name, label, value]) => (
        <div key={name} className="grid grid-cols-3 gap-2 text-sm">
          <dt className="text-gray-500">{label}</dt>
          <dd className="col-span-2 whitespace-pre-wrap wrap-anywhere">
            {value}
            {errors[name] && <p className="text-red-600">{errors[name]}</p>}
          </dd>
        </div>
      ))}
    </dl>
  </section>
)

const Preview = () => {
  const navigate = useNavigate()
  const { formData, editingId, resetForm } = useForm()
  const [saving, setSaving] = useState(false)
  const [failure, setFailure] = useState(null) // { message, errors }

  const handleConfirm = async () => {
    setSaving(true)
    setFailure(null)
    try {
      const data = buildCardData(formData)
      await (editingId ? updateCard(editingId, data) : createCard(data))
      toast.success(editingId ? "Card updated" : "Card saved")
      navigate("/cards")
      // same kind of update as navigate, so the route guard never sees an empty form
      startTransition(() => resetForm())
    } catch (error) {
      const message = getErrorMessage(error)
      setFailure({ message, errors: error.response?.data?.errors ?? {} })
      toast.error(message)
      setSaving(false)
    }
  }

  const errors = failure?.errors ?? {}
  const shared = { disabled: saving, errors }

  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">{editingId ? "Preview your changes" : "Preview your card"}</h1>
      <p className="text-sm text-gray-600">Check your details. Nothing is saved until you confirm.</p>

      <Section title="Personal details" to="/step1" {...shared} rows={[
        ["photo", "Photo", <PhotoPreview photo={formData.photo} photoUrl={formData.photoUrl} />],
        ["fullname", "Full name", formData.fullname],
        ["email", "Email", formData.email]
      ]} />

      <Section title="More about you" to="/step2" {...shared} rows={[
        ["dob", "Date of birth", formatDate(formData.dob)],
        ["age", "Age", formData.age],
        ["country", "Country", formData.country],
        ["gender", "Gender", <span className="capitalize">{formData.gender}</span>]
      ]} />

      <Section title="Contact and preferences" to="/step3" {...shared} rows={[
        ["phone", "Phone", formData.phone],
        ["bio", "Bio", formData.bio || "Not added"],
        ["newsletter", "Newsletter", formData.newsletter ? "Subscribed" : "Not subscribed"]
      ]} />

      {failure && (
        <p role="alert" className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {failure.message}
        </p>
      )}

      <div className="flex justify-between">
        <button type="button" onClick={() => navigate("/step3")} disabled={saving}
          className="rounded border border-gray-300 px-4 py-2 disabled:opacity-50">
          Back
        </button>
        <button type="button" onClick={handleConfirm} disabled={saving}
          className="flex items-center gap-2 rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-70">
          {saving && (
            <span aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          )}
          {saving ? "Saving…" : failure ? "Try again" : editingId ? "Confirm and update" : "Confirm and save"}
        </button>
      </div>
      {saving && (
        <p role="status" className="text-right text-sm text-gray-600">
          This can take up to a minute if the server was asleep.
        </p>
      )}
    </div>
  )
}

export default Preview