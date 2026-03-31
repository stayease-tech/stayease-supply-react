import { FiMenu } from "react-icons/fi";
import { IoPersonSharp } from "react-icons/io5";
import { FaRegBuilding, FaArrowLeft } from "react-icons/fa";
import { MdOutlineStickyNote2 } from "react-icons/md";
import { MdMeetingRoom } from "react-icons/md";
import { useLocation, Link } from "react-router-dom";

export default function Sidebar({ toggleSidebar, isExpanded }) {
    const location = useLocation();

    const menuItems = [
        // { name: "Home", icon: <FiHome />, link: "/supply/supply-home" },
        { name: "Owners", icon: <IoPersonSharp />, link: "/supply/supply-owner-table" },
        { name: "Properties", icon: <FaRegBuilding />, link: "/supply/supply-property-table" },
        { name: "Rooms", icon: <MdMeetingRoom />, link: "/supply/supply-room-table" },
        { name: "Expenses", icon: <MdOutlineStickyNote2 />, link: "/supply/supply-expense-table" },
        // { name: "Settings", icon: <FiSettings />, link: "#" },
    ];

    return (
        <div
            className={`min-h-screen bg-[#000000] border-r-2 border-[#eba312] text-white p-5 duration-300 fixed z-[100] left-0 top-0 ${isExpanded ? "w-64" : "w-16"}`}
        >
            <div className="text-right">
                <button onClick={toggleSidebar} className="text-2xl hover:text-[#eba312]">
                    {isExpanded ? <FaArrowLeft /> : <FiMenu />}
                </button>
            </div>

            <ul className="mt-10 space-y-4">
                {menuItems.map((item, index) => (
                    <li key={index}>
                        <Link
                            to={item.link}
                            className={`flex items-center space-x-3 ${isExpanded ? "hover:bg-[#282b38] p-3" : "py-3"} rounded-md hover:text-[#eba312] ${location.pathname === item.link ? (isExpanded ? "bg-[#282b38] text-[#eba312]" : "text-[#eba312]") : ""}`}
                        >
                            <span className="text-xl">{item.icon}</span>
                            {isExpanded && <span className="text-sm">{item.name}</span>}
                        </Link>
                    </li>
                ))}
            </ul>
        </div >
    );
}
