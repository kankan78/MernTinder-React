import './App.css'
import {Route, Routes, BrowserRouter} from "react-router-dom"
import Body from './components/Body'
import Login from './components/Login'
import Profile from './components/Profile'
import Editor from './components/Editor'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body/>}>
            <Route path="/editor" element={<Editor/>}></Route>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/profile" element={<Profile/>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
