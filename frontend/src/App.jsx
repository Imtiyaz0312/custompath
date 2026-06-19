import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Landing from './pages/Landing.jsx'
import Form from './pages/Form.jsx'
import Generating from './pages/Generating.jsx'
import Result from './pages/Result.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import About from './pages/About.jsx'


export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/form" element={<Form />} />
          <Route path="/generating" element={<Generating />} />
          <Route path="/results" element={<Result />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}
