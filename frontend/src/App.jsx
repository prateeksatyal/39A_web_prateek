// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// import{Routes,Route} from "react-router-dom"; 
// import Layout from "./components/layout/Layout";
// import Home from "./pages/Home";
// import NotFound from "./pages/NotFound";
// import HowItWorks from "./pages/HowItWorks";
// import Contact from "./pages/Contact";


// export default function App() {
//   return (
//     // <BrowserRouter>
//       <Routes>
//         <Route element={<Layout />}>
//           <Route path="/" element={<Home />} />
//           <Route path="*" element={<NotFound />} />
//           <Route path="/how-it-works" element={<HowItWorks />} />
//           <Route path="/contact" element={<Contact />} />
//         </Route>
//       </Routes>
//     // </BrowserRouter>
//   );
// }
import Home from "./pages/Home";
import {Routes , Route} from "react-router-dom";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
//Here now we use routing properly.
//uing Routes and Route from "react-router-dom"
import {useEffect} from "react";
import { api } from "./api/client";
import ProtectedRoute from "./routes/protectedRoute";
import Dashboard from "./pages/Dashboard";
import GuestRoute from "./routes/GuestRoute";
import Students from "./pages/Students";
import AdminUser from "./pages/AdminUsers";
import RoleRoute from "./routes/RoleRoute";



export default function App() {
  useEffect(()=>{
    api("/health").then(console.log).catch(console.error);
  },[]);
  return(
    <Routes>
      <Route element={<Layout/>}>

        <Route path = "/" element = {<Home/>}/>
        <Route element={<GuestRoute/>}>
          <Route path = "/login" element = {<Login/>}/>
          <Route path = "/register" element = {<Register/>}/>
        </Route>
        <Route element={<ProtectedRoute/>}>
          <Route path = "/dashboard" element = {<Dashboard/>}/>
          <Route path = "/students" element = {<Students/>}/>
          
          <Route element={<RoleRoute roles={["admin"]}/>}>
            <Route path = "/admin/users" element = {<AdminUser/>}/>
            
          </Route>
        </Route>
        <Route path = "*" element = {<NotFound/>}/>
      </Route>
    </Routes>
  );
}