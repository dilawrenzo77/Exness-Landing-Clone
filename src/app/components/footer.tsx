import Image from "next/image";
import Logo from "../../../public/logo2.svg"

export default function footer() {
    return <>
        <main className="w-full px-10 pb-30 flex flex-col items-start justify-start gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4 sm:gap-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="text-[0.6rem] underline">Risk Disclosure</p>
                    <p className="text-[0.6rem] underline">Preventing Money Laundering</p>
                    <p className="text-[0.6rem] underline">Privacy Policy</p>
                    <p className="text-[0.6rem] underline">PAIA Manual</p>
                </div>
                <p className="text-[0.6rem] text-[#8e8f8f]">&copy; 2025 Exness</p>
            </div>
            <Image src={Logo} width={130} height={130} alt="logo"/>
        </main>
    </>
};