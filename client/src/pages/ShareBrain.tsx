
import { useParams } from "react-router-dom"
import { Sidebar } from "../components/ui/Sidebar"
import { BACKEND_URL } from "../config"
import axios from "axios";
import { useEffect, useState } from "react";
import { Card } from "../components/ui/Card"
import { DashboardShimmer } from "../components/Shimmer/DashboardShimmer";
import { LuBrainCircuit } from "react-icons/lu";
import { MdMenu } from "react-icons/md";
import type {Content} from "../types/content"



interface BrainData {
  username: string;
  content: Content[];
}

export default function ShareBrain() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  function getFirstName(name: string): string {
    const firstName = name.split(" ")[0];


    return (
      firstName.charAt(0).toUpperCase() +
      firstName.slice(1).toLowerCase()
    );
  }


  const [brainData, setBrainData] = useState<BrainData | null>(null)

  const { hash } = useParams()

  useEffect(() => {
    async function BrainData() {
      const response = await axios.get(`${BACKEND_URL}/api/v1/brain/${hash}`);
      setBrainData(response.data);
    }

    BrainData();
  }, [])

  if (!brainData) {
    return <DashboardShimmer />
  }

  const filteredContent = filter == "all" ? brainData.content : brainData.content.filter((item: any) => item.type === filter);


  return (
    <div className="min-h-dvh w-full overflow-x-hidden">
      <div className='fixed inset-y-0 left-0 hidden h-dvh w-72 border-r border-gray-600 bg-white dark:bg-linear-to-bl from-[#06071B] to-[#06071B] md:block'>
        <Sidebar filter={filter} setFilter={setFilter} loggedout={false} />
      </div>

      <main className='min-h-dvh w-full min-w-0 bg-[#F9FBFC] p-3 dark:bg-linear-to-bl from-slate-900 to-[#06071B] sm:p-4 md:ml-72 md:w-[calc(100%-18rem)] md:px-6 lg:px-8 lg:py-8'>
        <div className='relative my-2 flex flex-wrap items-center justify-between gap-3 md:hidden'>
          <button type="button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10">
            {
              <MdMenu size={32} />
            }
          </button>
          <div className='flex items-center gap-1'>
            <div className='text-blue-700'>
              {
                <LuBrainCircuit size={30} />
              }
            </div>
            <div className='text-3xl font-semibold'>
              Mentis
            </div>
          </div>
          <div className="rounded bg-[#E0E7FF] px-3 py-2 text-sm font-bold text-[#4138BA] transition-all duration-150 sm:px-4">
            {

              "Save Brain"
            }
          </div>
          {sidebarOpen && <div className="fixed inset-0 z-50 md:hidden">
            <button type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} className="absolute inset-0 bg-black/40" />
            <div className="relative h-dvh w-72 max-w-[85vw] bg-white shadow-xl dark:bg-[#06071B]">
            <Sidebar
              filter={filter}
              setFilter={setFilter}
              onClose={() => setSidebarOpen(false)}
            />

            </div>
          </div>}

        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 max-w-full wrap-break-word rounded bg-[#E0E7FF] px-3 py-2 font-medium text-[#4138BA] sm:px-4">
            {

              `Welcome to ${getFirstName(brainData.username)}'s Digital Brain`
            }
          </div>
          <div className="hidden md:block bg-[#E0E7FF] px-4 py-2 rounded text-[#4138BA] cursor-pointer font-bold hover:scale-x-105 transition-all duration-150">
            {

              "Save Brain"
            }
          </div>

        </div>
        <div className='mt-5 grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4 md:mt-8'> {
          filteredContent.map(({ title, type, link, _id,ai, metadata, createdAt }) => <Card
            key={_id}
            title={title}
            type={type}
            _id={_id}
            metadata={metadata}
            link={link}
            createdAt={createdAt}
            isShare={true}
            summaries={ai.summaries}
          />
          )
        }
        </div>
      </main>
    </div>
  )
}
