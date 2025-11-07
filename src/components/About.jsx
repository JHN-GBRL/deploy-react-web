import React from "react";
import { aboutItems } from "../data";

const About = () => {
  return <section className="section bg-secondary-clr">
    <div className="container">
        <h2>About me</h2>

        <p className="mt-3 mb-9">I'm a dedicated 3rd-year Computer Science student at Cavite State University - Bacoor Campus, focused on building a strong foundation in scalable application development. My technical studies are powerfully complemented by my role as Corps Commander of the CVSU Bacoor ROTC Unit, where I translate complex strategic goals into operational success. I possess proven experience in leadership, project execution, and driving team performance—essential skills for transforming technical ideas into production-ready solutions.
        </p>
        { /* Skills */ }
        <div>
            <p className="text-white font-semibold text-xl mb-3">Skills:</p>
            <ul className="">
                {aboutItems.map(item => (
                    <li key={item.id}>
                    <p>✔️{item.label} </p>
                    </li>
                ))}
            </ul>
        </div>
    </div>
  </section>
};

export default About;