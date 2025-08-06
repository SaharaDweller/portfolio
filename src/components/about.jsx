import { programingLang } from "../assets/assets";
import myCv from '../assets/myCv.pdf'
import { RiProfileLine } from "react-icons/ri";

export default function About() {
    return (
        <>
            <div id="about" className="flex flex-col gap-12" data-aos="fade-up" aos-data-delay="300" >
                <h1 className="text-4xl capitalize font-bold" >about me,</h1>
                <div className="flex flex-col md:flex-row gap-12 items-center" >
                    <div className="flex flex-col md:flex-row gap-8 border border-gray-300 rounded-md px-12 py-8 w-full md:w-[50%]" >
                        <div className="flex flex-col space-y-4  md:border-r md:border-gray-300" >
                            <h1 className="text-2xl font-bold capitalize">my skills are:</h1>
                            <ul>
                                <li className="list-disc text-gray-600 dark:text-gray-300">basic understanding of micro controller architecture.</li>
                                <li className="list-disc text-gray-600 dark:text-gray-300">i also know some programing languages:</li>
                                <li className="flex flex-wrap gap-4 mt-6"> {programingLang.map((ele, ind) => (
                                    <div
                                        key={ind}
                                        className="flex items-center gap-2 border border-gray-200 hover:bg-gray-200 dark:bg-gray-200 dark:hover:bg-gray-400 text-black py-1 px-2 cursor-pointer rounded-full"
                                    >
                                        <span>{ele.icon}</span>
                                        <span>{ele.name}</span>
                                    </div>
                                ))}</li>
                            </ul>
                        </div>
                        <hr className="block md:hidden text-gray-300" />
                        <div className="flex flex-col space-y-6" >
                            <h1 className="text-2xl font-bold capitalize" >i am interested in :</h1>
                            <ul>
                                <li className="list-disc text-gray-600 dark:text-gray-300">Robotics</li>
                                <li className="list-disc text-gray-600 dark:text-gray-300">Connected technologies</li>
                                <li className="list-disc text-gray-600 dark:text-gray-300">Front-end development</li>
                                <li className="list-disc text-gray-600 dark:text-gray-300">Microcontrollers</li>
                                <li className="list-disc text-gray-600 dark:text-gray-300">Microcontrollers</li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col w-full md:w-[60%] space-y-6" >
                        <h1 className="flex gap-2 items-center text-2xl font-bold capitalize" >
                            <RiProfileLine />
                            <span >who am i,</span>
                        </h1>
                        <h1>I’m an electronics student specialized in automation, passionate about robotics and connected technologies.
                            I also enjoy front-end development for its mix of logic and creativity.
                        </h1>
                        <h1>I’m eager to deepen my knowledge in computer science and low-level programming.
                            Working with microcontrollers and sensors is where I thrive.</h1>
                        <h1>
                            My goal is to apply my skills in real, innovative projects that combine hardware and software.</h1>
                        <div className="flex items-center gap-4" >
                            <a href={myCv} target="_blank" ><button className="bg-gray-600 dark:bg-gray-400 text-white dark:text-black px-4 py-2 rounded-full cursor-pointer capitalize font-medium" >view my cv</button></a>
                            <a href="#contact" className="bg-black text-white dark:bg-white dark:text-black capitalize px-4 py-2 rounded-md cursor-pointer font-medium" >contact me</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}