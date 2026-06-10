import React from 'react'
import {Routes, Route, Navigate} from 'react-router-dom'
import TourDetail from '../pages/TourDetail';
import Home from '../pages/Home';
import Tours from '../pages/Tours';
import Login from '../pages/Login';
import Register from '../pages/Register';
import SearchResultsList from '../pages/SearchResultsList';
import Thankyou from '../pages/Thankyou';
import About from '../pages/About'
import Contact from '../pages/Contact';

const Routers = () => {
  return (
    <Routes>
        <Route path='/' element={<Navigate to='/home' />} />
        <Route path='/home' element={<Home/>} />
        <Route path='/tours/:id' element={<TourDetail/>} />
        <Route path='/tours' element={<Tours/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/thank-you' element={<Thankyou/>} />
        <Route path='/tours/search' element={<SearchResultsList/>} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
    </Routes>
  )
}

export default Routers