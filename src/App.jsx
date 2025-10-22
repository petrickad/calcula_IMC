import { useState } from 'react'

import './App.css'
import Campos from './components/Campos/'
import './components/Global.css'

function App() {
  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      <Campos />
    </div>
  )
}

export default App
