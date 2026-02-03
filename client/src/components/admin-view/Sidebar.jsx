import { Fragment } from "react";
import { Crown, LayoutDashboard, ShoppingBasket, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription} from "../ui/sheet";



const adminSidebarMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: <LayoutDashboard />,
  },
  {
    id: "products",
    label: "Products",
    path: "/admin/products",
    icon: <ShoppingBasket />,
  },
  {
    id: "orders",
    label: "Orders",
    path: "/admin/orders",
    icon: <ShoppingCart />,
  },
];

function MenuItems({ setOpen }) {
  const navigate = useNavigate();

  return (
    <nav className="mt-8 flex flex-col gap-2">
      {adminSidebarMenuItems.map((menuItem) => (
        <div
          key={menuItem.id}
          onClick={() => {
            navigate(menuItem.path);
            if (setOpen) setOpen(false); // ✅ safer toggle
          }}
          className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-lg text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {menuItem.icon}
          <span>{menuItem.label}</span>
        </div>
      ))}
    </nav>
  );
}

function AdminSidebar({ open, setOpen }) {
  const navigate = useNavigate();

  return (
    <Fragment>
      {/* ✅ Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64" onOpenAutoFocus={(e) => e.preventDefault()} >
          <SheetHeader className="border-b">
            <SheetTitle className="flex items-center gap-2 mt-5 mb-4 text-xl">
              <Crown size={28} />
              <span>Admin Panel</span>
            </SheetTitle>
            <SheetDescription>Manage admin sections easily</SheetDescription>
          </SheetHeader>

          <MenuItems setOpen={setOpen} />

        </SheetContent>
      </Sheet>

      {/* ✅ Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r bg-background p-6">
        <div
          onClick={() => navigate("/admin/dashboard")}
          className="flex cursor-pointer items-center gap-2 mb-6"
        >
          <Crown size={28} />
          <h4 className="text-2xl font-extrabold">Admin Panel</h4>
        </div>

        <MenuItems />
      </aside>
    </Fragment>
  );
}

export default AdminSidebar;






