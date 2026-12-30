import { useEffect } from "react"
import { useForm } from "../context/FormContext"
import { ageFromDob } from "../utils/validation"

export function useSyncAge() {
  const { formData, updateFields } = useForm()
  const expected = ageFromDob(formData.dob)

  useEffect(() => {
    if (formData.age !== expected) updateFields({ age: expected })
  }, [formData.age, expected, updateFields])
}