import { useState } from "react"
import { useForm } from "../context/FormContext"
import { STEP_FIELDS, validateStep } from "../utils/validation"


export function useStepForm(step) {
  const { formData, updateFields } = useForm()
  const [touched, setTouched] = useState({})
  const errors = validateStep(step, formData)

  const touch = (name) => setTouched((prev) => ({ ...prev, [name]: true }))

  const VALIDATE_ON_PICK = ["photo", "gender"]
  const setValue = (name, value) => {
    updateFields({ [name]: value })
    if (VALIDATE_ON_PICK.includes(name)) touch(name)
  }

  const fieldProps = (name) => ({
    name,
    error: touched[name] ? errors[name] : "",
    onBlur: VALIDATE_ON_PICK.includes(name)
      ? undefined
      : (event) => {
        // if the field is still active, only the window lost focus (tab switch, date picker)
        if (document.activeElement !== event.target) touch(name)
      }
  })

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault()
    setTouched(Object.fromEntries(STEP_FIELDS[step].map((name) => [name, true])))

    const firstInvalid = Object.keys(errors)[0]
    if (!firstInvalid) return onValid()
    event.currentTarget.querySelector(`[name="${firstInvalid}"]`)?.focus()
  }

  return { formData, setValue, fieldProps, handleSubmit }
}