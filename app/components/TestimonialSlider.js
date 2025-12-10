"use client"
import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination, Mousewheel, Autoplay, Navigation } from 'swiper/modules'
import { IoArrowBackOutline } from "react-icons/io5";
import { IoArrowForwardOutline } from "react-icons/io5";

const TestimonialSlider = () => {
  const swiperRef = useRef()
  const handleNext = () => {
    swiperRef.current.swiper.slideNext()
  }

  const handlePrev = () => {
    swiperRef.current.swiper.slidePrev()
  }

  const testimonials = [
    {
      name: "Frank",
      comment: "Working with HiStore was smooth and stress-free. The quality, speed, and attention to detail exceeded my expectations.",
    },
    {
      name: "James",
      comment: "I love the experience. Everything was clear, fast, and professional. I’ll definitely recommend their service to others",
    },
    {
      name: "Adekunle",
      comment: "Reliable, responsive, and truly skilled. This is the kind of service every customer wishes for.",
    },
    {
      name: "Judith",
      comment: "The service was exceptional from start to finish. Everything was handled with care and professionalism.",
    },
    {
      name: "Deborah",
      comment: "I’m impressed by the speed and quality. They understood exactly what I needed and delivered beyond expectations.",
    },
  ]

  return (
    <div className='px-4 mx-auto max-w-[500px] md:max-w-[90%] xl:max-w-[1200px]  flex justify-center items-center relative'>
            <div className="z-10 absolute top-60  flex gap-6 items-center ">
        <button
          className="flex justify-center items-center text-xl text-accent h-10 w-10 bg-transparent rounded-full border border-accent font-bold cursor-pointer"
          onClick={handlePrev}
        >
          <IoArrowBackOutline />
        </button>
        <button
          className="flex justify-center items-center text-xl text-accent h-10 w-10 bg-transparent rounded-full border border-accent font-bold cursor-pointer"
          onClick={handleNext}
        >
          <IoArrowForwardOutline />
        </button>
      </div>
      <Swiper
        ref={swiperRef}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 30,
          },
          760: {                                                     
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1280: {
            slidesPerView: 3,
            spaceBetween: 30,
          }
        }}
        mousewheel={true}
        pagination={{
          el: ".pagination",
          type: "bullets",
          clickable: true,
        }}
        modules={[Pagination, Mousewheel, Autoplay, Navigation]}
        className="my-swiper">
        {
          testimonials.map(({ name, comment }, i) =>
          (
            <SwiperSlide key={i} className="">
              <div className=' bg-hero-gradient p-6 rounded-xl text-center h-[200px] space-y-2'>
                <h3 className='text-lg font-semibold'>{name}</h3>
                <p className='text-[0.9rem] md:text-[1.1rem] font-semibold text-accent'>Executive manager</p>
                <p className='text-slate-600 text-center text-[0.9rem] md:text-[1rem] font-[500]'>{comment}</p>
              </div>
            </SwiperSlide>
          )

          )
        }
      </Swiper>
    </div>
  )
}

export default TestimonialSlider