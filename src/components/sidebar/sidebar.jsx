import { useState } from "react";
import { FiSidebar } from "react-icons/fi";
import { SiOpenai } from "react-icons/si";
import { SidebarItems } from "./sidebarItems";

export const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`bg-[#202123] ${
        !open ? "w-[350px]" : "w-0"
      } h-screen transition-all duration-500 ease-in-out overflow-hidden flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#3f4047] scrollbar-track-transparent  `}
    >
      {!open && (
        <div className="flex items-center justify-between px-4 py-4 ">
          <div className="hover:bg-[#2a2b32] rounded-lg p-2 cursor-pointer">
            <SiOpenai className="size-7 text-white" />
          </div>
          <div
            className="hover:bg-[#2a2b32] rounded-lg p-2 cursor-ew-resize"
            onClick={() => setOpen(!open)}
          >
            <FiSidebar className="text-gray-400 size-6" />
          </div>
        </div>
      )}

      <div className="">{!open && <SidebarItems />}</div>
    </div>
  );
};
