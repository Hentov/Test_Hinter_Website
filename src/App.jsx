import { useState } from 'react'
import TitlePage from './components/titlePage'
import Home from './pages/Home'
import DownloadPage from './pages/DownloadPage'
import { Route, Routes } from 'react-router'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<TitlePage/>
<Routes>
  <Route path='/' element={<Home/>}/>
    <Route path='/download' element={<DownloadPage/>}/>
</Routes>

    </>
  )
}

export default App
