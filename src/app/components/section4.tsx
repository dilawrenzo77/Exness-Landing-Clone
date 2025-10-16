import Image from "next/image";
import Pic1 from "../../../public/ex6.png";
import Pic2 from "../../../public/ex7.png";
import Pic3 from "../../../public/ex8.png";


export default function section4() {
    return <>
        <main className="w-full flex flex-col items-center justify-center gap-10 py-25">
            <div className="flex flex-col items-center justify-center gap-4">
                <p className="poppins text-xl fonst-semibold text-center ">Keep up with Exness</p>
                <p className="text-sm text-center text-[#8e8f8f]">Stay on top of our news, product and technology updates, events, partnerships, <br/> and more.</p>
                <button className="bg-gray-200 rounded-sm py-2 px-4 text-xs font-semibold">Read more articles</button>
            </div>
            <div className="px-10 pb-9 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col items-start justify-start gap-5 w-fit h-[18rem] border border-neutral-200 hover:border-neutral-400 rounded-lg">
                    <div className="flex flex-col items-start justify-start gap-2">
                        <Image src={Pic1} width={250} height={100} alt="Image" className="object-cover rounded-t-lg"/>
                        <p className="px-1 bg-gray-200 rounded-lg w-fit text-[0.6rem] ml-3">Product</p>
                    </div>
                    <div className="ml-3 mb-3">
                        <p className="text-sm font-medium  poppins">Negative Balance Protection: <br/>Don&apos;t loose more than your <br/> balance </p>
                    </div>
                </div>
                <div className="flex flex-col items-start justify-start gap-5 w-fit h-[18rem] border border-neutral-200 hover:border-neutral-400 rounded-lg">
                    <div className="flex flex-col items-start justify-start gap-2">
                        <Image src={Pic2} width={250} height={100} alt="Image" className="object-cover rounded-t-lg"/>
                        <p className="px-1 bg-gray-200 rounded-lg w-fit text-[0.6rem] ml-3">Integrity</p>
                    </div>
                    <div className="ml-3 mb-3">
                        <p className="text-sm font-medium  poppins">Exness and Regulation: <br/>Building trust through local <br/> oversight </p>
                    </div>
                </div>
                <div className="hidden sm:flex flex-col items-start justify-start gap-5 w-fit h-[18rem] border border-neutral-200 hover:border-neutral-400 rounded-lg">
                    <div className="flex flex-col items-start justify-start gap-2">
                        <Image src={Pic3} width={250} height={100} alt="Image" className="object-cover rounded-t-lg"/>
                        <p className="px-1 bg-gray-200 rounded-lg w-fit text-[0.6rem] ml-3">Product</p>
                    </div>
                    <div className="ml-3 mb-3">
                        <p className="text-sm font-medium poppins">Exness 0% stop out: Helping <br/> traders set their own limit </p>
                    </div>
                </div>
            </div>
        </main>
    </>
};