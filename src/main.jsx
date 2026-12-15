import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'katex/dist/katex.min.css'
import './index.css'

const wadah = document.getElementById('root')

if (!wadah) {
  document.body.innerHTML =
    '<pre style="padding:16px;font:14px monospace;color:#b91c1c">' +
    'Elemen #root tidak ditemukan. Periksa index.html — harus ada &lt;div id="root"&gt;&lt;/div&gt;.' +
    '</pre>'
} else {
  ReactDOM.createRoot(wadah).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}
