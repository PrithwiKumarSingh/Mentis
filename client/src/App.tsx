import { BrowserRouter, Routes, Route } from "react-router-dom"
import {lazy, Suspense, useEffect} from "react";
import { DashboardShimmer } from "./components/Shimmer/DashboardShimmer";
import HomeRoute from "./pages/HomeRoute";

const Dashboard = lazy(() =>
  import("./pages/Dashboard").then((module) => ({
    default: module.Dashboard,
  }))
);
const Auth = lazy(()=> import("./pages/Auth"))
const ShareBrain = lazy(()=> import("./pages/ShareBrain"))



const App = () => {
  useEffect(() => {
    let redirecting = false;
    function redirectSignedOutDashboard() {
      const isSignedOut = localStorage.getItem("mentis.signed-out") === "true";
      if (!redirecting && isSignedOut && window.location.pathname === "/dashboard") {
        redirecting = true;
        document.documentElement.style.visibility = "hidden";
        window.location.replace("/");
      }
    }
    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) redirectSignedOutDashboard();
    }

    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("popstate", redirectSignedOutDashboard);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("popstate", redirectSignedOutDashboard);
    };
  }, []);

  return(
    <BrowserRouter>
    <Suspense fallback={<DashboardShimmer/>}>
      <Routes>
          <Route path="/" element={<HomeRoute/>} />
          <Route path="/auth/google" element={<Auth/>}></Route>
          <Route path="/signin" element={<Auth/>}></Route>
          <Route path="/signup" element={<Auth/>}></Route>
          <Route path="/dashboard" element={<Dashboard/>}></Route>
          <Route path="/share/:hash" element={<ShareBrain/>} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
