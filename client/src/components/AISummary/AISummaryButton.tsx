import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface Props{
    onClick:()=>void;
}

export default function AISummaryButton({
    onClick
}:Props){

    return(

        <motion.button

            whileHover={{
                scale:1.03
            }}

            whileTap={{
                scale:.97
            }}

            onClick={onClick}
            type="button"
            aria-label="Open AI summary"
            className="hover:cursor-pointer grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-[#090c1c]/70 text-violet-300 transition duration-200 hover:border-violet-400/40 hover:bg-violet-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 lg:h-9 lg:w-9 xl:h-8 xl:w-8"
        >

            <Sparkles className="h-4 w-4" />

        </motion.button>

    )

}
