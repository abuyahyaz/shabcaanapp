import React from 'react';
import { BrowserRouter, NavLink, Routes, Route, Navigate } from 'react-router-dom';
import './app.css';
import Login from './pages/login';
import Register from './pages/register';
import Dashboard from './pages/dashboard';
import Template from './components/Layout';


function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route path="/" element={<Template />}>
          <Route index element={<Navigate to="/dashboard" />}/>
          <Route path='/dashboard' element={<Dashboard />} />
        </Route>
      </Routes>

    </BrowserRouter>
  );

}

export default App;