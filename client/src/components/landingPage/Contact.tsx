import { AiFillGithub } from "react-icons/ai";
import { SocalMediaIcon } from "../icons/SocialMediaIcon";
import ContactSection from "../ui/ContactSection";
import { FaLinkedin, FaRegHandshake, FaRegLightbulb, FaSquareXTwitter } from "react-icons/fa6";
import { BsBugFill } from "react-icons/bs";

export function Contact(){
    return (
        <section id="contact" className="mx-auto mt-16 grid min-w-0 items-center gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-12">
                <div className="mx-auto flex w-full min-w-0 max-w-lg flex-col items-start gap-2">
                    <div className="text-xl font-bold bg-white/10 border border-white/30 text-[#614DEE] px-8 py-2 rounded-full">
                        💬 Let's Connect
                    </div>
                    <div className="text-6xl font-bold my-4">
                        Let's Build <span className="text-[#C175FD]">Mentis</span>  Together
                    </div>
                    <div className="text-md max-w-md text-start text-black dark:text-gray-300">
                        Hi! I'm <span className="text-[#953bda]">Prithwi</span>, the creator of Mentis.
                        I built Mentis to help developers, students, 
                        and creators organize everything they learn in one searchable second brain.
                    </div>
                    <div className="my-4">
                        <div className="flex gap-4 items-center">
                        <div className="bg-[#8e6bf0]/10 p-4 rounded-2xl text-[#8e6bf0]">
                            <FaRegLightbulb size={32}/>
                        </div>
                    <div>
                        <div className="text-lg font-semibold text-start">
                                Have a feature idea?
                        </div>
                        <div className="font-normal text-gray-600 dark:text-gray-400">
                            I'm always open to new ideas.
                        </div>
                    </div>
                        </div>
                        <div className="flex gap-4 my-4 items-center">
                        <div className="bg-[#de49a2]/10 p-4 text-[#de49a2] rounded-2xl">
                            <BsBugFill size={32}/>
                        </div>
                    <div>
                        <div className="text-lg font-semibold text-start">
                                Found a bug?
                        </div>
                        <div className="font-normal text-gray-600 dark:text-gray-400">
                            Let me know so i can fix it.
                        </div>
                    </div>
                        </div>
                        <div className="flex gap-4 items-center">
                        <div className="bg-[#2B74CF]/10 p-4 text-[#2B74CF] rounded-2xl">
                            <FaRegHandshake size={32}/>
                        </div>
                    <div>
                        <div className="text-lg font-semibold text-start">
                                Want to collaborate?
                        </div>
                        <div className="font-normal text-gray-600 dark:text-gray-400">
                            I'd love to build something amazing.
                        </div>
                    </div>
                        </div>
                    </div>
                    <div className="text-xl font-semibold my-2">
                        Contact me
                    </div>
                    <div className="grid w-full grid-cols-3 gap-2 sm:gap-4 md:gap-6">

                        <div className="flex min-w-0 flex-col items-center rounded-2xl border border-white/15 bg-slate-400/40 px-2 py-3 text-center shadow-[#401B93] transition-all hover:shadow-md dark:bg-white/5 sm:px-4 md:px-8">
                        <SocalMediaIcon color="dark:text-white" Icon={<FaSquareXTwitter size={40}/>} url="https://x.com/PrithwiSingh_" />
                        <div className="mt-2">
                            X(Twitter)
                        </div>
                        </div>
                        <div className="flex min-w-0 flex-col items-center rounded-2xl border border-white/15 bg-slate-400/40 px-2 py-3 text-center shadow-[#401B93] transition-all hover:shadow-md dark:bg-white/5 sm:px-4 md:px-8">
                        <SocalMediaIcon color="text-blue-600" Icon={<FaLinkedin size={40}/>} url="https://www.linkedin.com/in/prithwikumar/" />
                        <div className="mt-2">
                            Linkedin
                        </div>
                        </div>
                        <div className="flex min-w-0 flex-col items-center rounded-2xl border border-white/15 bg-slate-400/40 px-2 py-3 text-center shadow-[#401B93] transition-all hover:shadow-md dark:bg-white/5 sm:px-4 md:px-8">
                        <SocalMediaIcon color="dark:text-white" Icon={<AiFillGithub size={40}/>} url="https://github.com/PrithwiKumarSingh" />
                        <div className="mt-2">
                            Github
                        </div>
                        </div>
                    </div>
                </div>
                <ContactSection/>
            </section>
    )
}
