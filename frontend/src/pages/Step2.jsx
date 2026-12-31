import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { TextField, SelectField, RadioGroup } from "../components/FormFields"
import StepButtons from "../components/StepButtons"
import { useStepForm } from "../hooks/useStepForm"

const COUNTRIES = ["India", "United States", "United Kingdom", "Canada", "Australia"]

const Step2 = () => {
  const navigate = useNavigate()
  const { formData, setValue, fieldProps, handleSubmit } = useStepForm(2)
  const today = new Date().toLocaleDateString("en-CA") // YYYY-MM-DD
  // true while the user is still changing the date of birth
  const [typingDob, setTypingDob] = useState(false)
  const dobProps = fieldProps("dob")

  return (
    <form
      className="panel mx-auto max-w-md space-y-4"
      noValidate
      onSubmit={handleSubmit(() => navigate("/step3"))}
    >
      <h1 className="page-title">
        Step 2: More about you
      </h1>

      <div className="grid grid-cols-[minmax(0,4fr)_minmax(0,1fr)] items-start gap-3">
        <TextField
          label="Date of birth"
          type="date"
          required
          max={today}
          value={formData.dob}
          {...dobProps}
          error={typingDob ? "" : dobProps.error}
          onChange={(value) => {
            setTypingDob(true)
            setValue("dob", value)
          }}
          onBlur={(event) => {
            setTypingDob(false)
            dobProps.onBlur(event)
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") setTypingDob(false)
          }}
        />

        <TextField
          label="Age"
          type="number"
          required
          disabled
          value={typingDob || formData.age > 120 ? "" : formData.age}
          placeholder="Filled from date of birth"
          {...fieldProps("age")}
        />
      </div>

      <SelectField
        label="Country"
        required
        options={COUNTRIES}
        value={formData.country}
        onChange={(value) => setValue("country", value)}
        {...fieldProps("country")}
      />

      <RadioGroup
        label="Gender"
        required
        options={["male", "female", "other"]}
        value={formData.gender}
        onChange={(value) => setValue("gender", value)}
        {...fieldProps("gender")}
      />

      <StepButtons back="/step1" />
    </form>
  )
}

export default Step2