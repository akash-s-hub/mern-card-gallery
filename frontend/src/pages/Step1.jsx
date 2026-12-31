import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { TextField, FileField } from "../components/FormFields"
import PhotoPreview from "../components/PhotoPreview"
import StepButtons from "../components/StepButtons"
import { useStepForm } from "../hooks/useStepForm"

const Step1 = () => {
  const navigate = useNavigate()
  const { formData, setValue, fieldProps, handleSubmit } = useStepForm(1)
  // changing the key gives us a fresh, empty file input
  const [fileKey, setFileKey] = useState(0)

  const removePhoto = () => {
    setValue("photo", null) // also deletes it from IndexedDB
    setFileKey((key) => key + 1)
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(() => navigate("/step2"))}
      className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">
        Step 1: Personal details
      </h1>

      <TextField
        placeholder="Enter your full name"
        label="Full name"
        required
        autoComplete="name"
        value={formData.fullname}
        onChange={(value) => setValue("fullname", value)}
        {...fieldProps("fullname")}
      />

      <TextField
        placeholder="Enter your email"
        label="Email"
        type="email"
        required
        autoComplete="email"
        value={formData.email}
        onChange={(value) => setValue("email", value)}
        {...fieldProps("email")}
      />

      <FileField
        key={fileKey}
        label={formData.photo || formData.photoUrl ? "Change photo" : "Photo"}
        required
        onChange={(file) => setValue("photo", file)}
        {...fieldProps("photo")}
      />
      <PhotoPreview photo={formData.photo} photoUrl={formData.photoUrl} onRemove={formData.photo ? removePhoto : undefined} />
      <StepButtons />
    </form>
  )
}

export default Step1