import React from 'react';

const Services = () => {
    return (
        <div className='bg-white max-w-[1440px] mx-auto py-16'>
            <h2 className='font-geom uppercase text-black font-medium text-4xl text-center'>core services</h2>

            <div className="flex justify-center my-6">
                <div className="h-0.5 w-30 bg-blue-400"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-24 gap-10">
                <div>
                    <div className='flex justify-center gap-20'>
                        <img src="/06-tools-1.jpg" alt="" />
                    </div>
                    <h2 className='text-black my-7 uppercase text-2xl text-center'>beautiful design</h2>
                    <p className='text-center text-gray-500 px-10'>Beautiful web design goes beyond visuals—it crafts intuitive experiences. Thoughtful layouts, engaging interactions, and accessible content work in harmony to guide users and build trust.</p>
                </div>
                <div>
                    <div className='flex justify-center'>
                        <img src="/06-tools-2.jpg" alt="" />
                    </div>
                    <h2 className='text-black my-7 uppercase text-2xl text-center'>Web Development</h2>
                    <p className='text-center text-gray-500  px-10'>Web development builds your site's core structure and logic. It transforms beautiful design into a fully functional, fast, and secure digital experience for every user.</p>
                </div>
                <div>
                    <div className='flex justify-center'>
                        <img src="/06-tools-3.jpg" alt="" />
                    </div>
                    <h2 className='text-black my-7 uppercase text-2xl text-center'>24/7 support</h2>
                    <p className='text-center text-gray-500 px-10'>24/7 Support ensures your website never sleeps. Our development team provides round-the-clock monitoring and rapid assistance, guaranteeing peak performance, security.</p>
                </div>
            </div>
        </div>
    );
};

export default Services;