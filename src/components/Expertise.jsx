import React from 'react';
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineCloudUpload } from "react-icons/md";
import { FaRegStar } from "react-icons/fa";
import { MdOutlineLockOpen } from "react-icons/md";

const Expertise = () => {
    return (
        <div className='flex flex-col lg:flex-row justify-between bg-[#f7f7f7]'>
            <div className='max-w-6xl mx-auto py-20 px-5 md:px-10 lg:px-20'>
                <h1 className='font-monserrat font-bold text-4xl uppercase text-black'>other expertise</h1>
                <p className='text-gray-500 mt-5 text-center md:text-start'>Our other expertise extends beyond the code. We specialize in strategic SEO, content creation, and performance analytics to ensure <br /> your website not only functions flawlessly but also achieves its business goals.</p>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                    <div className='flex gap-5 py-10'>
                        <IoSettingsOutline size={120} color='gray' />
                        <div>
                            <h3 className='uppercase text-2xl text-black font-semibold'>Custom Setup</h3>
                            <p className='text-gray-500'>Custom setup tailors every aspect of your website's architecture and features to your specific needs, ensuring optimal performance and a unique competitive advantage.</p>
                        </div>
                    </div>
                    <div className='flex gap-5 py-10'>
                        <MdOutlineCloudUpload size={120} color='gray' />
                        <div>
                            <h3 className='uppercase text-2xl text-black font-semibold'>cloud control</h3>
                            <p className='text-gray-500'>Cloud control gives you centralized, secure management of your website's data and infrastructure from anywhere, ensuring optimal performance and effortless scalability on demand.</p>
                        </div>
                    </div>
                    <div className='flex gap-5 py-10'>
                        <FaRegStar size={120} color='gray' />
                        <div>
                            <h3 className='uppercase text-2xl text-black font-semibold'>all star support team</h3>
                            <p className='text-gray-500'>Custom setup tailors every aspect of your website's architecture and features to your specific needs, ensuring optimal performance and a unique competitive advantage.</p>
                        </div>
                    </div>
                    <div className='flex gap-5 py-10'>
                        <MdOutlineLockOpen size={120} color='gray' />
                        <div>
                            <h3 className='uppercase text-2xl text-black font-semibold'>top notch security</h3>
                            <p className='text-gray-500'>Top-notch security implements enterprise-grade protocols and continuous monitoring to protect your website from threats, ensuring robust data protection and unwavering user trust.</p>
                        </div>
                    </div>
                </div>
                <button className='btn bg-white border-black rounded-full px-8 py-6 text-black text-lg uppercase'>Learn More</button>

            </div>

            <div>
                <img src="06-services.jpg" alt="" className='w-full h-fit' />
            </div>
        </div>
    );
};

export default Expertise;