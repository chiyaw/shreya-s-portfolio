import Sidebar from "@/Section/head";
import Hero from "@/Section/hero";
import Projects from "@/Section/Projects"

export default function Home() {
  return (
    
    <div className="flex min-h-screen w-full bg-white">
      
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Hero />
        <Projects/>
      </main>
    </div>
  );
}