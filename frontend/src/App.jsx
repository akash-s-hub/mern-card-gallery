import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { FormProvider } from "./context/FormContext"
import { Toaster } from 'react-hot-toast'

import Layout from "./components/Layout"
import Step1 from "./pages/Step1"
import Step2 from "./pages/Step2"
import Step3 from "./pages/Step3"

const App = () => {
  return (
    <>
      <BrowserRouter>
        <FormProvider>
          <Toaster />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/step1" replace />} />
              <Route path="/step1" element={<Step1 />} />
              <Route path="/step2" element={<Step2 />} />
              <Route path="/step3" element={<Step3 />} />
            </Route>
          </Routes>
        </FormProvider>
      </BrowserRouter>
    </>
  )
}

export default App