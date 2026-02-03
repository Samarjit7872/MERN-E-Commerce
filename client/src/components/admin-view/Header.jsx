import { Menu, LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { logoutUser } from "@/store/auth-slice";


function AdminHeader({ setOpen }) {
  
  const dispatch =useDispatch();

  function handleLogout(){
    dispatch(logoutUser())
  }


  return (
    <header className="flex items-center border  justify-between px-6 py-3 bg-background  shadow-sm fixed top-0 right-0 left-[250px] z-50">
      {/* Left: Menu Button */}
      <div className="flex items-center">
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden text-gray-700 hover:text-gray-900"
        >
          <Menu className="text-gray-700" />
          <span className="sr-only">Toggle Menu</span>
        </button>
      </div>

      {/* Right: Logout Button */}
      <div className="ml-auto">
        <Button onClick={handleLogout}  
        className="inline-flex gap-2 items-center bg-red-500 hover:bg-red-600 text-white rounded-md px-4 py-2 text-sm font-medium shadow transition-colors">
          <LogOut />
          Log Out
        </Button>
      </div>
    </header>
  );
}

export default AdminHeader;


