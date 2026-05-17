import Link from "next/link";
import { 
  Home, Building2, PlusCircle, BookOpen, 
  Bookmark, UserCircle, Bell, PenBox,
  GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button";

const sidebarNavItems = [
  {
    title: "Home",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Companies",
    href: "/companies",
    icon: Building2,
  },
  {
    title: "Add Experience",
    href: "/experience/add",
    icon: PlusCircle,
  },
  {
    title: "Resources",
    href: "/dashboard/resources",
    icon: BookOpen,
  },
  {
    title: "Saved Posts",
    href: "/dashboard/saved",
    icon: Bookmark,
  },
  {
    title: "My Contributions",
    href: "/dashboard/contributions",
    icon: PenBox,
  },
  {
    title: "Notifications",
    href: "/dashboard/notifications",
    icon: Bell,
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: UserCircle,
  },
];

export function Sidebar() {
  return (
    <aside className="sticky top-0 h-screen w-64 flex-col border-r bg-background hidden md:flex">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="font-poppins font-bold text-xl tracking-tight">PlaceMate</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-2 px-4">
          {sidebarNavItems.map((item, index) => (
            <Link key={index} href={item.href}>
              <span className="group flex w-full items-center rounded-md border border-transparent px-3 py-2 hover:bg-muted hover:text-foreground text-sm font-medium text-muted-foreground transition-colors">
                <item.icon className="mr-3 h-4 w-4" />
                {item.title}
              </span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t">
        <div className="flex items-center gap-3 px-3 py-2 cursor-pointer rounded-md hover:bg-muted transition-colors">
          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">John Doe</span>
            <span className="text-xs text-muted-foreground mt-1">m@example.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
