import { socialMedia } from "../assets/assets"
import { FaArrowRight } from "react-icons/fa6";

export default function Contact() {
    return (
        <>
            <div id="contact" className="flex flex-col space-y-6" data-aos="fade-up" data-aos-delay="200" >
                <h1 className="text-4xl capitalize font-bold" >contact me</h1>
                <p>Always ready for the next challenge! If you're working on something exciting or just want to chat, feel free to drop me a message.</p>
                <div className="flex flex-wrap gap-6" >
                    {socialMedia.map((ele, ind) => (
                        <a key={ind} href={ele.link} target="_blank" className="flex items-center w-fit gap-2 rounded-full px-4 py-1 border border-gray-300 hover:bg-gray-200 dark:hover:text-black group capitalize" >
                            <span>{ele.icon}</span>
                            <span>{ele.name}</span>
                            <span className="group-hover:translate-x-1 transition-all duration-300" ><FaArrowRight /></span>
                        </a>
                    ))}
                </div>
            </div>
        </>
    )
}