import { useNavigate } from "react-router-dom"

const StepButtons = ({ back }) => {
  const navigate = useNavigate()

  return (
    <div className="flex justify-between">
      {back ? (
        <button type="button" onClick={() => navigate(back)} className="btn btn-secondary" >
          Back
        </button>
      ) : <span />}
      <button type="submit" className="btn btn-secondary" >Next</button>
    </div>
  )
}

export default StepButtons