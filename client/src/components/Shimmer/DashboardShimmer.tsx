import { ContentShimmer } from "./ContentShimmer";
import { SidebarShimmer } from "./SidebarShimmer";

export function DashboardShimmer(){
    return(
        <div>
            <div className='fixed inset-y-0 left-0 hidden h-dvh w-72 border border-gray-200 bg-white dark:bg-linear-to-bl from-slate-900 to-[#06071B] md:flex'>
            <SidebarShimmer/>
            </div >
            <div className="dark:bg-linear-to-bl from-slate-900 to-[#06071B]">
                <ContentShimmer/>
            </div>
                
            
        </div>
    )
}
