import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaRegPlayCircle } from "react-icons/fa";

export function CTA(){
    return (
        <div className="grid grid-cols-1 gap-6 rounded-3xl bg-[#4C38E3] px-5 py-6 text-white sm:px-8 md:gap-8 md:py-10 lg:mx-12 lg:grid-cols-2 lg:px-14 xl:mx-22">
                        <div className="max-w-md text-start">
                            <div className=" text-2xl md:text-4xl font-bold ">Ready to build your second brain?</div>
                            <div>
                                Join More than ten people who already organizing their knowledge with Mentis.
                            </div>
                        </div>
                        <div className="my-4 flex flex-wrap gap-2 sm:my-8 sm:flex-nowrap md:gap-6">
                                    <Link className="min-w-0 flex-1 sm:flex-none" to={"/auth/google"}>
                                    <Button style="w-full justify-center bg-white px-3 text-sm dark:bg-gray-800 dark:text-[#4C38E3] sm:text-base md:px-4 md:text-xl" size="md" variant="primary" text={"Start"} endIcon={<IoIosArrowRoundForward size={32}/>} />
                                    </Link>
                                    <Link className="min-w-0 flex-1 sm:flex-none" to={"/auth/google"}>
                                    <Button style="w-full justify-center px-3 text-sm text-white sm:text-base md:px-4 md:text-xl" size="md" variant="ternary" text={"View Demo"} startIcon={<FaRegPlayCircle/>} />
                                    </Link>
                        </div>
                    </div>
    )
}
