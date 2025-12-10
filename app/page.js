import Image from "next/image";
import Hero from "./components/Hero";
import TestimonialSlider from "./components/TestimonialSlider";

export default function Home() {
  const projects = [
    {
      title: "Quaterz",
      details: "Quarter is a realestate platform that helps users buy, rent and sell their dream properties easily.",
      image: "/jhi-thumbnail.jpeg"
    },
    {
      title: "JH- Initiative",
      details: "An NGO dedicated to making positive impact in lives of individuals and communities in Kwara state.",
      image: "/jhi-thumbnail.jpeg"
    },
    {
      title: "Gadgetnest",
      details: "A realestate platform where users can search and purchase the latest gadgets and electronics.",
      image: "/jhi-thumbnail.jpeg"
    }
  ]

  const offers = [
    {
      title: "Mobile-first Design",
      details: "We start building site for mobile devices first, then we add on it to make tablet and desktop.",
      image: "/smartphone.png"
    },
    {
      title: "Fully Responsive",
      details: "We start building site for mobile devices first, then we add on it to make tablet and desktop.",
      image: "/responsive.png"
    },
    {
      title: "Search Engine Optimization",
      details: "We start building site for mobile devices first, then we add on it to make tablet and desktop.",
      image: "/seo.png"
    },
  ]

  const features = [
    {
      title: "Hosting Fee Included",
      details: "Hosting fee are built right into monthly payment",
      image: "/money.png"
    },
    {
      title: "Unlimited Edits",
      details: "Change anything you want and it will be done that day.",
      image: "/edit.png"
    },
    {
      title: "24/7 Customer Support",
      details: "Call direct anytime, day or night. No phone trees or automated response.",
      image: "/phone.png"
    },
    {
      title: "Web Design and Development",
      details: "Includes over 40 hours of design, development and testing",
      image: "/design.png"
    },
    {
      title: "Google Page Speed Score",
      details: "We can achieve a perfect Google page speed score, and boost your ranking",
      image: "/score.png"
    },
    {
      title: "Google Analytics",
      details: "We install Analytics to monitor traffic and where it come from.",
      image: "/analytics.png"
    }

  ]


  return (
    <div className="font-ubuntu">
      <Hero />
      <section id="home" className="max-w-7xl mx-auto mt-[4.5rem] p-4">
        <div>
          <h2 className=" text-2xl md:text-3xl font-bold text-center">Who we are</h2>
          <p className="max-w-2xl mx-auto mt-4 text-center text-[0.9rem] md:text-[1rem] font-semibold text-slate-600 leading-auto">We specialize in helping small businesses get more sales through user-friendly, highly converting websites. Every code is written from scratch to ensure the best performance. This brings more customers to your site and generates more revenue for your business</p>
        </div>

        <div className="bg-[#fcfafa] py-8  rounded-md mt-16 flex flex-col md:flex-row flex-wrap justify-center items-center md:gap-8 gap-10">
          {
            offers.map(({ title, details, image }, i) => (
              <div key={i} className="max-w-[400px] relative bg-hero-gradient p-4 rounded-md">
                <div className="inline-block bg-white -mt-10 mb-4 p-2 rounded-2xl border border-accent">
                  <Image src={image} alt={`${title} image`} width={50} height={50} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="text-slate-700 mt-4">
                    {details}
                  </p>
                </div>
              </div>
            ))
          }
        </div>
      </section>
      <section className=" bg-[#fcfafa] px-4 py-10  mt-[4.5rem]">
        <div className="p-12 bg-secondary max-w-7xl mx-auto rounded-md">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl leading-auto font-bold text-center">$0 Down, $150 Per Month, 6 Month Mnimum Contract</h2>
            <p className="mt-6 text-[0.9rem] md:text-[1rem] font-semibold text-slate-600 leading-auto text-center">$0 down for standard 5 pages small busines website. If you need more than that, then we have to do custom pricing based on the scope of work, number of additional pages, and time involved. You own your domain, content, listing and profiles. Cancel anytime with no fees or hassle.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 rounded-xl overflow-hidden mt-10">
            {
              features.map(({ title, details, image }, i) => (
                <div key={i} className={`${i % 2 ? 'bg-hero-gradient-second' : 'bg-hero-gradient'} p-8 flex flex-col justify-center items-center gap-6`}>
                  <div>
                    <Image src={image} alt="0 down payment" width={50} height={50} />
                  </div>
                  <h4 className="text-lg font-bold text-center">{title}</h4>
                  <p className="text-center">{details}</p>
                </div>
              ))

            }
          </div>
        </div>
      </section>
      <section id="portfolio" className="max-w-7xl mx-auto mt-[4.5rem] p-4">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <p className="text-lg text-accent font-semibold">Our portfolio</p>
          <h3 className="text-2xl md:text-3xl font-bold">Portfolio of our work in the past year</h3>
          <p className="text-[0.9rem] md:text-[1rem] font-semibold text-slate-600 leading-auto">Our portfolio demonstrate our expertise in solving complex design challenges, crafting seamless user flows and delivering visually stunning interfaces. Let us bring our design prowess into your project.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-fit mx-auto gap-10 mt-6">
          {
            projects.map(({ title, details, image }, i) => (
              <div key={i} className="max-w-[430px] bg-[#fcfafa] rounded-lg p-4 space-y-4">
                <h2 className="text-xl font-semibold text-accent">{title}</h2>
                <p className="text-[0.85rem] text-slate-600 font-[500]">{details}</p>
                <button className="bg-trasparent px-4 py-2 rounded-md border border-accent text-accent">Learn more</button>
                <div className="">
                  <Image src={image} alt={`${title} project image`} height={500} width={400} className="rounded-md" />
                </div>
              </div>
            ))
          }
        </div>
      </section>
      <section id="about" className="mt-[4.5rem] bg-[#fcfafa] py-10 ">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-6 max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center">About Us</h2>
            <p className="text-[1rem] font-semibold leading-auto text-slate-600 text-center">As a Web development Services, We Commited to Building Cutting edge Web Solutions that Drive Business Success</p>

          </div>
          <div className="lg:flex gap-10 justify-between max-lg:items-center space-y-6 mt-6">
            <div className="flex-1 flex justify-center ">
              <Image src="/testimonial.jpg" alt="about image" width={700} height={350} className="rounded-3xl w-full" />
            </div>
            <div className="flex-1">
              <p className="text-justify text-slate-600 text-[0.9rem] md:text-[1rem] font-semibold  leading-auto">At Highbrains Software solutions, we specialize in creaing custom web solutions that help business achieve theri online goals. Our team of experienced web developers, designers, and digital strategist work collaboratively to build websites, web applications, and e-commerce solutions that meets our clients' unque needs and deliver efficient result.<br /><br />Our mission is to provide our client with the tool they need to succeed in the online marketplace. We are dedicated to staying up-to-date with the latest web technologies and trends to ensure that we always delivering the highest quality work. We believe that eery business deserves a website that reflects their brand personality and effectively communicate their message to their target audience.
              </p>
              <button className="bg-trasparent px-4 py-2 rounded-md border border-accent text-accent mt-6">Get in touch</button>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="relative bg-[#fcfafa] rounded-r-full mt-[4.5rem] py-8 space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center">What Our Clients Say</h2>
          <p className="text-slate-600 text-center text-[0.9rem] md:text-[1rem] font-[500]">
            We deliver quality work that speaks for itself. Here’s what our clients think about their experience with us.
          </p>
          <div className="pt-4">
            <TestimonialSlider />
          </div>
        </div>

      </section>
    </div>
  );
}
