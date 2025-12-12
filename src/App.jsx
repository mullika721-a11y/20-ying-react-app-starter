import { useState } from "react";
import ViewToggleButton from "./components/ViewToggleButton";
import AdminHome from "./components/AdminHome";
import UserHome from "./components/UserHome";


export default function Home () {
  const [view, setView] = useState("");

  return (
    <div>
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-6 gap-y-6">
        <h1 className="p-6 font-extrabold text-5xl">
          Generation Thailand <br/>
          React - Assessment
        </h1>
        <div className="flex gap-x-50">
        <div className="px-4 py-4 rounded-lg font-extrabold flex justify-center items-center bg-white text-black shadow-md">
          <ViewToggleButton
            onClick={() => { setView("userhome"); }}
          >
            User Home View
          </ViewToggleButton>
          </div>

          <div className="px-4 py-4 rounded-lg font-extrabold flex justify-center items-center bg-white text-black shadow-md">
          <ViewToggleButton
            onClick={() => { setView("adminhome"); }}
          >
            Admin Home View
          </ViewToggleButton>
          </div>
        </div>

        {view === "userhome" && <UserHome/>}
        {view === "adminhome" && <AdminHome/> }
      </div>
      </div>
  );
}
