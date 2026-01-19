import React from 'react';
import { FiSettings, FiStar, FiGlobe } from 'react-icons/fi';

export default function Portfolio() {
  const features = [
    {
      icon: <FiSettings size={24} />,
      title: "SAIL AWAY YOUR WORRIES",
      description: "Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt."
    },
    {
      icon: <FiStar size={24} />,
      title: "ALL-STAR SUPPORT TEAM",
      description: "Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt."
    },
    {
      icon: <FiGlobe size={24} />,
      title: "FULLY INTEGRATED SERVICE",
      description: "Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt."
    }
  ];

  return (
    <section className="max-w-[1440px] mx-auto py-16 md:py-24 relative overflow-hidden">
      {/* Background Decorative Image */}
      <div 
        className="absolute left-0 top-0 w-1/2 h-full bg-no-repeat bg-contain w-150"
        style={{
          backgroundImage: `url('/user-icon.jpg')`,
          backgroundPosition: 'right center'
        }}
      />
      
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              AMAZING PORTFOLIO
            </h2>
            
            <p className="text-gray-600 mb-4 leading-relaxed">
              Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt. Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt. Proin iaculis purus consequat.
            </p>

            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 text-gray-600">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/ipad.jpg"
              alt="iPad showing Treehouse Framework"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}