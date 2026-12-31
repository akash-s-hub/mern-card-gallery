import { Link, useLocation } from "react-router-dom"
import { useForm } from "../context/FormContext"
import { firstIncompleteStep } from "../utils/validation"

const STEPS = [
  { path: "/step1", label: "Personal" },
  { path: "/step2", label: "About you" },
  { path: "/step3", label: "Contact" },
  { path: "/preview", label: "Preview" }
]

const StepProgress = () => {
  const { pathname } = useLocation()
  const { formData } = useForm()

  if (!STEPS.some((step) => step.path === pathname)) return null

  const incomplete = firstIncompleteStep(formData) ?? STEPS.length

  return (
    <nav aria-label="Form progress" className="mx-auto mb-6 max-w-md">
      <ol className="flex justify-between gap-2">
        {STEPS.map((step, index) => {
          const number = index + 1
          const current = step.path === pathname
          const done = number < incomplete
          const reachable = number <= incomplete

          const circle = current
            ? "bg-indigo-600 text-white"
            : done ? "bg-green-600 text-white" : "bg-gray-200 text-gray-600"

          const content = (
            <>
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${circle}`}>
                {done && !current ? "✓" : number}
              </span>
              <span className={`text-xs sm:text-sm ${current ? "font-semibold" : ""}`}>{step.label}</span>
            </>
          )

          return (
            <li key={step.path} className="flex-1">
              {reachable ? (
                <Link to={step.path} aria-current={current ? "step" : undefined}
                  className="flex flex-col items-center gap-1">
                  {content}
                </Link>
              ) : (
                <span aria-disabled="true" className="flex cursor-not-allowed flex-col items-center gap-1 text-gray-400">
                  {content}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default StepProgress