import { list } from "../assets/assets"

export default function ResponsiveMenu({showMenu , setShowMenu}) {
    return (
        <>
            <div className={`px-8 py-24 transition-all duration-300 md:hidden z-50 bg-white dark:bg-black shadow-lg h-full w-[65%] fixed top-0 bottom-0 ${showMenu ? "left-0" : "-left-full"} flex flex-col space-y-16`} >
                <div className="flex gap-1 items-center font-semibold" >
                    <h1 className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex justify-center items-center capitalize" >s</h1>
                    <h1 className="uppercase" >.abderahmene.</h1>
                </div>
                <ul className="flex flex-col space-y-8" >
                    {list.map((ele, ind) => (
                        <li key={ind} onClick={()=>setShowMenu(false)} >
                            <a
                             href={ele === "home" ? ""  : `#${ele}`}
                             className="text-xl font-semibold capitalize"
                             >{ele}</a>
                        </li>
                    ))}
                    <li onClick={()=>setShowMenu(false)}>
                        <a 
                        href="#contact"
                        className="bg-black text-white dark:text-black dark:bg-white px-6 py-2 text-xl rounded-md"
                        >
                            Contact me
                        </a>
                    </li>
                </ul>
            </div>
        </>
    )
}