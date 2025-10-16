import Image from "next/image";
import Phone from "../../../public/ex2.jpg";
import Gold from "../../../public/exg1.png";
import Oil from "../../../public/exg2.png";
import Eur from "../../../public/exg3.png";
import Us from "../../../public/exg4.png";
import AAPL from "../../../public/exg5.png";


export default function section1() {
    return <>
        <main className="w-full bg-[#070e20] py-20 flex flex-col items-center justify-start gap-5"> 
            <section className="flex flex-col items-center justify-center gap-5 ">
                <p className="text-2xl text-center font-semibold text-[#edf0f2]">Thrive in the gold, oil, indices, and <br/> crypto markets</p>
                <p className="text-sm text-center text-[#8e8f8f]">Trading conditions can make or break a strategy, that&apos;s why you need the best.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                    <div className="flex items-center justify-center bg-gray-100 px-1 rounded-sm border-2 border-gray-500">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19.7413 8.81869C19.6235 8.90869 17.5433 10.0628 17.5433 12.6291C17.5433 15.5974 20.1903 16.6475 20.2695 16.6735C20.2573 16.7375 19.849 18.1116 18.8739 19.5118C18.0044 20.7439 17.0964 21.974 15.715 21.974C14.3336 21.974 13.9781 21.1839 12.3834 21.1839C10.8293 21.1839 10.2768 22 9.01321 22C7.74964 22 6.86798 20.8599 5.85429 19.4598C4.68013 17.8156 3.73145 15.2613 3.73145 12.8371C3.73145 8.94872 6.2992 6.88648 8.82631 6.88648C10.1691 6.88648 11.2884 7.75458 12.1315 7.75458C12.9339 7.75458 14.1853 6.83449 15.7129 6.83449C16.2919 6.83449 18.3721 6.88648 19.7413 8.81869ZM14.9877 5.18832C15.6195 4.45025 16.0664 3.42614 16.0664 2.40204C16.0664 2.26003 16.0542 2.11601 16.0278 2C14.9999 2.038 13.777 2.67407 13.0395 3.51615C12.4606 4.16422 11.9202 5.18832 11.9202 6.22642C11.9202 6.38247 11.9466 6.53845 11.9588 6.58844C12.0238 6.60047 12.1294 6.61446 12.2351 6.61446C13.1574 6.61446 14.3173 6.00639 14.9877 5.18832Z" fill="#323544"/>
                        </svg>
                        <div className="flex flex-col items-start justify-start">
                            <p className="text-[0.6rem]">Download on the</p>
                            <p className="text-[0.6rem]">App Store</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-center bg-gray-100 px-1 rounded-sm border-2 border-gray-500">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.88626 2L13.6994 10.8115L15.9736 8.53729C12.866 6.65184 8.70388 4.12253 6.83204 2.98532L5.57797 2.22559C5.35633 2.09056 5.11897 2.01784 4.88626 2ZM3.54099 3.05499C3.52315 3.15181 3.50781 3.24911 3.50781 3.35357V20.7675C3.50781 20.8405 3.5225 20.9085 3.53269 20.9782L12.4985 12.0125L3.54099 3.05499ZM17.4682 9.44464L14.9004 12.0125L17.4234 14.5355C18.7602 13.7252 19.686 13.1626 19.7888 13.1006C20.2432 12.8229 20.4998 12.4039 20.4921 11.9461C20.4854 11.4968 20.2287 11.0951 19.7921 10.848C19.6945 10.7919 18.7812 10.2404 17.4682 9.44464ZM13.6994 13.2134L4.91281 22C5.08352 21.9703 5.25401 21.9194 5.41707 21.8208C5.64301 21.6833 11.746 17.9805 15.9288 15.4428L13.6994 13.2134Z" fill="#323544"/>
                        </svg>
                        <div className="flex flex-col items-start justify-start ">
                            <p className="text-[0.6rem]">Get it on</p>
                            <p className="text-[0.6rem]">Google Play</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="flex flex-col sm:flex-row items-center justify-center gap-5 py-5">
                <div className="flex flex-col items-center justify-center gap-5">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-md text-center poppins font-semibold text-[#edf0f2]">Instant Withdrawals</p>
                        <p className="text-xs text-center text-[#8e8f8f]">Funds sent within seconds with seamless <br/> transactions.¹</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-md text-center poppins font-semibold text-[#edf0f2]">Unmatched spread</p>
                        <p className="text-xs text-center text-[#8e8f8f]">Trade with spreads that remain tight and <br/> stable, even during market news.</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-md text-center poppins font-semibold text-[#edf0f2]">24/7 live support</p>
                        <p className="text-xs text-center text-[#8e8f8f]">Get answers in minutes via phone, live chat <br/> or email, in 14 languages.</p>
                    </div>
                </div>
                <div className="h-100 w-60">
                    <Image src={Phone} width={30} height={70} alt="exPhone" className="w-full h-full"/>
                </div>
                <div className="flex flex-col items-center justify-center gap-5">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-md text-center poppins font-semibold text-[#edf0f2]">Swap-free trading</p>
                        <p className="text-xs text-center text-[#8e8f8f]">Hold overnight positions for free on most <br/> popular assets. T&Cs apply.</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-md text-center poppins font-semibold text-[#edf0f2]">More speed, less slippage</p>
                        <p className="text-xs text-center text-[#8e8f8f]">Trade with the most precise execution² in the <br/> market.</p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-md text-center poppins font-semibold text-[#edf0f2]">Best-in-class security</p>
                        <p className="text-xs text-center text-[#8e8f8f] ">Trade knowing your funds are kept safe in <br/> separate client accounts, with ironclad data <br/> protection.</p>
                    </div>
                </div>
            </section>
            <section className="flex flex-col items-center justify-center gap-6">
                <div className="flex flex-col items-center justify-center gap-3">
                    <p className="text-2xl text-center font-semibold text-[#edf0f2]">Trade assets from global markets</p>
                    <p  className="text-sm text-center text-[#8e8f8f]">Capitalize on every opportunity with the world&apos;s most popular assets.</p>
                </div>
                <div className="w-[90vw]">
                    {/* head */}
                    <div className="flex items-center justify-start gap-25 py-2">
                        <p className="text-xs text-[#8e8f8f] ">Instruments</p>
                        <p className="text-xs text-[#8e8f8f] ">Leverage</p>
                        <p className="text-xs text-[#8e8f8f] hidden sm:block">Avg. spread³, pips</p>
                        <p className="text-xs text-[#8e8f8f] hidden md:block">Swap-free</p>
                    </div>
                    {/* body */}
                    <div className="flex items-center justify-start py-3 border-t border-gray-300">
                        <div className="flex items-center justify-center gap-1 mr-10">
                            <Image src={Gold} width={20} height={20} alt="gold" className="rounded-full"/>
                            <div>
                                <p className="text-xs text-[#edf0f2]">XAUUSD</p>
                                <p className="text-xs text-[#8e8f8f]">Gold vs Us Dollar</p>
                            </div>
                        </div>
                        <p className="text-xs text-[#edf0f2] mr-30">Customable</p>
                        <p className="text-xs text-[#edf0f2] mr-35 hidden sm:block">11.2</p>
                        <p className="text-xs text-[#edf0f2] mr-30 hidden sm:block">Available</p>
                        <p className="text-xs text-[#edf0f2] hidden md:block">Metals</p>
                    </div>
                    <div className="flex items-center justify-start py-3 border-t border-gray-300">
                        <div className="flex items-center justify-center gap-1 mr-20">
                            <Image src={Oil} width={20} height={20} alt="gold" className="rounded-full"/>
                            <div>
                                <p className="text-xs text-[#edf0f2]">USOIL</p>
                                <p className="text-xs text-[#8e8f8f]">Crude Oil</p>
                            </div>
                        </div>
                        <p className="text-xs text-[#edf0f2] mr-40">1.1000</p>
                        <p className="text-xs text-[#edf0f2] mr-35 hidden sm:block">1.3</p>
                        <p className="text-xs text-[#edf0f2] mr-35 hidden sm:block">Available</p>
                        <p className="text-xs text-[#edf0f2] hidden md:block">Energies</p>
                    </div>
                    <div className="flex items-center justify-start py-3 border-t border-gray-300">
                        <div className="flex items-center justify-center gap-1 mr-10">
                            <Image src={Eur} width={20} height={20} alt="gold" className="rounded-full"/>
                            <div>
                                <p className="text-xs text-[#edf0f2]">EURUSD</p>
                                <p className="text-xs text-[#8e8f8f]">Euro vs US Dollar</p>
                            </div>
                        </div>
                        <p className="text-xs text-[#edf0f2] mr-35">Customable</p>
                        <p className="text-xs text-[#edf0f2] mr-30 hidden sm:block">0.6</p>
                        <p className="text-xs text-[#edf0f2] mr-30 hidden sm:block">Available</p>
                        <p className="text-xs text-[#edf0f2] hidden md:block">Currencies</p>
                    </div>
                    <div className="flex items-center justify-start py-3 border-t border-gray-300">
                        <div className="flex items-center justify-center gap-1 mr-7">
                            <Image src={Us} width={20} height={20} alt="gold" className="rounded-full"/>
                            <div>
                                <p className="text-xs text-[#edf0f2]">US30</p>
                                <p className="text-xs text-[#8e8f8f]">US Wall Street 30 Index</p>
                            </div>
                        </div>
                        <p className="text-xs text-[#edf0f2] mr-40">1.400</p>
                        <p className="text-xs text-[#edf0f2] mr-30 hidden sm:block">0.5</p>
                        <p className="text-xs text-[#edf0f2] mr-30 hidden sm:block">Available</p>
                        <p className="text-xs text-[#edf0f2] hidden md:block">Indices</p>
                    </div>
                    <div className="flex items-center justify-start py-3 border-y border-gray-300">
                        <div className="flex items-center justify-center gap-1 mr-25">
                            <Image src={AAPL} width={20} height={20} alt="gold" className="rounded-full"/>
                            <div>
                                <p className="text-xs text-[#edf0f2]">AAPL</p>
                                <p className="text-xs text-[#8e8f8f]">Apple Inc.</p>
                            </div>
                        </div>
                        <p className="text-xs text-[#edf0f2] mr-40">1.20</p>
                        <p className="text-xs text-[#edf0f2] mr-32 hidden sm:block">1</p>
                        <p className="text-xs text-[#edf0f2] mr-30 hidden sm:block">Swap Applied</p>
                        <p className="text-xs text-[#edf0f2] hidden md:block">Stocks</p>
                    </div>
                </div>
                <div>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <button className="bg-yellow-300 rounded-sm py-2 px-4 text-xs font-semibold lg:text-sm lg:px-5 lg:py-2.5">Register</button>
                        <button className="bg-gray-300/50 backdrop-blur-lg rounded-sm py-2 px-4 text-xs font-semibold hover:border hover:border-gray-400 cursor-pionter transition-all duration-300 lg:text-sm lg:px-5 lg:py-2.5">Try free Demo</button>
                    </div>
                </div>
            </section>
        </main>
    </>
};
