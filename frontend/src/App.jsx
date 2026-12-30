import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { FormProvider } from "./context/FormContext"
import { Toaster } from 'react-hot-toast'

import Layout from "./components/Layout"
import Step1 from "./pages/Step1"
import Step2 from "./pages/Step2"
import Step3 from "./pages/Step3"
import Preview from "./pages/Preview"
import Cards from "./pages/Cards"
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <BrowserRouter>
      <FormProvider>
        <Toaster position="top-center" />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/step1" replace />} />
            <Route path="/step1" element={<Step1 />} />
            <Route path="/step2" element={<Step2 />} />
            <Route path="/step3" element={<Step3 />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/cards" element={<Cards />} />
            {/* any unknown URL */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </FormProvider>
    </BrowserRouter>
  )
}

export default App