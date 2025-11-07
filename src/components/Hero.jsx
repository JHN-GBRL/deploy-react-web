import React from "react";
import { heroIcons } from "../data";
import { BackgroundGradient } from "./ui/BackgroundGradient";
import Button from "./Button";
const Hero = () => {
  return (
    <section className="py-28 lg:pt-40" >
     <div className="container flex flex-col items-center">
        {/* image */}
        <BackgroundGradient className="w-70 h-70 lg:80 lg:h-80 rounded-full bg-zinc-900">
        <figure className="rounded-full overflow-hidden">
            <img 
             src="/pictures/hero-img.png" 
             alt="John Gabriel"
             width={452}
             height={452}/>
        </figure>
        </BackgroundGradient>
        {/* content */}
        <div className="text-center mt-8">
            <h1 className="text-3xl lg:text-5xl mb-1.5 font-bold">Hi,I'm John Gabriel.</h1>
            <h2>3rd Year Student Leader.</h2>
            <p className="max-w-[820px] mx-auto mt-4 mb-6">Hello, I'm John Gabriel. I'm a 3rd-year Computer Science student at Cavite State University - Bacoor Campus, combining my technical coursework with significant leadership experience. I currently hold the position of Corps Commander for the CVSU Bacoor ROTC Unit, where I focus on translating strategic objectives into effective, disciplined outcomes.</p>
            
            <div className="flex items-center justify-center gap-5">               {heroIcons.map(icon => (
                <a href="#" target="_blank" className="hover:text-indigo-500 transition-colors">
                   <icon.icon size={30} />
                </a>
               ))}
            </div>

            {/* btn wrapper */}
            <div className="mt-10 flex items-center justify-center flex-wrap gap-5">

                <Button label="Download CV" classes="primary-btn" icon />
                <Button label="Let's Collaborate" classes="secondary-btn"  />
            </div>

        </div>
     </div>
  </section>
  );
};

export default Hero;