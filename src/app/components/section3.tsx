import Image from "next/image";
import Pic1 from  "../../../public/ex1.jpg"


export default function section3() {
    return <>
        <main className="w-full bg-teal-600 flex items-center justify-start py-20 px-10 bg-cover bg-center bg-no-repeat bg-[url('/ex1.jpg')]">
            <div className="flex flex-col items-start justify-start gap-4">
                <div className="flex flex-col items-start justify-start gap-3">
                    <p className="poppins text-3xl text-[#edf0f2]">Exness Born to Trade <br/> podcast</p>
                    <p className="text-xs text-[#8e8f8f]">Hear from the pros on mastering emotions, building discipline, and <br/> staying focused. Catch the full series—plus a bonus episode with Kojo <br/> Forex.</p>
                </div>
                <button className="bg-yellow-300 rounded-sm py-2 px-4 text-xs font-semibold lg:text-sm lg:px-5 lg:py-2.5">Explore the episodes</button>
            </div>
        </main>
    </>
};