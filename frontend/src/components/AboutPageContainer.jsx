import { React, useEffect } from "react";
import { TypeShuffle } from "../utils/TypeShuffle";
import { preloadFonts } from "../utils/utils";
import "splitting/dist/splitting.css";
import "splitting/dist/splitting-cells.css";
import DevSocialCards from "./DevSocialCards";
import "../utils/aboutpage.css";
import justen from "../assets/justen.jpeg";

function AboutPageContainer() {
  useEffect(() => {
    preloadFonts("biu0hfr").then(() => {
      console.log("Fonts preloaded successfully");
      const textElement = document.querySelector(".content");
      const ts = new TypeShuffle(textElement);
      ts.trigger("fx6");
    });
  }, []);

  return (
    <div className="content">
      {/* Enhanced background with gradient and floating elements */}
      <div className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Animated background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full mix-blend-multiply blur-xl opacity-30 animate-bounce"></div>
          <div className="absolute top-40 right-10 w-24 h-24 bg-gradient-to-r from-pink-200 to-orange-200 rounded-full mix-blend-multiply blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-32 left-1/3 w-28 h-28 bg-gradient-to-r from-green-200 to-teal-200 rounded-full mix-blend-multiply blur-xl opacity-30 animate-ping"></div>
        </div>

        <div className="relative mx-auto max-w-screen-xl px-4 md:px-8">
          {/* Enhanced header section */}
          <div className="mb-16 md:mb-20 text-center">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full shadow-lg mb-8 fade-in-element delay-300">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">
                Available for collaboration
              </span>
            </div>

            {/* Main heading with enhanced typography */}
            <h2 className="mb-6 text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-blue-600 to-purple-600 text-4xl sm:text-5xl lg:text-6xl leading-tight fade-in-element delay-500">
              Meet the Developer
            </h2>

            {/* Enhanced description */}
            <div className="mx-auto max-w-4xl">
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-6 fade-in-element delay-700">
                <span className="font-semibold text-gray-800">
                  Full Stack Developer
                </span>{" "}
                based in
                <span className="inline-flex items-center mx-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                  🇸🇬 Singapore
                </span>
              </p>

              <p className="text-gray-600 leading-relaxed fade-in-element delay-1000">
                Specializing in building{" "}
                <span className="text-blue-600 font-medium">
                  robust and scalable web applications
                </span>
                . Passionate about delivering seamless user experiences,
                combining clean, intuitive front-end interfaces with efficient
                back-end systems.
              </p>

              {/* Tech stack indicators */}
              <div className="flex flex-wrap justify-center gap-3 mt-8">
                {[
                  {
                    name: "React",
                    color: "bg-blue-100 text-blue-700 border-blue-200",
                    delay: "delay-1200",
                  },
                  {
                    name: "Node.js",
                    color: "bg-green-100 text-green-700 border-green-200",
                    delay: "delay-1300",
                  },
                  {
                    name: "TypeScript",
                    color: "bg-indigo-100 text-indigo-700 border-indigo-200",
                    delay: "delay-1400",
                  },
                  {
                    name: "Cloud",
                    color: "bg-purple-100 text-purple-700 border-purple-200",
                    delay: "delay-1500",
                  },
                ].map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-4 py-2 rounded-full text-sm font-medium border ${tech.color} transition-all duration-300 hover:scale-105 hover:shadow-md fade-in-element ${tech.delay}`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced card container */}
          <div className="flex justify-center items-center">
            <div className="w-full max-w-md fade-in-element delay-1700">
              <DevSocialCards
                devImgSrc={justen}
                devName="Justen Manni"
                devRole="Software Engineer"
                devLinkedIn="https://www.linkedin.com/in/justenmanni/"
                devGithub="https://github.com/JustenMX"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPageContainer;
