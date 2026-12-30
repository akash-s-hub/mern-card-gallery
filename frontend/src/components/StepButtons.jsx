import { useNavigate } from "react-router-dom"

const StepButtons = ({ back }) => {
  const navigate = useNavigate()

  return (
    <div className="flex justify-between">
      {back ? (
        <button type="button" onClick={() => navigate(back)} className="rounded border border-gray-300 px-4 py-2">
          Back
        </button>
      ) : <span />}
      <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">Next</button>
    </div>
  )
}

export default StepButtons