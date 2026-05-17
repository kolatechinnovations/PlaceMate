import Link from 'next/link';
import { GraduationCap, LayoutDashboard, Building2, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="w-64 border-r bg-background flex flex-col items-start px-4 py-8 shrink-0">
        <Link href="/" className="flex items-center gap-2 px-2 mb-10 w-full hover:opacity-80 transition">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="font-poppins font-bold text-xl tracking-tight">PlaceMate</span>
          <span className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">Admin</span>
        </Link>
        <nav className="flex flex-col gap-2 w-full">
          <Button variant="ghost" asChild className="w-full justify-start">
            <Link href="/admin"><LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard</Link>
          </Button>
          <Button variant="ghost" asChild className="w-full justify-start">
            <Link href="/admin/companies"><Building2 className="mr-2 h-4 w-4" /> Manage Companies</Link>
          </Button>
        </nav>
        <div className="mt-auto w-full">
          <form action="/auth/logout" method="POST" className="w-full">
            <Button variant="ghost" type="submit" className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </Button>
          </form>
        </div>
      </aside>
      
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
