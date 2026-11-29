import{BrowserRouter,Routes,Route}from"react-router-dom";
import{AuthProvider}from"./context/AuthContext";
import Navbar from"./components/Navbar";
import Footer from"./components/Footer";
import Home from"./pages/Home";
import Admin from"./pages/Admin";
import{Login,Register}from"./pages/AuthPages";
function Layout(){
  return 
    <><Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="*" element={<div className="container-page py-24 text-center">Page not found</div>}/>
      </Routes>
      <Footer/></>}
export default function App(){
  return 
    <BrowserRouter>
      <AuthProvider>
        <Layout/>
      </AuthProvider>
    </BrowserRouter>}
