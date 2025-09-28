import { useEffect } from "react";
import { TypeShuffle } from "../utils/TypeShuffle";
import { preloadFonts } from "../utils/utils";
import "splitting/dist/splitting.css";
import "splitting/dist/splitting-cells.css";
import DevSocialCards from "./DevSocialCards";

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
    <div className="content ">
      <div className="bg-white py-6 sm:py-8 lg:py-12">
        <div className="mx-auto max-w-screen-xl px-4 md:px-8">
          <div className="mb-10 md:mb-16">
            <h2 className="mb-4 text-center text-2xl font-bold text-gray-800 md:mb-6 lg:text-3xl">
              The Mind Behind SpringMart
            </h2>

            <p className="mx-auto max-w-screen-md text-center text-gray-500 md:text-sm">
              Justen Manni is a full stack developer based in Singapore,
              passionate about building robust and efficient solutions. As part
              of his University of Portsmouth final year project, he developed
              SpringMart, a modern e-commerce platform built from the ground up.
              The platform combines a Java Spring Boot backend with a React
              frontend, supported by PostgreSQL for data management and Stripe
              API for secure payments. SpringMart demonstrates Justen’s ability
              to deliver scalable, high-performance solutions that balance
              innovation with real-world practicality
            </p>
          </div>

          <div className="flex justify-center items-center h-full">
            {/* <div className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 lg:gap-x-8 lg:gap-y-12 justify-center"> */}
            <DevSocialCards
              devImgSrc="../src/assets/justenmx.jpeg"
              devName="Justen Manni"
              devRole="Full Stack Developer"
              devLinkedIn="https://www.linkedin.com/in/justenmanni/"
              devGithub="https://github.com/JustenMX"
              devWebsite="https://justenmanni.dev"
            />
          </div>
        </div>
      </div>
    </div>
    // </div>
  );
}

export default AboutPageContainer;
