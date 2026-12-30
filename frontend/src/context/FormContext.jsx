import { createContext, useContext, useState } from "react"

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

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const updateFields = (fields) => {
    setFormData(prev => ({ ...prev, ...fields }));
  }

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  }

  const loadCardForEdit = (card) => {
    setFormData({
      ...emptyForm,
      ...card,
      dob: card.dob ? card.dob.slice(0, 10) : "",
      photo: null
    })
    setEditingId(card._id);
  }

  return (
    <FormContext.Provider value={{ formData, updateFields, resetForm, editingId, loadCardForEdit }}>
      {children}
    </FormContext.Provider>
  )
}

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) throw new Error("useForm must be used within FormProvider")
  return context
}