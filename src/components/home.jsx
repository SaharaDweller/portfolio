import { socialMedia } from "../assets/assets"

import { FaChevronDown } from "react-icons/fa";

export default function Home() {
    return (
        <>
            <div className="flex flex-col md:flex-row gap-16 md:justify-between border border-gray-300 rounded-lg py-16 px-8">
                <div className="flex flex-col space-y-8 w-full md:w-[60%]" data-aos="slide-right"  data-aos-delay="300"  >
                    <h1 className="text-2xl md:text-5xl font-bold capitalize md:whitespace-nowrap" >abderahmene slimani...</h1>
                    <div className="flex gap-2">
                        <div className="font-semibold" >-</div>
                        <span className="font-medium" >
                           Student in electronics specialized in automation, passionate about robotics and connected technologies. I aim to deepen my knowledge in computer science and apply my skills in low-level programming, microcontrollers, and sensors in real and innovative projects
                        </span>
                    </div>
                   <div className="hidden md:block" >
                     <a href="#about" className="w-fit cursor-pointer flex gap-2 items-center font-semibold bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-md capitalize" >
                        <FaChevronDown />
                        <span>scroll down</span>
                    </a>
                   </div>
                </div>

                <div className="flex flex-row md:flex-col gap-4 items-center justify-center" data-aos="slide-left"  data-aos-delay="500" >
                    {socialMedia.map((ele, ind) => (
                        <a key={ind} href={ele.link} target="_blank" className="text-2xl cursor-pointer hover:scale-110 transition-all duration-300" >{ele.icon}</a>
                    ))}
                </div>
            </div>
        </>
    )
}    