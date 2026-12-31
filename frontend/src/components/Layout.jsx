import { Outlet } from 'react-router-dom'
import Header from './Header'
import EditBanner from './EditBanner'
import StepProgress from './StepProgress'
import { useForm } from '../context/FormContext'
import { useSyncAge } from '../hooks/useSyncAge'

const Layout = () => {
  const { isRestored } = useForm();
  useSyncAge();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
        {isRestored ? (
          <>
            <EditBanner />
            <StepProgress />
            <Outlet />
          </>
        ) : <p role="status">Loading your draft…</p>}
      </main>
    </div>
  )
}

export default Layout