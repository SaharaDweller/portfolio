import { FaLinkedin, FaInstagram, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FaGithub } from "react-icons/fa6";
import { SiAssemblyscript } from "react-icons/si";

export const list = ["home", "about", "project"]

export const socialMedia = [
    { name: "email", icon: <HiOutlineMail />, link: "mailto:slimani.abderahmane213@gmail.com" },
    { name: "linkedin", icon: <FaLinkedin />, link: "https://www.linkedin.com/in/slimani-abderahmane-904aba29b/" },
    { name: "instagram", icon: <FaInstagram />, link: "https://www.instagram.com/abderahmane_v2/profilecard/?igsh=MWVqNHc1a3FucTkxdA==" },
    { name: "github", icon: <FaGithub />, link: "https://github.com/SaharaDweller" }
]

export const programingLang = [
    { name: "html", icon: <FaHtml5 /> },
    { name: "matlab", icon: <img width="16" height="16" src="https://img.icons8.com/ios/50/matlab.png" alt="matlab" /> },
    { name: "javascript", icon: <FaJs /> },
    { name: "css", icon: <FaCss3Alt /> },
    { name: "cpp", icon: <img width="16" height="16" src="https://img.icons8.com/ios-filled/50/c-plus-plus-logo.png" alt="c-plus-plus-logo" /> },
    { name: "c", icon: <img width="12" height="12" src="https://img.icons8.com/ios-filled/50/c.png" alt="c" /> },
    { name: "assembly", icon: <SiAssemblyscript /> }
]

export const projects = [
    {
        name : "pfc",
        description : "manually controlled surveillance robot" ,
        technologies : ["cpp" , "ESP32 microcontroller platform" ] ,
        link : "https://github.com/SaharaDweller/PFC"
    } ,
    {
        name : "car-rental website",
        description : "A modern car rental website built with HTML, CSS, and JavaScript, featuring responsive layouts, a sleek user interface, and multiple pages for booking, services, and vehicle listings." ,
        technologies : ["html" , "css" , "javascript" ] ,
        link : "https://github.com/SaharaDweller/Car-rental-Website"
    } ,
    
]