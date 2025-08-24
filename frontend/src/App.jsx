import Create from "./Create";
import Details from "./Details";
import Home from "./Home";
import {Route, Routes} from 'react-router';
import toast from 'react-hot-toast'

export default function App(){
  return(
    <div data-theme="forest">
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/create" element={<Create/>}/>
      <Route path="/note/:id" element={<Details/>}/>
    </Routes>
    </div>
  );
}