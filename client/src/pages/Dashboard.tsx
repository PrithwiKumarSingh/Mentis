
import {Button} from '../components/ui/Button';
import { PlusIcon } from '../components/icons/PlusIcon';
import "../index.css"; 
import { ShareIcon } from '../components/icons/ShareIcon';
import { Card } from '../components/ui/Card';
import { CreateContentModal } from '../components/ui/CreateContentModal';
import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Sidebar } from '../components/ui/Sidebar';
import { useContent } from '../components/hooks/useContent';
import { ShareContentModel } from '../components/ui/ShareContentModel';
import { Navigate, } from 'react-router-dom';
import axios from 'axios';
import { BACKEND_URL } from '../config';
import { DashboardShimmer } from '../components/Shimmer/DashboardShimmer';
import { toast } from '../utils/toast';
import { MdMenu } from "react-icons/md";
import ProfileDropdown from "./ProfileDropDown";
import { clearContent } from '../store/contentSlice';
import type { AppDispatch } from '../store/store';

export const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [openModal, setOpneModal] = useState(false);
  const [creatingContent, setCreatingContent] = useState(false);
  const [shareModel, setShareModel] = useState(false);
  const {contents,refresh, trashRefresh, trashContent,loading} = useContent();
  const [hash, setHash] = useState<string|null>(null);
  const [filter, setFilter] = useState("all");
  const [ authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [search, setSearch] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);

  type User = {
  name: string;
  email: string;
  avatar: string;
};



  const [user, setUser] = useState<User >()

async function verifyUser() {
  try {

    const res = await axios.get(`${BACKEND_URL}/api/v1/users/me`, {withCredentials:true});

    const response = await axios.get(`${BACKEND_URL}/api/v1/brain/share`, {withCredentials:true});

    setHash(response.data.hash);
    setUser(res.data.user);
    localStorage.removeItem("mentis.signed-out");
    setAuthenticated(true);
  } catch (err) {
    localStorage.clear();
    sessionStorage.clear();
    dispatch(clearContent());
    setAuthenticated(false);
  }
}

useEffect(() => {
  function handleClickOutside(e: MouseEvent) {
    if (
      profileRef.current &&
      !profileRef.current.contains(e.target as Node)
    ) {
      setOpenProfile(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  
  useEffect(()=>{

     verifyUser();
  },[])



if(authenticated == false){
    return <Navigate to={"/auth/google"} replace/>
  }

  if(authenticated == null || loading){
    return  <DashboardShimmer/> 
  }


  const filteredContent = (filter === "trash"
    ? trashContent
    : filter === "all"
      ? contents
      : contents.filter((item: any) => item.type === filter)
  )
    .filter((item: any) => (item.metadata?.description ?? "").toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a: any, b: any) => {
      const dateA = filter === "trash" ? a.deletedAt : a.createdAt;
      const dateB = filter === "trash" ? b.deletedAt : b.createdAt;
      return new Date(dateB ?? 0).getTime() - new Date(dateA ?? 0).getTime();
    });
                        
  const avtar = user?.avatar || "https://media.istockphoto.com/id/2151669184/vector/vector-flat-illustration-in-grayscale-avatar-user-profile-person-icon-gender-neutral.jpg?s=612x612&w=0&k=20&c=UEa7oHoOL30ynvmJzSCIPrwwopJdfqzBs0q69ezQoM8="


  async function shareBrain(){
      try{

        const response = await axios.put(`${BACKEND_URL}/api/v1/brain/share`,{}, {withCredentials : true})
        setHash(response.data.hash)
        setShareModel(true);
        toast("Link create successfully", {
                position : "bottom-right",
                theme : "colored",
                type : "success", 
                autoClose : 3000
            })
      }catch(err){
        toast("Internal Serverssss Error", {
                position : "bottom-right",
                theme : "colored",
                type : "error", 
                autoClose : 3000
            })
      }
    }

    function handleProfileUpdate(updatedProfile: {
      name: string;
      avatar: string;
    }) {
      setUser((currentUser) => {
        if (!currentUser) return currentUser;

        return {
          ...currentUser,
          name: updatedProfile.name,
          avatar: updatedProfile.avatar,
        };
      });
}


  return (
  
    <div className='min-h-dvh w-full overflow-x-hidden bg-[#F9FBFC] dark:bg-linear-to-bl from-slate-900 to-[#06071B] md:p-4'>
        <div className='fixed inset-y-0 left-0 hidden h-dvh w-72 border border-gray-200 bg-white dark:border-none dark:bg-linear-to-bl from-[#06071B] to-[#06071B] md:block'>{
           <Sidebar 
                filter={filter} 
                setFilter={setFilter} 
                loggedout={true}/>
          }
            

        </div>

   <main className='w-full min-w-0 p-3 sm:p-4 md:ml-72 md:w-[calc(100%-18rem)] md:px-6 lg:px-8'>
    <CreateContentModal open={openModal} onClose={()=>{setOpneModal(false)}} refresh={refresh} onPendingChange={setCreatingContent}/>
      {
        hash && 
    <ShareContentModel hash={hash} open={shareModel} onClose={()=>{setShareModel(false)}} />
      }



      {/* Navbar  */}
      <div className='relative mb-4 flex min-w-0 flex-wrap items-center justify-between gap-3 dark:text-white md:hidden'>
        <button type="button" aria-label="Open navigation" onClick={()=>setSidebarOpen(true)} className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10'>
          <MdMenu size={32} />
        </button>
        <div className="flex min-w-0 flex-1">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full min-w-0 truncate rounded px-2 py-2 outline outline-gray-300 dark:outline-lime-50"
            type="text"
            placeholder="Search anything..."
          />
        </div>
        
        <div className='flex shrink-0 items-center gap-2'>
          <Button 
          onClick={()=>{setOpneModal(true)}}
          variant='primary'
          size="sm" 
          text="" 
          startIcon={<PlusIcon size='md'/>}
    ></Button>
   <Button 
          onClick={shareBrain}
          variant='secondary'
          size="sm" 
          text=" " 
          startIcon={<ShareIcon size='md'/>}
    ></Button>
    <div ref={profileRef} className="relative h-11 w-11">
  <button
    type="button"
    onClick={() => setOpenProfile(prev => !prev)}
    className="relative h-full w-full cursor-pointer"
  >
    <img
      className="h-full w-full rounded-full object-cover"
      src={avtar}
      alt="Profile"
    />

    <span className="absolute -bottom-0.5 right-1 h-4 w-4 rounded-full border-2 border-[#222022] bg-green-500" />
  </button>

  {openProfile && (
    <div className="absolute right-0 top-full z-50 mt-2">
      <ProfileDropdown
          user={{
            name: user?.name,
            email: user?.email,
            avatar: avtar,
            hash,
          }}
          onProfileUpdate={handleProfileUpdate}
          onStopSharing={() => setHash(null)}
          onClose={() => setOpenProfile(false)}
        />
    </div>
  )}
</div>
        </div>

        {sidebarOpen && <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" aria-label="Close navigation" onClick={()=>setSidebarOpen(false)} className="absolute inset-0 bg-black/40" />
          <div className="relative h-dvh w-72 max-w-[85vw] bg-white shadow-xl dark:bg-[#06071B]">
            <Sidebar 
                filter={filter} 
                setFilter={setFilter} 
                loggedout={true}
                onClose={()=>setSidebarOpen(false)}
                />
                
          </div>
        </div>}
                  
      </div>


   <div className='mt-3 min-w-0'>
    {
      filter=="trash" ? <div 
                className='bg-red-100 dark:bg-white/10 text-red-500 border border-white/20 p-4 w-full rounded-4xl text-center text-sm'>
         <span className='text-xl font-medium'>Caution:</span> Items moved to Trash will be permanently deleted after 30 days. You can restore them anytime before then.</div>
      : <div className='hidden items-center justify-between gap-4 py-4 md:flex'>
        <div className='dark:text-white  flex relative min-w-0 w-full max-w-xl'>
          <input
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className='outline outline-gray-300 dark:outline-lime-50  rounded px-2 py-2 pr-14 min-w-0 truncate '
           type="text"
           placeholder='Search anything...'
            />
        </div>
        <div className='flex flex-wrap items-center gap-3'>
        <Button 
          style='dark:bg-white/10 text-white backdrop-blur-md border border-white/20 shadow-lg transition-all'
          onClick={()=>{setOpneModal(true)}}
          variant='primary'
          size="md" 
          text="Add Content" 
          startIcon={<PlusIcon size='md'/>}
    ></Button>
   <Button 
        style='dark:bg-white/10 dark:text-white backdrop-blur-md border border-white/20 shadow-lg transition-all' 
          onClick={shareBrain}
          variant='secondary'
          size="md" 
          text="Share Brain" 
          startIcon={<ShareIcon size='md'/>}
    ></Button>
     <div ref={profileRef} className="relative h-12 w-12">
  <button
    type="button"
    onClick={() => setOpenProfile(prev => !prev)}
    className="relative h-full w-full cursor-pointer"
  >
    <img
      className="h-full w-full rounded-full object-cover"
      src={avtar}
      alt="Profile"
    />

    <span className="absolute -bottom-0.5 right-1 h-4 w-4 rounded-full border-2 border-[#222022] bg-green-500" />
  </button>

  {openProfile && (
    <div className="absolute right-0 top-full z-50 mt-2">
      <ProfileDropdown
          user={{
            name: user?.name,
            email: user?.email,
            avatar: avtar,
            hash,
          }}
          onProfileUpdate={handleProfileUpdate}
          onStopSharing={() => setHash(null)}
          onClose={() => setOpenProfile(false)}
        />
    </div>
  )}
</div>
     </div>
      </div>



    }
   
        {
          filteredContent.length > 0 || (creatingContent && filter !== "trash") ?  <div className='mt-5 grid min-w-0 grid-cols-1 gap-4 md:grid-cols-1 lg:grid-cols-2 lg:gap-6 xl:grid-cols-4'> {
      creatingContent && filter !== "trash" && <article aria-busy="true" aria-label="New content loading" className="h-124 min-w-0 animate-pulse overflow-hidden rounded-[20px] border border-violet-200 bg-white p-4 shadow-sm dark:border-violet-400/20 dark:bg-[#10142b] sm:p-5">
        <div className="flex items-center justify-between gap-3"><div className="h-8 w-20 rounded-full bg-slate-200 dark:bg-white/10" /><div className="flex gap-2"><div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-white/10" /><div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-white/10" /></div></div>
        <div className="mt-4 aspect-video rounded-xl bg-slate-100 dark:bg-white/5" />
        <div className="mt-5 h-5 w-3/4 rounded bg-slate-200 dark:bg-white/10" />
        <div className="mt-3 space-y-2"><div className="h-3 w-full rounded bg-slate-100 dark:bg-white/5" /><div className="h-3 w-5/6 rounded bg-slate-100 dark:bg-white/5" /><div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-white/5" /></div>
        <div className="mt-7 border-t border-slate-200 pt-4 dark:border-white/10"><div className="h-3 w-1/2 rounded bg-slate-100 dark:bg-white/5" /></div>
      </article>
      }
      {
      filteredContent.map(({title,type,link, _id, metadata, createdAt, deletedAt, originalCreatedAt,ai,readingTime,wordCount})=><Card
                key={_id} 
                title={title} 
                type={type}
                _id={_id}
                metadata={metadata} 
                link={link}
                refresh={refresh} 
                trashRefresh={trashRefresh}
                createdAt={createdAt}
                deletedAt={deletedAt}
                originalCreatedAt={originalCreatedAt}
                isTrash={filter=="trash"? true : false}
                summaries={ai.summaries}
                readingTime={readingTime}
                wordCount={wordCount}
                />
                
              )
      }
    </div> 
    : <div className='flex min-h-[50vh] items-center justify-center px-4 text-center text-lg font-medium dark:text-white sm:text-xl'>
          {
            filter === "trash"
                  ? "Trash is empty"
                  : filter === "all"
                  ? "No content available yet."
                  : `No ${filter} content found`
                        }
      </div>
        }
    
   </div>
   </main>
    </div>
  )
}
