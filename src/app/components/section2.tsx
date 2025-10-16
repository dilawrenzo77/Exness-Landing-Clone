import Image from "next/image";
import Svg1 from "../../../public/ex9.svg";
import Svg2 from "../../../public/ex0.svg";
import Img from "../../../public/ex3.jpg";
import Img2 from "../../../public/ex4.jpg";


export default function section2() {
    return <>
        <main className="w-full py-20 space-y-20">
            <section className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-10 px-2">
                    <div className="w-[100vw] sm:w-fit px-2 sm:px-0">
                        <Image src={Img} width={350} height={500} alt="eef" className="rounded-sm w-full"/>
                    </div>
                    <div className="flex flex-col items-center sm:items-start justify-center space-y-4">
                        <div>
                            <Image src={Svg1} width={70} height={70} alt="eef"/>
                        </div>
                        <div className="space-y-2">
                            <p className="poppins text-2xl text-center sm:text-start">Sieze every opportunity</p>
                            <p className="text-xs text-center sm:text-start">Trade online anytime, anywhere. On web, mobile and desktop.</p>
                        </div>
                        <div className="flex flex-col items-center sm:items-start justify-start gap-2">
                            <p className="text-xs text-[#697074]">MetaTrader 5</p>
                            <p className="text-xs text-[#697074]">Exness Terminal</p>
                            <p className="text-xs text-[#697074]">Exness Trade app</p>
                        </div>
                    </div>
            </section>
            <section className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-10 px-2">
                <div className="flex flex-col items-center sm:items-start justify-center space-y-4">
                    <div>
                        <Image src={Svg2} width={70} height={70} alt="eef" />
                    </div>
                    <div className="space-y-2">
                        <p className="poppins text-2xl">Your security is our priority</p>
                        <p className="text-xs text-center sm:text-start">From secure payments to negative balance protection, you are <br/> covered from every angle.</p>
                    </div>
                    <div className="flex flex-col items-center sm:items-start justify-start gap-2">
                        <p className="text-xs text-[#697074]">Client protection</p>
                        <p className="text-xs text-[#697074]">Why Exness</p>
                    </div>
                </div>
                <div className="w-[100vw] sm:w-fit px-2 sm:px-0">
                    <Image src={Img2} width={350} height={500} alt="eef" className="rounded-sm w-full"/>
                </div>
            </section>
        </main>
    </>
};