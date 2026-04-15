import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import Redirector from './pages/Redirector'
import Layout from './components/Layout'
import Manage from './pages/Manage'

function App() {

   return (
      <BrowserRouter>
         <Routes>
            <Route element={<Layout />} >
               <Route path='/' element={<Home />} />
               <Route path='/manage' element={<Manage />} />
            </Route>

            <Route path='/:shortCode' element={<Redirector />} />
         </Routes>

      </BrowserRouter>
   )
}

export default App
