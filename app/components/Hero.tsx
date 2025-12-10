import Image from "next/image"
const Hero = () => {
    return(
        <div className="bg-hero-gradient font-ubuntu min-h-[60vh] md:min-h-[75vh] lg:min-h-[85vh] flex justify-center items-center max-lg:pt-14 px-4">
            <div className=" mx-auto max-w-7xl flex max-lg:flex-col max-lg:justify-center justify-around items-center">
                <div className="flex-1 max-w-2xl space-y-10">
                <h1 className="text-3xl md:text-4xl leading-[2.5rem] md:leading-[3.5rem] font-bold text-slate-800 ">Expert Web Development Services for your Business</h1>
                <p className="text-slate-800 text-[1rem] md:text-[1.25rem] leading-auto capitalise">Partner with our experience team of web devlopers to build design solutions, e-commer solutions and web applications that deliver results</p>
         
                     <button className="px-6 py-2 rounded-lg bg-accent text-white/90">
          Get in touch
        </button>
            </div>
            <div className="flex-1">
                <Image height={500} width={600} src="/hero5.png" alt="hero image"/>
            </div>
            </div>
        </div>
    )
}

export default Hero