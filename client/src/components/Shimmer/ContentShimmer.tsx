import { CardShimmer } from "./CardShimmer"


export const ContentShimmer = () => {

  return (
  
    <div className='min-h-dvh w-full dark:bg-linear-to-bl from-slate-900 to-[#06071B]'>

   <div className='min-h-dvh w-full min-w-0 bg-[#F9FBFC] p-3 dark:bg-linear-to-bl from-slate-900 to-[#06071B] sm:p-4 md:ml-72 md:w-[calc(100%-18rem)] md:px-6'>

    
   <div className='mt-4 flex flex-wrap justify-between gap-2 md:justify-end'>
       <div className=" px-10 md:px-24 py-6 bg-gray-200 rounded-lg  hover:shadow-black/50 transition-all duration-300 animate-pulse"></div>
       <div className=" md:hidden px-16 md:px-24 py-6 bg-gray-200 rounded-lg  hover:shadow-black/50 transition-all duration-300 animate-pulse"></div>
       <div className=" px-10 md:px-24 py-6 bg-gray-200 rounded-lg  hover:shadow-black/50 transition-all duration-300 animate-pulse"></div>
       <div className='hidden md:block px-6 py-4 bg-gray-200 hover:shadow-black/50 transition-all duration-300 animate-pulse cursor-pointer  rounded-full'>
     </div>
  </div>

  <div className="mt-2">

      <div className='mt-5 grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4 md:mt-2 md:p-4 dark:bg-linear-to-bl from-slate-900 to-[#06071B]' >
        <CardShimmer/>
        <CardShimmer/>
        <CardShimmer/>
        <CardShimmer/>
        <CardShimmer/>
        <CardShimmer/>
        <CardShimmer/>
        <CardShimmer/>
        
      </div>
      
  </div>
        
    
   </div>
   </div>
  )
}
