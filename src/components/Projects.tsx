'use client'
import { useState } from 'react'

const items = [
  {
    title: 'Living Room Interior Design',
    content: 'Transform your living room into a luxurious retreat with our bespoke design services.',
  },
  {
    title: 'Commercial Office Room Interior Design',
    content: 'Create inspiring workspaces that boost productivity and reflect your brand identity.',
  },
]

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-white px-6 md:px-12 py-16 border-t border-gray-100" id="projects">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="rounded-xl overflow-hidden h-[420px]">
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80"
            alt="Beautiful living room design"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col">
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Designing Your Dream
            <br />
            With Brilliance
          </h2>

          <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-sm">
            Elevate your spaces with bespoke interior designs that reflect your unique style and
            aspirations, crafted with precision and brilliance for an unforgettable living experience.
          </p>

          {/* Accordion */}
          <div className="flex flex-col gap-0 border-t border-gray-200">
            {items.map((item, index) => (
              <div key={index} className="border-b border-gray-200">
                <button
                  className="w-full flex items-center justify-between py-4 text-left"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="text-sm font-medium text-gray-800">{item.title}</span>
                  <span className="text-gray-500 text-lg leading-none">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>
                {openIndex === index && (
                  <p className="text-sm text-gray-500 pb-4 leading-relaxed">{item.content}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button className="bg-gray-900 text-white text-sm font-medium px-6 py-3 rounded hover:bg-gray-700 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
