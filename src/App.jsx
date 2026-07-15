import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddEv from './components/AddEv'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AddEv />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
