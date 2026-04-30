'use client'
import { useState } from 'react'

const testimonials = [
  {
    quote:
      'Working with your design team was an absolute pleasure. The attention to detail and creativity exceeded my expectations. Thank you for making my home beautiful!',
    name: 'Sophie Carter',
    location: 'New York, USA',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    quote:
      'Exceptional service! From the initial consultation to the final reveal, your team demonstrated professionalism and a keen eye for design. Highly recommended!',
    name: 'James Bennett',
    location: 'Toronto, Canada',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    quote:
      'The transformation of our office space was beyond anything we imagined. Creative, functional, and beautifully executed. Our team productivity has increased enormously.',
    name: 'Maria Gonzalez',
    location: 'Madrid, Spain',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const visible = [
    testimonials[current % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
  ]

  return (
    <section className="bg-white px-6 md:px-12 py-16 border-t border-gray-100" id="testimonials">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Image + nav */}
        <div className="relative">
          <div className="rounded-xl overflow-hidden h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&q=80"
              alt="Interior space"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Arrow navigation */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrent((c) => (c + 1) % testimonials.length)}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col">
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our Customers
            <br />
            Say About Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visible.map((t, i) => (
              <div key={i} className="bg-gray-900 rounded-xl p-5 flex flex-col justify-between">
                {/* Quote mark */}
                <div className="text-white text-4xl leading-none mb-3 font-serif">"</div>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">{t.quote}</p>
                {/* Avatar */}
                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-white text-xs font-semibold">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
