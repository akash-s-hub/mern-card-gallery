import { useId } from "react"

const inputClass = "w-full rounded border border-gray-300 bg-white px-3 py-2 focus:outline-2 focus:outline-blue-600 aria-[invalid=true]:border-red-500"

const Required = () => <span className="text-red-600" aria-hidden="true"> *</span>

const Error = ({ id, message }) =>
  message ? <p id={id} className="text-sm text-red-600">{message}</p> : null

// label + control + error, linked for screen readers
const Field = ({ label, required, error, children }) => {
  const id = useId()
  const errorId = `${id}-error`
  const a11y = {
    id,
    required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined
  }

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}{required && <Required />}
      </label>
      {children(a11y)}
      <Error id={errorId} message={error} />
    </div>
  )
}

export const TextField = ({ label, required, error, onChange, ...props }) => (
  <Field
    label={label}
    required={required}
    error={error}>
    {(a11y) => (
      <input
        className={inputClass}
        {...props}
        {...a11y}
        onChange={(e) => onChange?.(e.target.value)}
      />
    )}
  </Field>
)

export const FileField = ({ label, required, error, onChange, ...props }) => (
  <Field
    label={label}
    required={required}
    error={error}>
    {(a11y) => (
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className={inputClass}
        {...props}
        {...a11y}
        required={false}
        onChange={(e) => e.target.files[0] && onChange(e.target.files[0])}
      />
    )}
  </Field>
)

export const SelectField = ({ label, required, error, onChange, options, ...props }) => (
  <Field
    label={label}
    required={required}
    error={error}>
    {(a11y) => (
      <select
        className={inputClass}
        {...props}
        required={required}
        {...a11y}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()
            e.currentTarget.form.requestSubmit()
          }
        }}>
        <option value="">Select…</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    )}
  </Field>
)

export const TextAreaField = ({ label, required, error, onChange, value, max, ...props }) => (
  <Field
    label={label}
    required={required}
    error={error}>
    {(a11y) => (
      <>
        <textarea
          rows={4}
          className={inputClass}
          {...props}
          {...a11y}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <p
          className={`text-right text-sm ${value.length > max ? "text-red-600" : "text-gray-500"}`}>
          {value.length}/{max}
        </p>
      </>
    )}
  </Field>
)

export const RadioGroup = ({ label, name, required, error, options, value, onChange, onBlur }) => {
  const errorId = useId()

  return (
    <fieldset className="space-y-1" aria-describedby={error ? errorId : undefined}>
      <legend className="text-sm font-medium">{label}{required && <Required />}</legend>
      <div className="flex flex-wrap gap-4">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-2 capitalize">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              required={required}
              onChange={() => onChange(option)}
              onBlur={onBlur}
            />
            {option}
          </label>
        ))}
      </div>
      <Error id={errorId} message={error} />
    </fieldset>
  )
}

export const Checkbox = ({ label, name, checked, onChange }) => (
  <label className="flex items-center gap-2">
    <input type="checkbox" name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} />
    {label}
  </label>
)