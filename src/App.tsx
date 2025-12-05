import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./Pages/Home.tsx";
import Search from "./Pages/Search.tsx";
import Detail from "./Pages/Detail.tsx";
import { Reset } from "styled-reset";


function App() {
  return<BrowserRouter>
      <Reset/>
      <Routes>
          <Route path={"/"} element={<Home/>}/>
          <Route path={"/search"} element={<Search/>}/>
          <Route path={"/detail/:id"} element={<Detail/>}/>
      </Routes>
    </BrowserRouter>

}

export default App
