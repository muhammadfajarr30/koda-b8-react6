import { AppWindowIcon, Bell, Edit, LayoutDashboard, Menu, Search } from "lucide-react";
import React from "react";

const Navbar = () => {
  return (
    <div>
      <div className="bg-white px-6 py-3 shadow-md flex justify-between items-center">
        <div className="flex gap-2">
        <div className="text-xl flex items-center gap-2 font-bold">
          <Menu color="gray" size={20} />
          Medium
        </div>
        <div>
          <form className="relative">
            <button>
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </button>

            <input
              type="text"
              placeholder="Search..."
              className=" border border-gray-300 rounded-xl outline-none py-1 pl-10 pr-4"
            />
          </form>
        </div>
        </div>
        <div className="flex items-center gap-6">
          
          <button  className="bg-black text-white rounded-3xl flex gap-1 p-2">
            <LayoutDashboard size={20} />
            Get app
          </button>
          <button className="text-gray-500  flex items-center gap-1 font-light">
            <Edit size={20} strokeWidth={1}/>
            Write
          </button>
          <button className="text-gray-500">
            <Bell strokeWidth={1}/>
          </button>
          <div className="text-blue-500 bg-blue-50 w-10 h-10 font-semibold rounded-full flex items-center justify-center">
            M
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
