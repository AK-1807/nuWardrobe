"use client"

import React, { useState, useRef, useEffect } from 'react'
import { useKeenSlider } from 'keen-slider/react'
import 'keen-slider/keen-slider.min.css'

export default function HeroBanner({hb}) {
    // console.log(hb)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const sliderRef = useRef(null)
  const [sliderInstanceRef, slider] = useKeenSlider(
    {
      loop: true,
      slides: {
        perView: 1,
        spacing: 15,
      },
      slideChanged(slider) {
        setCurrentSlide(slider.track.details.rel)
      },
      created() {
        setLoaded(true)
      },
    }
  )
//   useEffect(() => {
//     let interval
//     if (slider) {
//       interval = setInterval(() => {
//         slider.current?.next()
//       }, 5000) 
//     }
//     return () => clearInterval(interval)
//   }, [slider])

  return (
    <section className={`banner min-h-[500px] flex flex-wrap`}>
       
            
        <div ref={sliderInstanceRef} className="keen-slider w-full">
            {hb.slides.map((slide, index) => (
                <div key={index} className="keen-slider__slide number-slide">
                <img src={`https://dev-nuwardrobe.pantheonsite.io/${slide?.image?.node?.filePath}`} alt={slide?.image?.node?.altText} className="w-full h-full object-cover" />
                </div>
            ))}
        </div>
        {loaded && slider && (
            <>
            <Arrow
                left
                onClick={() => slider.current?.prev()}
                disabled={false}
            />
            <Arrow
                onClick={() => slider.current?.next()}
                disabled={false}
            />
            </>
        )}
        <div className="container">
            {loaded && slider && (
                <div className="dots flex justify-center my-4">
                {hb.slides.map((_, idx) => (
                    <button
                    key={idx}
                    onClick={() => slider.current?.moveToIdx(idx)}
                    className={`mx-1 h-2 w-2 rounded-full ${
                        currentSlide === idx ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                    />
                ))}
                </div>
            )}
        </div> 
    </section>
  )
}


function Arrow({ left, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      className={`arrow absolute top-1/2 transform -translate-y-1/2 z-10 p-2 text-white text-[25px] font-[900] cursor-pointer shadow ${
        left ? 'left-2' : 'right-2'
      }`}
      aria-label={left ? 'Previous slide' : 'Next slide'}
      disabled={disabled}
    >
      {left ? (<i className="fa-solid fa-angle-left"></i>) : (<i className="fa-solid fa-angle-right"></i>)}
    </button>
  )
}