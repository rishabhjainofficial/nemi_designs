export default function Hero() {
  return (
    <section className="bg-white px-6 md:px-12 pt-12 pb-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Content */}
        <div className="flex flex-col">
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Interior
            <br />
            Design
          </h1>

          <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-xs">
            Step into a world where the art of Interior Design is meticulously
            crafted to bring together timeless elegance and cutting-edge
            modern innovation. Allowing you to transform your living spaces
            into the epitome of luxury and sophistication.
          </p>

          <div>
            <button className="bg-gray-900 text-white text-sm font-medium px-6 py-3 rounded hover:bg-gray-700 transition-colors">
              Start Project
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-12">
            <div>
              <p className="text-3xl font-bold text-gray-900">400+</p>
              <p className="text-xs text-gray-400 mt-1">Project Complete</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">600+</p>
              <p className="text-xs text-gray-400 mt-1">Satisfied Clients</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">100+</p>
              <p className="text-xs text-gray-400 mt-1">Unique Styles</p>
            </div>
          </div>
        </div>

        {/* Right Images */}
        <div className="relative h-full hidden md:block">
          {/* Top-right image */}
          <div className="absolute top-0 right-0 w-[55%] h-[55%] rounded-lg overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80"
              alt="Bright modern living room"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom-left image */}
          <div className="absolute bottom-0 left-0 w-[55%] h-[55%] rounded-lg overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80"
              alt="Modern sofa"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
