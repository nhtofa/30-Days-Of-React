// index.js
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

// class based component

const rootElement = document.getElementById('root')
createRoot(rootElement).render(<App />)
