import Link from "next/link"
import Image from "next/image"
import { CiLinkedin } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const Footer = () => {
    return (
    <footer className="bg-[#fcfafa] mt-20 max-w-7xl mx-auto rounded-b-lg p-6">
        <div>
            <div className="flex max-md:flex-col justify-between items-center gap-4">
                <div className="w-fit"><Image src="/brand-logo2.png" alt="highbrains logo" width={150} height={30}/></div>
                <div className="flex justify-center items-center gap-6">
                    <Link className="" href="/">Home</Link>
                    <Link className="" href="/">Services</Link>
                    <Link className="" href="/">Contact</Link>
                </div>
            </div>
            <div className="mt-6 flex max-md:flex-col-reverse gap-6 justify-between items-center">
                <p>2025 C Highbrains Software Solutions. All rights reserved</p>
                <div className="flex items-center gap-6 text-xl font-semibold text-accent">
                    <CiLinkedin  className="text-2xl font-bold"/>
                    <FaInstagram/>
                    <BsTwitterX/>
                </div>
            </div>
        </div>
    </footer>
    )
}

export default Footer 