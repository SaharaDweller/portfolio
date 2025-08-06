import { HiMenuAlt2, HiMenuAlt3 } from "react-icons/hi";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

import { useState } from "react";
import { list } from "../assets/assets";

import ResponsiveMenu from "./responsiveMenu";

export default function NavBar({ theme, setTheme }) {
    const [showMenu, setShowMenu] = useState(false)
    return (
        <>
            <div className="flex justify-between items-center"  >
                <a className="flex items-center gap-1 text-xl md:text-2xl font-bold cursor-pointer" href="" data-aos="fade-down" >
                    <h1 className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex justify-center items-center capitalize" >s</h1>
                    <h1 className="uppercase" >.abderahmene.</h1>
                </a>
                <div className="hidden md:block" data-aos="fade-down" >
                    <ul className="flex items-center gap-12" >
                        {list.map((ele, ind) => (
                            <li key={ind} >
                                <a
                                    className="cursor-pointer text-gray-500 dark:text-gray-300 capitalize font-semibold"
                                    href={ele === "home" ? "" : `#${ele}`}
                                >{ele}</a>
                            </li>
                        ))}
                        <li><a href="#contact" className="bg-black text-white dark:bg-white dark:text-black font-semibold px-6 py-4 capitalize rounded-md" >contact me</a></li>
                    </ul>
                </div>
                <button
                    data-aos="fade-down"
                    className="text-xl md:text-2xl cursor-pointer"
                >
                    {theme === "dark" ?
                        (<MdOutlineLightMode onClick={() => setTheme("light")} />) :
                        (<MdOutlineDarkMode onClick={() => setTheme("dark")} />)
                    }
                </button>
                <button
                    data-aos="fade-down"
                    className="block md:hidden text-xl md:text-2xl cursor-pointer"
                    onClick={() => setShowMenu(prev => !prev)}
                >{showMenu ? (<HiMenuAlt2 />) : <HiMenuAlt3 />}</button>
                <ResponsiveMenu showMenu={showMenu} setShowMenu={setShowMenu} />
            </div>
        </>
    )
}