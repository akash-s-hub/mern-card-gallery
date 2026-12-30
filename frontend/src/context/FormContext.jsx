import { createContext, useContext, useEffect, useState } from "react"
import { get, set, del } from "idb-keyval"
import toast from "react-hot-toast"

const DRAFT_KEY = "card-draft"
const PHOTO_KEY = "card-draft-photo"

const emptyForm = {
  fullname: "",
  email: "",
  country: "",
  phone: "",
  dob: "",
  age: "",
  gender: "",
  photo: null,
  photoUrl: "",
  bio: "",
  newsletter: false
}

// keep only the fields our form has (drops _id, createdAt, photoPublicId, etc.)
const pickFields = (source = {}) =>
  Object.fromEntries(
    Object.keys(emptyForm)
      .filter((key) => source[key] !== undefined && source[key] !== null)
      .map((key) => [key, source[key]])
  )

// read the text fields saved earlier
const readDraft = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY))
    if (saved) {
      return {
        formData: { ...emptyForm, ...pickFields(saved.formData), photo: null },
        editingId: saved.editingId ?? null
      }
    }
  } catch (error) {
    console.error("could not read the draft:", error)
  }
  return { formData: emptyForm, editingId: null }
}

// save or remove the selected photo in IndexedDB
const savePhoto = (photo) => {
  const task = photo ? set(PHOTO_KEY, photo) : del(PHOTO_KEY)
  task.catch((error) => {
    console.error("could not update the saved photo:", error)
    toast.error("Couldn't save the photo draft. Check the photo after a refresh.")
  })
}

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [draft] = useState(readDraft); // runs only on the first render
  const [formData, setFormData] = useState(draft.formData);
  const [editingId, setEditingId] = useState(draft.editingId);
  const [isRestored, setIsRestored] = useState(false);

  // IndexedDB is async, so the photo arrives a moment later
  useEffect(() => {
    get(PHOTO_KEY)
      .then((photo) => {
        if (photo) setFormData(prev => ({ ...prev, photo }))
      })
      .catch((error) => console.error("could not read the saved photo:", error))
      .finally(() => setIsRestored(true))
  }, [])

  // save text fields whenever they change
  useEffect(() => {
    try {
      if (formData === emptyForm && editingId === null) {
        localStorage.removeItem(DRAFT_KEY)
      } else {
        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({ formData: { ...formData, photo: null }, editingId })
        )
      }
    } catch (error) {
      console.error("could not save the draft:", error)
    }
  }, [formData, editingId])

  const updateFields = (fields) => {
    setFormData(prev => ({ ...prev, ...fields }));
    if ("photo" in fields) savePhoto(fields.photo);
  }

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    savePhoto(null);
  }

  const loadCardForEdit = (card) => {
    setFormData({
      ...emptyForm,
      ...pickFields(card),
      dob: card.dob ? card.dob.slice(0, 10) : "",
      photo: null
    })
    setEditingId(card._id);
    savePhoto(null); // a photo from an older draft must not go to this card
  }

  return (
    <FormContext.Provider value={{ formData, updateFields, resetForm, editingId, loadCardForEdit, isRestored }}>
      {children}
    </FormContext.Provider>
  )
}

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) throw new Error("useForm must be used within FormProvider")
  return context
}