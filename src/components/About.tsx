const steps = [
  {
    number: '01',
    title: 'Start Project',
    description:
      'Embark on your design adventure by initiating your project. Share your vision and set the stage for a bespoke design experience.',
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Craft',
    description:
      'Collaborate closely to achieve design excellence, refining your vision and crafting brilliance into every aspect of your space.',
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Execute',
    description:
      'Witness your vision becoming a reality as we execute the design plan with passion. Celebrate the joy of your newly transformed space.',
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <section className="bg-white px-6 md:px-12 py-16 border-t border-gray-100" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col">
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-10"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Designing Your Dream in
            <br />
            Three Simple Steps
          </h2>

          <div className="flex flex-col gap-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4 items-start">
                {/* Icon Circle */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center">
                  {step.icon}
                </div>
                {/* Text */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="rounded-xl overflow-hidden h-[420px]">
          <img
            src="https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=700&q=80"
            alt="Modern interior design space"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
