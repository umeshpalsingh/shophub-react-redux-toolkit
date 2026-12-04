import Header from './components/Header'
import Product from './components/Product'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cart from './components/Cart'

function App() {

  return (
    <div className="app">
      <BrowserRouter>
        <Header />
        <main className="main-content">
          <Routes>
            <Route path='/' element={<Product />} />
            <Route path='/cart' element={<Cart />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  )
}

export default App
