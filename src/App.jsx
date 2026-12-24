import { useState } from 'react'
import Head from './components/head'
import Form from './components/Form'
import End from './components/End'
import './index.css'

function App() {
  
  const links_nav = [
    {"title": "الــمـهـام", "link": "#tasks"},
    {"title": "الــمطـور", "link": "#developer"},
    {"title": "الـــوِرد و الاذكــار", "link": "#werd"},
    {"title": "اضف مــهمـة", "link": "#add-task"}
  ]
  

  return (
    <>
      <Head elnav={links_nav} />
      <Form />
      <End />
    </>
  )
}

export default App
