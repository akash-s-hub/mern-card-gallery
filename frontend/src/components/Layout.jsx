import { Outlet, useLocation } from 'react-router-dom'
import { useForm } from '../context/FormContext';
import { useEffect } from 'react';
import Header from './Header'
import Sidebar from './Sidebar'

const Layout = () => {
  const { pathname } = useLocation();
  const { resetForm } = useForm();

  useEffect(() => {
    if (!pathname.startsWith('/step')) resetForm()
  }, [pathname])

  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <div className='flex flex-1'>
        <Sidebar />
        <main className='flex-1 p-6'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
