import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Section1 from "./components/section1";
import Section2 from "./components/section2";
import Section3 from "./components/section3";
import Section4 from "./components/section4";
import Section5 from "./components/section5";
import Section6 from "./components/section6";
import Section7 from "./components/section7";
import Footer from "./components/footer";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-start overflow-x-hidden">
      <header className="w-screen fixed z-999">
        <Navbar />
      </header>
      <section className="w-screen flex flex-col items-center justify-start">
        <Hero />
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Section7 />
        <Footer />
      </section>
      <div className="bg-amber-300 fixed bottom-13 md:bottom-5 right-5 p-2 rounded-full shadow-sm shadow-neutral-700">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.00002 10.5967C7.00002 10.1825 7.33581 9.84668 7.75002 9.84668H16.25C16.6642 9.84668 17 10.1825 17 10.5967C17 11.0109 16.6642 11.3467 16.25 11.3467H7.75002C7.33581 11.3467 7.00002 11.0109 7.00002 10.5967Z" fill="#323544"/>
          <path d="M7.75002 12.8467C7.33581 12.8467 7.00002 13.1825 7.00002 13.5967C7.00002 14.0109 7.33581 14.3467 7.75002 14.3467H12.75C13.1642 14.3467 13.5 14.0109 13.5 13.5967C13.5 13.1825 13.1642 12.8467 12.75 12.8467H7.75002Z" fill="#323544"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M2.50002 12.0957C2.50002 6.849 6.75332 2.5957 12 2.5957C17.2467 2.5957 21.5 6.849 21.5 12.0957C21.5 17.3424 17.2467 21.5957 12 21.5957H3.25002C2.94668 21.5957 2.6732 21.413 2.55711 21.1327C2.44103 20.8525 2.50519 20.5299 2.71969 20.3154L4.77303 18.262C3.35633 16.603 2.50002 14.4488 2.50002 12.0957ZM12 4.0957C7.58174 4.0957 4.00002 7.67742 4.00002 12.0957C4.00002 14.305 4.89463 16.304 6.34317 17.7526C6.48382 17.8932 6.56284 18.084 6.56284 18.2829C6.56284 18.4818 6.48382 18.6726 6.34317 18.8132L5.06068 20.0957H12C16.4183 20.0957 20 16.514 20 12.0957C20 7.67742 16.4183 4.0957 12 4.0957Z" fill="#323544"/>
        </svg>
      </div>
      <div className="flex items-center justify-center md:hidden w-full py-2 fixed bottom-0 bg-amber-300">
        <p className="text-md poppins">Register</p>
      </div>
    </main>
  )

}
