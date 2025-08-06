import { projects, socialMedia, programingLang } from "../assets/assets"
import { FaArrowRight } from "react-icons/fa6";

export default function Projects() {
  const github = socialMedia.find(ele => ele.name === "github")
  return (
    <>
      <div className="flex flex-col space-y-6" id="project" data-aos="fade-up" data-aos-delay="200" >
        <div className="flex flex-col space-y-6" >
          <h1 className="text-4xl capitalize font-bold" >my projects,</h1>
          <p>Explore some of my recent projects below</p>
        </div>

        <div className="flex flex-col space-y-6" >
          {projects.map((ele, ind) => (
            <div key={ind} className="flex flex-col space-y-4 border border-gray-300 rounded-md p-8" >
              <h1 className="text-3xl font-semibold uppercase" >{ele.name},</h1>
              <h1 className="text-gray-600 dark:text-gray-300 font-medium" >{ele.description}</h1>
              <h1 className="flex items-center gap-4" >
                <span>I worked with a variety of technologies:</span>
                <span className="flex flex-wrap gap-4 items-center">
                  {ele.technologies.map((tech, index) => {
                    const lang = programingLang.find(l => l.name === tech);
                    return (
                      <span key={index} className="flex items-center gap-2 border border-gray-200 hover:bg-gray-200 dark:bg-gray-200 dark:hover:bg-gray-400 text-black py-1 px-2 cursor-pointer rounded-full">
                        {lang ? (
                          <>
                            {lang.icon}
                            <span>{lang.name}</span>
                          </>
                        ) : (
                          tech
                        )}
                      </span>
                    );
                  })}
                </span>

              </h1>
              <a href={ele.link} target="_blank" >
                <button className="flex items-center gap-2 whitespace-nowrap px-6 py-2 rounded-md cursor-pointer bg-black text-white dark:bg-white dark:text-black group">
                  <h1>{github.icon}</h1>
                  <h1>veiw in {github.name}</h1>
                  <FaArrowRight className="group-hover:translate-x-2 transition-all duration-300" />
                </button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}