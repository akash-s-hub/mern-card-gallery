import { useEffect } from "react"
import { Navigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useForm } from "../context/FormContext"
import { firstIncompleteStep } from "../utils/validation"

// page: 2 or 3 for a form step, 4 for the preview
const StepGuard = ({ page, children }) => {
  const { formData } = useForm()
  const incomplete = firstIncompleteStep(formData)
  const blocked = incomplete !== null && incomplete < page

  useEffect(() => {
    // the same id stops the toast from showing twice
    if (blocked) toast(`Please complete step ${incomplete} first`, { id: "step-guard" })
  }, [blocked, incomplete])

  return blocked ? <Navigate to={`/step${incomplete}`} replace /> : children
}

export default StepGuard