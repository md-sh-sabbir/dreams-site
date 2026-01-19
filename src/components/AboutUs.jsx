import React from 'react';

export default function AboutUs() {
  const timeline = [
    {
      date: "JULY 2010",
      title: "OUR HUMBLE BEGINNINGS",
      description: "Our humble beginnings, fueled by passion and a single computer, taught us the core principles of resilient coding and client-focused solutions that still guide every project we undertake today.",
      image: "/timeline-1.jpg",
      align: "left"
    },
    {
      date: "JANUARY 2011",
      title: "FACING STARTUP BATTLES",
      description: "We intimately understand the startup battles you face, from tight budgets to rapid scaling. Our development strategies are battle-tested to build robust, scalable solutions that help you thrive.",
      image: "/timeline-2.jpg",
      align: "right"
    },
    {
      date: "DECEMBER 2012",
      title: "ENTER THE DARK DAYS",
      description: "Enter the dark days of server crashes, security breaches, or lost traffic. Our crisis management and expert intervention provide the urgent solutions needed to restore stability and protect your business.",
      image: "/timeline-3.jpg",
      align: "left"
    },
    {
      date: "FEBRUARY 2014",
      title: "OUR TRIUMPH",
      description: "Our triumph is measured by your success. We celebrate every launched platform, surpassed performance goal, and client victory, knowing our code and partnership helped build a resilient digital foundation.",
      image: "/timeline-4.jpg",
      align: "right"
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ABOUT US
          </h2>
          <div className="h-0.5 w-30 bg-blue-400 mx-auto my-6"></div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-200 hidden md:block"></div>

          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-24">
            {timeline.map((item, index) => (
              <div key={index} className="relative">
                {/* Mobile View */}
                <div className="md:hidden flex flex-col items-center text-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-4 border-gray-100 shadow-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Desktop View */}
                <div className="hidden md:grid md:grid-cols-2 gap-12 items-center">
                  {item.align === "left" ? (
                    <>
                      {/* Left Side Content */}
                      <div className="text-right pr-8">
                        <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Center Circle with Image */}
                      <div className="relative flex justify-start pl-8">
                        <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-gray-300 rounded-full z-10"></div>
                        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Center Circle with Image */}
                      <div className="relative flex justify-end pr-8">
                        <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-gray-300 rounded-full z-10"></div>
                        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Right Side Content */}
                      <div className="text-left pl-8">
                        <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Circle Button */}
          <div className="flex justify-center mt-16">
            <button className="w-32 h-32 rounded-full bg-cyan-400 hover:bg-cyan-500 transition-colors duration-300 flex flex-col items-center justify-center text-white shadow-lg z-10">
              <span className="text-xs font-semibold">OUR</span>
              <span className="text-xs font-semibold">STORY</span>
              <span className="text-xs font-semibold">CONTINUES</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}