import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewEv from './components/ViewEv'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="view" element={<ViewEv />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
