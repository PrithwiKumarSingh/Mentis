import axios from "axios";
import { BACKEND_URL } from "../../config";
import { Twitter } from "../Embed/Twitter";
import { Youtube } from "../Embed/Youtube";
import { DeleteIcon } from "../icons/DeleteIcon";
import { ShareIcon } from "../icons/ShareIcon";
import { useState } from "react";
import { ShareContentModel } from "./ShareContentModel";
import { Slide, toast } from "react-toastify";
import {motion} from "motion/react"
import { RiLoopLeftFill } from "react-icons/ri";
import { formatDistanceToNow } from "date-fns";
import AISummaryButton from "../AISummary/AISummaryButton";
import AISummaryModal from "../AISummary/AISummaryModal";
import type { SummaryData } from "../AISummary/AISummaryModal";
import { FiHash, FiTwitter, FiYoutube } from "react-icons/fi";
import { IoLink } from "react-icons/io5";
import { GrDocumentText } from "react-icons/gr";

interface metadata{
    title? : string; 
    description?: string; 
    image? : string;
    siteName?: string;
}


interface CardProps{
    type : string; 
    link : string; 
    title : string; 
    metadata? : metadata;
    _id : string; 
    refresh? : ()=>void;
    createdAt: string;
    deletedAt?: string;
    isTrash? : boolean;
    trashRefresh? : ()=>void
    wordCount? : number
    summaries? : SummaryData
    readingTime? : number
    isShare? : boolean
}

const contentTypeDetails: Record<string, { label: string; badge: string }> = {
    link: { label: "Link", badge: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/20" },
    tweet: { label: "Tweet", badge: "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/20" },
    video: { label: "Video", badge: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/20" },
    document: { label: "Document", badge: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-400/20" },
    tag: { label: "Tag", badge: "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/20" },
};

function ContentTypeIcon({ type }: { type: string }) {
    if (type === "video") return <FiYoutube size={15} />;
    if (type === "tweet") return <FiTwitter size={15} />;
    if (type === "document") return <GrDocumentText size={15} />;
    if (type === "tag") return <FiHash size={15} />;
    return <IoLink size={15} />;
}

const actionButtonClass = "grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition duration-200 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 dark:border-white/10 dark:bg-[#090c1c]/70 dark:text-slate-300 dark:hover:border-violet-400/40 dark:hover:bg-violet-500/20 dark:hover:text-white lg:h-9 lg:w-9 xl:h-8 xl:w-8 hover:cursor-pointer ";

export function Card({type, link, title, metadata, _id, createdAt, isTrash,deletedAt, isShare, trashRefresh, refresh, summaries, readingTime,wordCount}: CardProps){
    const [shareModel, setShareModel] = useState(false);
    const [loading, setLoading] = useState(false)
    const [recover, setRecover] = useState(false)
    const [openSummary, setOpenSummary] = useState(false);


    async function DeleteItems(_id:string){
        try{
            setLoading(true);
        await axios.delete(`${BACKEND_URL}/api/v1/content`, 
            {
            data : {
            contentId : _id
            },withCredentials:true
        } 
        ); 
        refresh?.();
        await trashRefresh?.();
        toast("Delete Successfully", {
                position : "bottom-right",
                theme : "colored",
                type : "warning", 
                transition: Slide,
                autoClose : 3000
            })


    }catch(err:any){
        toast(err, {
                position : "bottom-right",
                theme : "colored",
                type : "error", 
                transition: Slide,
                autoClose : 3000
            })
    }finally{
        setLoading(false);
    }
    }

    async function trashContentDelete(_id:string){
            await axios.delete(`${BACKEND_URL}/api/v1/trash`, 
            {
            data : {
            contentId : _id
            },withCredentials:true
        } 
        ); 
        
    }

     async function PermanentDelete(_id:string){
        try{
            setLoading(true);
            await trashContentDelete(_id);
         trashRefresh?.();
        toast("Permanent Deleted Successfully", {
                position : "bottom-right",
                theme : "colored",
                type : "warning", 
                transition: Slide,
                autoClose : 3000
            })


    }catch(err:any){
        toast.error(
            err?.response?.data?.message || "Something went wrong"
        )
    }finally{
        setLoading(false);
    }
    }

    async function recovery(_id : string){
        try{
            setRecover(true)
        await axios.post(`${BACKEND_URL}/api/v1/content`,{
            type,
            title,
            link,
            metadata
            
        }, {withCredentials:true})
         
         toast(" content recoverd successfully", {
                position : "bottom-right",
                theme : "colored",
                type : "success", 
                transition: Slide,
                autoClose : 3000
            })
            await trashContentDelete(_id);
            await refresh?.();
            await trashRefresh?.();
    }catch(err:any){
        toast(err, {
                position : "bottom-right",
                theme : "colored",
                type : "error", 
                transition: Slide,
                autoClose : 3000
            })
    }finally{
        setRecover(false);
    }
    }

    

    
    return(
        <div>

        <ShareContentModel open={shareModel} onClose={()=>{setShareModel(false)}} metadata={metadata} link={link}/>
            {
                summaries && <AISummaryModal onClose={()=>setOpenSummary(false)} createdAt={createdAt} readingTime={readingTime ?? 0} wordCount={wordCount ?? 0} summary={summaries} description={metadata?.description ?? ""} open={openSummary} title={title} />

            }
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="group relative flex h-[31rem] min-w-0 flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white p-4 text-slate-900 shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_16px_34px_rgba(78,58,180,0.12)] dark:border-indigo-400/20 dark:bg-gradient-to-br dark:from-[#151832] dark:via-[#10142b] dark:to-[#0c1024] dark:text-white dark:shadow-[0_10px_28px_rgba(5,8,30,0.28)] dark:hover:border-violet-400/45 dark:hover:shadow-[0_16px_34px_rgba(78,58,180,0.2)] sm:h-[30rem] sm:p-5"
        >
            <header className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <span className={`inline-flex min-h-8 max-w-[45%] min-w-0 items-center gap-1.5 truncate rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset xl:px-2 ${contentTypeDetails[type]?.badge ?? contentTypeDetails.link.badge}`}>
                    <ContentTypeIcon type={type} />
                    {contentTypeDetails[type]?.label ?? "Link"}
                </span>

                <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 xl:gap-1">
                    {isTrash ? (
                        <>
                            <button type="button" aria-label="Recover content" onClick={() => recovery(_id)} disabled={recover} className={`${actionButtonClass} hover:text-violet-200`}>
                                {recover ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-violet-300 border-t-transparent" /> : <RiLoopLeftFill size={18} />}
                            </button>
                            <button type="button" aria-label="Permanently delete content" onClick={() => PermanentDelete(_id)} disabled={loading} className={`${actionButtonClass} hover:text-red-300`}>
                                {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-300 border-t-transparent" /> : <DeleteIcon size="sm" />}
                            </button>
                        </>
                    ) : (
                        <>
                            <AISummaryButton onClick={() => setOpenSummary(true)} />
                            {!isShare && (
                                <>
                                    <button type="button" aria-label="Share content" onClick={() => setShareModel(true)} className={actionButtonClass}>
                                        <ShareIcon size="sm" />
                                    </button>
                                    <button type="button" aria-label="Move content to trash" onClick={() => DeleteItems(_id)} disabled={loading} className={`${actionButtonClass} hover:text-red-300`}>
                                        {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-300 border-t-transparent" /> : <DeleteIcon size="sm" />}
                                    </button>
                                </>
                            )}
                        </>
                    )}
                </div>
            </header>

            <div className={`group/preview mt-4 w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#080b1b] ${type === "tweet" ? "min-h-[20rem] flex-[3] scrollbar-none [&::-webkit-scrollbar]:hidden" : "aspect-video shrink-0"}`}>
                {type === "video" ? (
                    <Youtube link={link} />
                ) : type === "tweet" ? (
                    <div className="scrollbar-none [&::-webkit-scrollbar]:hidden h-full max-h-full overflow-x-hidden overflow-y-auto overscroll-contain [&_.twitter-tweet]:!m-0 [&_iframe]:!max-w-full">
                        <Twitter link={link} />
                    </div>
                ) : metadata?.image ? (
                    <a rel="noopener noreferrer" className="block h-full w-full" target="_blank" href={link}>
                        <img loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover/preview:scale-[1.03]" src={metadata.image} alt={metadata.title || title} />
                    </a>
                ) : (
                    <a rel="noopener noreferrer" href={link} target="_blank" className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-500 transition hover:text-violet-600 dark:hover:text-violet-300">
                        <ContentTypeIcon type={type} />
                        <span className="text-xs">Preview unavailable</span>
                    </a>
                )}
            </div>

            <div className="mt-4 min-h-0 min-w-0 flex-1">
                <h2 className="truncate text-base font-semibold leading-6 text-slate-900 dark:text-white sm:text-lg" title={title || metadata?.title}>
                    {title || metadata?.title || "Untitled"}
                </h2>
                {type !== "tweet" && metadata?.description && (
                    <p className="mt-1.5 min-h-28 overflow-y-scroll rounded-2xl bg-slate-100 p-2 text-base leading-5 text-slate-700 scrollbar-none line-clamp-3 [&::-webkit-scrollbar]:hidden dark:bg-gray-500/10 dark:text-slate-200">
                        {metadata.description}
                    </p>
                )}
                {/* {summaries?.keywords?.length ? (
                    <div className="mt-3 flex w-full min-w-0 flex-wrap gap-1.5">
                        {summaries.keywords.slice(0, 3).map((keyword, index) => (
                            <span key={`${keyword}-${index}`} className="inline-flex min-w-0 max-w-full truncate rounded-full border border-indigo-300/10 bg-indigo-400/10 px-2.5 py-1 text-[11px] font-medium text-indigo-200">
                                {keyword}
                            </span>
                        ))}
                    </div>
                ) : null} */}
            </div>

            <footer className="mt-3 flex min-w-0 items-center gap-3 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                <time className="min-w-0 truncate" dateTime={createdAt} title={isTrash ? `Deleted ${formatDistanceToNow(new Date(deletedAt ?? Date.now()), { addSuffix: true })}` : new Date(createdAt).toLocaleString("en-IN")}>
                    {isTrash
                        ? formatDistanceToNow(new Date(deletedAt ?? Date.now()), { addSuffix: true })
                        : new Date(createdAt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </time>
                {metadata?.siteName && (
                    <>
                        <span aria-hidden="true" className="h-4 w-px shrink-0 bg-violet-300/25" />
                        <span className="ml-auto min-w-0 truncate text-right font-medium text-violet-700 dark:text-violet-300">{metadata.siteName == "X (formerly Twitter)"? "X" : metadata.siteName }</span>
                    </>
                )}
            </footer>
        </motion.div>
        </div>
    )
}
