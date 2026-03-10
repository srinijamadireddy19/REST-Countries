import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Countries from './components/Countries'
import Search from './components/Search'

function App() {


  return (
    <>
      <Header/>
      <Search/>
    </>
  )
}

export default App
