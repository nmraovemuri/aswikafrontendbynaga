//import logo from './logo.svg';
//import './App.css';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
//import Navbar from './components/Navbar';

function App() {
  return (
    <div className="App">
    <Home></Home>
    {/* <Outlet></Outlet> */}
    </div>
  );
}

export default App;
