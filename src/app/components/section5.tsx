export default function section5() {
    return <>
        <main className="relative w-full h-[20rem] md:h-[15rem] flex items-center justify-center bg-cover bg-center bg-no-repeat bg-[url('/ex5.jpg')]">
            <div className=" absolute bottom-[-55] mx-2 md:mx-0 flex flex-col md:flex-row items-center justify-center gap-8 bg-[#070e20] px-10 py-7 w-fit lg:w-[60%] rounded-sm mt-10">
                <div className="flex flex-col items-start justify-center gap-3">
                    <p className="text-2xl poppins text-[#edf0f2] text-center sm:text-start">Trade with a trusted broker today</p>
                    <p className="text-xs text-[#8e8f8f] text-center sm:text-start">See for yourself why Exness is the broker of choice for over 1 million traders <br/>  and 360,000+ partners.</p>
                </div>
                <div className="flex items-center justify-center gap-4">
                    <button className="bg-yellow-300 rounded-sm py-2 px-4 text-xs font-semibold lg:text-sm lg:px-5 lg:py-2.5">Register</button>
                    <button className="bg-gray-200 rounded-sm py-2 px-4 text-xs font-semibold lg:text-sm lg:px-5 lg:py-2.5">Sign In</button>
                </div>
            </div>
        </main>
    </>
};