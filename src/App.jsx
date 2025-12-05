import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes , Route } from 'react-router-dom';
import Profile from './users/pages/Profile';
import Home from './users/pages/Home';
import Auth from './pages/Auth';
import AllBooks from './users/pages/AllBooks';
import ViewBooks from './users/pages/ViewBook';
import Careers from './users/pages/Careers';
import Contacts from './users/pages/Contact';
import PageNotFound from './pages/PageNotFound';
import Preloader from './components/Preloader';
import Admin from './admin/pages/AdminHome';
import AdminBooks from './admin/pages/AdminBooks';
import AdminCareers from './admin/pages/AdminCareers';
import AdminSettings from './admin/pages/Adminsettings';



function App() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
    setTimeout(()=>{
      setIsLoading(true);
    },3000)
  },[])

  return (
    <>
    <Routes>
      <Route path="/" element={isLoading?<Home/>:<Preloader />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth register/>} />
      <Route path="/books" element={<AllBooks />} />
      <Route path="/viewbook/:id" element={<ViewBooks />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/contact" element={<Contacts />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<PageNotFound />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin/books" element={<AdminBooks />} />
      <Route path="/admin/careers" element={<AdminCareers />} />
      <Route path="/admin/settings" element={<AdminSettings />} />
    </Routes>
      

    </>
  )
}

export default App
