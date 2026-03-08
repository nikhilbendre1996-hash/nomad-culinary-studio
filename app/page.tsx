import Hero from "@/components/sections/Hero";
import MainNavbar from "@/components/layout/MainNavbar";

export default function Home() {
  return (
    <>
      <MainNavbar />
      <main>
        <Hero />
        <section className="min-h-screen bg-white" />
      </main>
    </>
  );
}
