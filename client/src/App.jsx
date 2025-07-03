import React from 'react'
import './App.css';
import { Routes,Route } from 'react-router-dom';
import Login from '../src/Components/Authentication/Login'
import LandingPage from './Components/LandingPage/LandingPage';
import Register from './Components/Authentication/Register';
import Client_Dashboard from './Components/Dashboard/Client_Dashboard';
import Dashboard from './Components/Dashboard/Pages/Dashboard';
import Shop from './Components/Dashboard/Pages/Shop';
import { useContext } from 'react';
import { AppContext } from '../Context/Global_Context';
const App = () => {

  return (
  <>
  <Routes>
      <Route path='/' element={<LandingPage/>}/>
    <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/uadmin' element={<Client_Dashboard/>}>
        <Route path='dashboard' element={<Dashboard/>}/>
        <Route path='My-Shop' element={<Shop/>}/>
      </Route>
  </Routes>
  </>
  )
}

export default App;