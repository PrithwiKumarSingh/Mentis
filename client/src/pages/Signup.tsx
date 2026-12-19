
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/CreateContentModal";
import { useRef, useState } from "react";
import axios from 'axios'
import { BACKEND_URL } from "../config";
import { Link, useNavigate } from "react-router-dom";
import { Slide, toast } from "react-toastify";
import {motion} from "motion/react"


export default function Signup(){

    const usernameRef = useRef <HTMLInputElement>(null);
    const passwordRef = useRef <HTMLInputElement>(null);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    async function singup(){
        try{
            setLoading(true);
        const username = usernameRef.current?.value.trim();
        const password = passwordRef.current?.value.trim();
        
        await axios.post(BACKEND_URL + "/api/v1/auth/signup", {username, password}, {withCredentials: true});

        navigate('/signin');
        toast("Sign up Successfully", {
                position : "bottom-right",
                theme : "colored",
                type : "success", 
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
            setLoading(false)
        }
    }


    return (
        <div className="flex min-h-dvh w-full items-center justify-center bg-[#dbd8d8] p-4 sm:p-8">
            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
             className="flex w-full max-w-md flex-col rounded-xl bg-white p-5 sm:p-8">
                <div className="text-3xl font-bold text-blue-400">
                    Sign up
                </div>
                <div className="text-md font-semibold text-slate-500">
                    Capture ideas before they disappear.
                </div>
            <div className="flex flex-col gap-2 mt-4  ">
                <Input referance={usernameRef} placeholder={"username"} />
                <Input referance={passwordRef} placeholder={"password"} />
            </div>
            <div className="text-md text-slate-600 mt-2 hover:text-red-600">
                <a href="/">Forgot password ?</a>
            </div>
            <div className="mt-6">
                <Button loading={loading} onClick={()=>singup()} variant="primary" text={loading ? "Creating account..." : "Sign up"} size="md" fullWidth={true} /> 
            </div>
            <div className="mt-4">
                Already have an account?
                <Link to={"/signin"} className="pl-1 font-medium hover:text-blue-900 transition-all duration-200 underline">
                      Sign in now!
                </Link>
            </div>
            </motion.div>
        </div>
    )
}
