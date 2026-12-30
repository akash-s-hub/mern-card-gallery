import { useNavigate } from "react-router-dom"
import { TextField, SelectField, TextAreaField, Checkbox } from "../components/FormFields"
import StepButtons from "../components/StepButtons"
import { useStepForm } from "../hooks/useStepForm"
import { MAX_BIO } from "../utils/validation"

const Step3 = () => {
  const navigate = useNavigate()
  const { formData, setValue, fieldProps, handleSubmit } = useStepForm(3)

  return (
    <form
      noValidate
      onSubmit={handleSubmit(() => navigate("/preview"))} className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">
        Step 3: Contact and preferences
      </h1>

      <TextField
        label="Phone"
        type="tel"
        required
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder="Telephone number"
        value={formData.phone}
        onChange={(value) => setValue("phone", value)}
        {...fieldProps("phone")}
      />

      <TextAreaField
        label="Bio"
        max={MAX_BIO}
        value={formData.bio}
        onChange={(value) => setValue("bio", value)}
        {...fieldProps("bio")}
      />

      <Checkbox
        label="Subscribe to the newsletter"
        name="newsletter"
        checked={formData.newsletter}
        onChange={(value) =>
          setValue("newsletter", value)}
      />

      <StepButtons back="/step2" />
    </form>
  )
}

export default Step3