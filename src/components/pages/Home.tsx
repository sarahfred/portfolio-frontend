import React, { useEffect, useState } from "react";
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import {
    FiHome as HomeIcon,
    FiUser as UserIcon,
    FiFileText as DocumentIcon,
    FiBriefcase as BriefcaseIcon,
    FiSettings as CogIcon,
    FiMail as MailIcon,
} from "react-icons/fi";


const roles = [
    "Designer",
    "Frontend Developer",
    "Blogger",
    "Baker",
    "Cosmetologist",
    "Fashionista",
];

const TypingEffect: React.FC = () => {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [char, setChar] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[index];
        const speed = deleting ? 60 : 120;

        const timeout = setTimeout(() => {
            if (!deleting && char < currentRole.length) {
                setText(currentRole.substring(0, char + 1));
                setChar(char + 1);
            } else if (deleting && char > 0) {
                setText(currentRole.substring(0, char - 1));
                setChar(char - 1);
            } else if (!deleting && char === currentRole.length) {
                setTimeout(() => setDeleting(true), 1000);
            } else if (deleting && char === 0) {
                setDeleting(false);
                setIndex((i) => (i + 1) % roles.length);
            }
        }, speed);

        return () => clearTimeout(timeout);
    }, [char, deleting, index]);

    return (
        <h2 className="text-3xl font-semibold text-white mt-4">
            I am a <span className="text-white">{text}</span>
            <span className="animate-pulse">|</span>
        </h2>
    );
};


const Home: React.FC = () => {
    return (
        <div className="flex h-screen w-full">

            <div className="w-90 h-full bg-neutral-950 text-white flex flex-col items-center">
                <div className="flex flex-col items-center mt-8">
                    <img
                        src="/src/assets/img/portfolio.jpeg"
                        alt="portfolio"
                        className="rounded-full h-36 w-36 border-8 border-white object-cover"
                    />
                </div>

                <h1 className="font-bold font-serif mt-5 text-xl">
                    Sarah Ohworhiephron
                </h1>


                <div className="flex gap-5 mt-5">
                    <a className="w-10 h-10 bg-neutral-700 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors" href="#">
                        <FaTwitter className="w-5 h-5 text-white" />
                    </a>

                    <a className="w-10 h-10 bg-neutral-700 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors" href="#">
                        <FaFacebookF className="w-5 h-5 text-white" />
                    </a>

                    <a className="w-10 h-10 bg-neutral-700 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors" href="#">
                        <FaInstagram className="w-5 h-5 text-white" />
                    </a>

                    <a className="w-10 h-10 bg-neutral-700 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors" href="#">
                        <FaLinkedinIn className="w-5 h-5 text-white" />
                    </a>
                </div>

                <ul className="flex flex-col gap-10 mt-10">
                    <li>
                        <a className="group flex items-center gap-4 p-1" href="#home">
                            <HomeIcon className="w-7 h-7 text-gray-400 group-hover:text-sky-400" />
                            <span className="text-gray-400 group-hover:text-white">Home</span>
                        </a>
                    </li>

                    <li>
                        <a className="group flex items-center gap-4 p-1" href="#about">
                            <UserIcon className="w-5 h-5 text-gray-400 group-hover:text-sky-400" />
                            <span className="text-gray-400 group-hover:text-white">About</span>
                        </a>
                    </li>

                    <li>
                        <a className="group flex items-center gap-4 p-1" href="#resume">
                            <DocumentIcon className="w-5 h-5 text-gray-400 group-hover:text-sky-400" />
                            <span className="text-gray-400 group-hover:text-white">Resume</span>
                        </a>
                    </li>

                    <li>
                        <a className="group flex items-center gap-4 p-1" href="#portfolio">
                            <BriefcaseIcon className="w-5 h-5 text-gray-400 group-hover:text-sky-400" />
                            <span className="text-gray-400 group-hover:text-white">Portfolio</span>
                        </a>
                    </li>

                    <li>
                        <a className="group flex items-center gap-4 p-1" href="#services">
                            <CogIcon className="w-5 h-5 text-gray-400 group-hover:text-sky-400" />
                            <span className="text-gray-400 group-hover:text-white">Services</span>
                        </a>
                    </li>

                    <li>
                        <a className="group flex items-center gap-4 p-1" href="#contact">
                            <MailIcon className="w-5 h-5 text-gray-400 group-hover:text-sky-400" />
                            <span className="text-gray-400 group-hover:text-white">Contact</span>
                        </a>
                    </li>
                </ul>
            </div>

            <div
                className="flex-1 h-full bg-no-repeat bg-cover bg-right flex flex-col justify-center items-center"
                style={{
                    backgroundImage: "url('/src/assets/img/portfolio.jpeg')",
                }}
            >
                <h1 className="text-white font-extrabold text-5xl">
                    Sarah Ohworhiephron
                </h1>


                <TypingEffect />
            </div>
        </div>
    );
};

export default Home;