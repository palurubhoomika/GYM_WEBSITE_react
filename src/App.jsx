import { useEffect } from "react";
import Navbar from "./components/Navbar"; 
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Trainers from "./components/Trainers";
import './App.css';

const App = () => {
  useEffect(()=>{
const revealElements=document.querySelectorAll(".reveal");
const handleScroll = ()=>{
  revealElements.forEach((el)=>{
    const top=el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100) el.classList.add("active");
  });
};
window.addEventListener("scroll" , handleScroll);
return() => window.removeEventListener("scroll" , handleScroll);
  },[])
  return (
    <div>
<Navbar/>
<Hero/>

<Programs/>
<Trainers/>
<Contact/>
<Footer/>
    </div>
  )
};

export default App;