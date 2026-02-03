import { Outlet } from "react-router-dom";
import { useState } from "react";
import AdminSidebar from "./Sidebar";
import AdminHeader from "./Header";

function AdminLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="flex min-h-screen w-full">
      {/* Sidebar */}
      <AdminSidebar open={openSidebar} setOpen={setOpenSidebar} />

      {/* Right Section */}
      <div className="flex flex-1 flex-col border  relative">
        {/* Header */}
        <AdminHeader setOpen={setOpenSidebar}  />

        {/* Main Content */}
        <main className="flex-1 flex-col bg-muted/40 p-4 md:p-6 mt-[70px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;



// import { useState } from "react";

// import React from 'react'
// import AdminSidebar from './Sidebar';
// import AdminHeader from './Header';

// function Adminlayout () {

//  const [openSidebar,setOpenSidebar]= useState(false)



//   return (
//     <div className="flex min-h-screen w-full">
//       {/* Sidebar (left side) */}
//       <AdminSidebar open={openSidebar} setOpen={setOpenSidebar} />

//       {/* Right side: header + main content */}
//       <div className="flex flex-1 flex-col">
//         {/* Header at top */}
//         <AdminHeader setOpen={setOpenSidebar} className="sm:block lg:hidden" />

//         {/* Main content area */}
//         <main className="flex-1 bg-yellow-200 p-4 md:p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }

// export default Adminlayout;