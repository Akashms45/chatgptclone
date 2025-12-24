import React from "react";
import { IoMdImages } from "react-icons/io";
import { TbEdit, TbSearch } from "react-icons/tb";
import { GrAppsRounded } from "react-icons/gr";
import { FiBox } from "react-icons/fi";
import { MdOutlineAddCard } from "react-icons/md";
import { AiOutlineSlack } from "react-icons/ai";
export const SidebarItems = () => {
  const items = [
    {
      name: "New Chat",
      icon: <TbEdit className="size-7" />,
      route: "/home",
      shortcut: "Ctrl + Shift + O",
    },
    {
      name: "Search Chats",
      icon: <TbSearch className="size-7" />,
      route: "/home",
      shortcut: "Ctrl + K",
    },

    {
      name: "Your Year With ChatGPT",
      icon: <AiOutlineSlack className="size-7" />,
      route: "/year",
    },
    {
      name: "Images",
      icon: <IoMdImages className="size-7" />,
      route: "/images",
    },
    {
      name: "Apps",
      icon: <GrAppsRounded className="size-7" />,
      route: "/apps",
    },
    {
      name: "GPTs",
      icon: <FiBox className="size-7" />,
      route: "/gpts",
    },
    {
      name: "Projects",
      icon: <MdOutlineAddCard className="size-7" />,
      route: "/projects",
    },
  ];

  return (
    <div>
      {" "}
      {items.map((item, index) => (
        <div
          key={index}
          className="group flex items-center gap-4 px-4 py-2.5 mx-2 rounded-lg text-sm font-medium text-gray-200 hover:bg-[#2a2b32] transition cursor-pointer"
        >
          <span className="text-gray-200">{item.icon}</span>
          <span className="name text-lg font-medium ">{item.name}</span>
          <span className="ml-auto  text-sm text-gray-500 opacity-0 group-hover:opacity-100 transition">
            {item.shortcut}
          </span>
        </div>
      ))}
    </div>
  );
};
