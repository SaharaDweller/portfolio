import { useState, useEffect } from "react"

import NavBar from "./components/navBar"
import Home from "./components/home"
import About from "./components/about"
import Projects from "./components/projects"
import Contact from "./components/contact"
import Footer from "./components/footer"

import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App() {
  const [theme, setTheme] = useState("light")
  const element = document.documentElement

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme")
    if (storedTheme) {
      setTheme(storedTheme)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("theme", theme)
    if (theme === "dark") {
      element.classList.add("dark")
    } else {
      element.classList.remove("dark")
    }
  }, [theme])

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      offset: 100,
    })
  }, [])

  return (
    <div className="px-8 md:px-24 py-8 flex flex-col space-y-20 dark:bg-black dark:text-white transition-colors duration-300" >
      <NavBar theme={theme} setTheme={setTheme} />
      <Home />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
} 