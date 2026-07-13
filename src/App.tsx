import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeTest from "./pages/homeTest/index.js"
import Home from "./pages/home/index.js"
// import JobList from "./ components/Card.js"
import Navbar from "./ components/Navbar.js"

const App = () =>{

  return(
    <div>
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={ <Home /> } />
          <Route path="/job" element={ <HomeTest /> } />
          {/* <Route path="/job" element={ <JobList /> } /> */}
        </Routes>
      </BrowserRouter>
    </div>
  );
};
export default App;