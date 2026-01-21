'use client';

import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaTwitter, FaFacebookF, FaGooglePlusG, FaPinterestP } from 'react-icons/fa';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = () => {
        console.log('Form submitted:', formData);
        // Add your form submission logic here
        alert('Message sent!');
        setFormData({ name: '', email: '', message: '' });
    };

    const contactInfo = [
        {
            icon: <FaPhone size={20} />,
            text: "(416) 555-0000"
        },
        {
            icon: <FaEnvelope size={20} />,
            text: "hello@dreams.com"
        },
        {
            icon: <FaTwitter size={20} />,
            text: "@dreams"
        },
        {
            icon: <FaFacebookF size={20} />,
            text: "facebook.com/dreams"
        },
        {
            icon: <FaGooglePlusG size={20} />,
            text: "plus.com/dreams"
        },
        {
            icon: <FaPinterestP size={20} />,
            text: "pinterest.com/dreams"
        }
    ];

    return (
        <section className="bg-gray-900 text-white pt-16 pb-8 md:pt-24 md:pb-10">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Side - Contact Info */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            CONTACT US
                        </h2>
                        <p className="text-gray-300 mb-8 leading-relaxed">
                            Don't be shy; drop us an email and say hello! We are a really nice bunch of people. :)
                        </p>

                        {/* Contact Information Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {contactInfo.map((item, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <div className="text-white">
                                        {item.icon}
                                    </div>
                                    <span className="text-gray-300 text-sm">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div>
                        <div className="space-y-4">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name *"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-6 py-4 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your E-mail *"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-6 py-4 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            />
                            <textarea
                                name="message"
                                placeholder="Your Message *"
                                value={formData.message}
                                onChange={handleChange}
                                rows="6"
                                className="w-full px-6 py-4 bg-white text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            ></textarea>
                            <button
                                onClick={handleSubmit}
                                className="px-8 py-3 bg-cyan-400 hover:bg-cyan-500 text-white font-semibold rounded-full transition-colors duration-300 uppercase text-sm"
                            >
                                Send Message
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-16 pt-8 border-t border-gray-700 text-center">
                    <p className="text-gray-400 text-sm">
                        © 2014 Dreams By FreebiesXpress
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ContactUs;