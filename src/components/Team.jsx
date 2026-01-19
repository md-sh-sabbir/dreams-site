import React from 'react';
import { FaTwitter, FaFacebookF, FaPinterestP, FaDribbble } from 'react-icons/fa';

const Team = () => {
    const teamMembers = [
        {
            name: "Jimmy Letterman",
            role: "Marketer",
            image: "/sheldon.jpg",
            social: [
                { icon: <FaTwitter />, link: "#" },
                { icon: <FaFacebookF />, link: "#" },
                { icon: <FaPinterestP />, link: "#" }
            ]
        },
        {
            name: "Rico Massimo",
            role: "Coder",
            image: "/rico.jpg",
            social: [
                { icon: <FaTwitter />, link: "#" },
                { icon: <FaFacebookF />, link: "#" },
                { icon: <FaDribbble />, link: "#" }
            ]
        },
        {
            name: "Lisa Mason",
            role: "Graphic Designer",
            image: "/lisa.jpg",
            social: [
                { icon: <FaFacebookF />, link: "#" },
                { icon: <FaPinterestP />, link: "#" }
            ]
        }
    ];

    return (
        <section className="bg-[#f7f7f7] py-16 md:py-24">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                        AWESOME TEAM
                    </h2>
                    <div className="h-0.5 w-30 bg-blue-400 mx-auto my-6"></div>
                </div>

                {/* Team Members Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="flex flex-col items-center">
                            {/* Profile Image */}
                            <div className="w-48 h-48 rounded-full overflow-hidden mb-6 bg-gray-900">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Name and Role */}
                            <h3 className="text-lg font-bold text-gray-900 mb-1">
                                {member.name}
                            </h3>
                            <p className="text-sm text-gray-500 mb-4">
                                {member.role}
                            </p>

                            {/* Social Icons */}
                            <div className="flex gap-2">
                                {member.social.map((social, idx) => (
                                    <a
                                        key={idx}
                                        href={social.link}
                                        className="w-10 h-10 rounded-full bg-gray-900 hover:bg-gray-700 flex items-center justify-center text-white transition-colors duration-300"
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Description Text */}
                <div className="text-center max-w-3xl mx-auto">
                    <p className="text-gray-600 leading-relaxed mt-8">
                        Our awesome team combines diverse expertise with shared passion. Together, we transform complex challenges into elegant digital solutions, driven by collaboration and a commitment to exceeding your expectations.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Team;