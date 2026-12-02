
import Future from './pages/Future';
import Home from './pages/Home';
import Origin from './pages/Origin';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Footer from './components/Footer';


function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/future" element={<Future />} />
           <Route path="/origin" element={<Origin />} />
        </Routes>
        <Footer />
      </BrowserRouter>  
    </>
  );
}

export default App;
