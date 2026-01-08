import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
    return (
        <div
            className="flex flex-col items-center justify-center py-20"
            id="projects"
        >
            <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
                My Projects
            </h1>
            <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10 py-20">
                <ProjectCard
                    src="/retinawebsite.png"
                    title="Retina Website"
                    description="Designed and developed a full-stack web application for managing student admissions, course details, notices, and registrations using React, Node.js, Express, and MongoDB. Handled end-to-end development, UI design, API integration, and deployment.."
                />
                <ProjectCard
                    src="/lms.png"
                    title="Learning Management System"
                    description="It is a web-based application and a special project of learning management system where multiple user can login and access the course and can watch the course video and can download the course material."
                />
                <ProjectCard
                    src="/SpaceWebsite.png"
                    title="Space Themed Website"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                />
            </div>
            <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
                <ProjectCard
                    src="/resultsite.png"
                    title="Result Management System"
                    description="It is a web-based application and a special project of student Result management where Multiple Branch can upload their student result and that result will be merge and automatically calculate the ranking and create a message body."
                />
                <ProjectCard
                    src="/innovation21.png"
                    title="Innovation IT Company"
                    description="It is also a web-based application and a special project of manage a IT company employee and website. Where website information can be dynamically change from the website dashboard."
                />
                <ProjectCard
                    src="/disaster.png"
                    title="Disaster Management System"
                    description="It is a web-based application and a special project of disaster management system where multiple user can login and access the disaster and can watch the disaster video and can download the disaster material."
                />
            </div>
        </div>
    );
};

export default Projects;