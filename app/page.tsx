import { Navbar, Loader, Cursor, ScrollProgress, BackToTop } from "@/components/Chrome";
import { Hero, About, Skills, Projects, Experience, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      <Loader /><Cursor /><ScrollProgress /><Navbar />
      <main><Hero /><About /><Skills /><Projects /><Experience /><Contact /></main>
      <BackToTop />
    </>
  );
}
