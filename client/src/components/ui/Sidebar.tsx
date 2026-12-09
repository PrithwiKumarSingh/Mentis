import { SidebarItem } from "../icons/SidebarItem";
import { FiTwitter, FiYoutube } from "react-icons/fi";
import { GrDocumentText } from "react-icons/gr";
import { IoLink } from "react-icons/io5";
import { LuBrainCircuit } from "react-icons/lu";
import { MdOutlineDensitySmall } from "react-icons/md"
import { MdOutlineClose } from "react-icons/md";
import { FaRegTrashCan } from "react-icons/fa6";
import {motion} from "motion/react"


export function Sidebar({loggedout,filter, setFilter, onClose} : { 
    loggedout? : boolean;
    setFilter : (type:string)=>void;
    filter? : string;
    onClose? : ()=>void;
}){

    return(
        <motion.div
            initial={{x:-40}}
            animate={{x:0}}
            transition={{duration:0.35}}
             className="flex h-full w-full max-w-full flex-col p-4">
            <div className="flex items-center gap-2 pb-4 pt-4">
                <div className="text-[#5147E3]">
                    <LuBrainCircuit size={36}/>
                </div>
                <div className="text-4xl font-bold text-slate-700 hover:cursor-pointer dark:text-white">
                    <a href="/dashboard">
                        Mentis
                    </a>
                    
                </div>
                <button type="button" aria-label="Close navigation" onClick={onClose} className="ml-auto grid min-h-11 min-w-11 place-items-center rounded-lg border-gray-300 p-2 md:hidden">
                    <MdOutlineClose size={32}/>
                </button>
            </div>

            <div className="flex flex-col gap-2 pt-6 dark:text-white">
                <SidebarItem active={filter==="all"} onClick={()=> {onClose?.(); setFilter("all")}} text="All" icon={<MdOutlineDensitySmall size={24}/>}  />
                <SidebarItem active={filter==="tweet"} onClick={()=>{setFilter("tweet"); onClose?.()}} text="Tweets" icon={<FiTwitter size={24}/>}  />
                <SidebarItem active={filter==="video"} onClick={()=>{setFilter("video"); onClose?.()}} text="Videos" icon={<FiYoutube size={24}/>}  />
                <SidebarItem active={filter==="document"} onClick={()=>{setFilter("document"); onClose?.()}} text="Documents" icon={<GrDocumentText size={22}/>}  />
                <SidebarItem active={filter==="link"} onClick={()=>{setFilter("link"); onClose?.()}} text="Links" icon={<IoLink size={24} />}  />
                {
                    loggedout &&
                    <SidebarItem active={filter==="trash"} onClick={()=>{setFilter("trash"); onClose?.()}} text="Trash" icon={<FaRegTrashCan size={24}/>}  />
                }
            </div>
        </motion.div>
    )
}
