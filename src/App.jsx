import { Navbar } from "./Component/Navbar";
import { Home } from "./Component/Home";
import { About } from "./Component/About";
import NoteState from './context/notes/NoteState'
import './index.css';
import {
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";
import './App.css'
import Login from "./Component/Login";
import Signup from "./Component/Signup";

function App() {

  return (
    <NoteState>
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route exact path="/" element={<Home/>} />
          <Route excat path="/about" element={<About/>} />
          <Route excat path="/login" element={<Login/>} />
          <Route excat path="/signup" element={<Signup/>} />
        </Routes>
        </div>
    </Router>
    </NoteState>
  )
}

export default App
