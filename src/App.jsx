import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./App.css"

const MiniProject = () => {
  const container = useRef();
  const logoRef = useRef();
  const productRef = useRef();
  const buttonRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    // --- AAPKA CODE YAHAN SE SHURU HOTA HAI ---
    
    tl.to(logoRef.current, { 
        left: "50%", 
        xPercent: 400, // Bilkul center align karne ke liye
        opacity: 1, 
        duration: 1.2,
        ease: "power4.out" 
    })
    
    // 2. Product ko bounce karwayein
   .from(productRef.current, {duration:2.5,
ease: "bounce.out",
y: -500}, "-=0.4") // "-=0.4" ka matlab hai pichli animation khatam hone se thora pehle shuru ho jaye
    
    // 3. Button ko niche se laayein
    .from(buttonRef.current, { duration:2.5,
ease: "bounce.out",
y: -500
 });

    // --- AAPKA CODE YAHAN KHATAM HOTA HAI ---

  }, { scope: container });

  return (
    <div ref={container} className="h-screen bg-zinc-900 text-white flex flex-col items-center justify-between p-10">
      <nav className="w-full flex justify-start">
        <h2 ref={logoRef} className="text-2xl font-bold text-yellow-400">MY-BRAND</h2>
      </nav>

      <div ref={productRef} className="w-64 h-64 .bg-gradient-to-t from-blue-600 to-blue-400 rounded-2xl shadow-2xl flex items-center justify-center">
         <span className="text-4xl">🥤</span>
      </div>

      <button ref={buttonRef} className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold text-lg">
        BUY NOW
      </button>
    </div>
  );
};

export default MiniProject;