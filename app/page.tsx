import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Users, GraduationCap, PlayCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <Link href="/" className="font-poppins font-bold text-xl tracking-tight">
              PlaceMate
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="#companies" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Companies</Link>
            <Link href="#experiences" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Experiences</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link href="/register">
              <Button>Sign up</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background -z-10" />
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-bold font-poppins tracking-tight mb-6 mt-8 max-w-4xl mx-auto leading-tight">
              Crack your dream job with <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">real experiences</span>.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              PlaceMate is the ultimate platform to discover interview questions, read success stories, and prepare for top company placements.
            </p>
            <div className="flex items-center justify-center gap-4 flex-col sm:flex-row">
              <Link href="/companies">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25 rounded-full">
                  Explore Companies <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/experience/add">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full">
                  <PlayCircle className="mr-2 h-4 w-4" /> Share Experience
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section id="features" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold font-poppins tracking-tight">Why choose PlaceMate?</h2>
              <p className="text-muted-foreground mt-4">Everything you need to succeed in your placement season.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Building2, title: "Company Profiles", desc: "Detailed insights into hiring packages, bond structures, and interview timelines." },
                { icon: Users, title: "Peer Experiences", desc: "Read authentic, step-by-step interview rounds shared by recently placed seniors." },
                { icon: GraduationCap, title: "Preparation Resources", desc: "Access the exact questions asked and recommended study materials." }
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow group">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-poppins mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-background">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="font-poppins font-bold text-lg">PlaceMate</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} PlaceMate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
