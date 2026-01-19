import React from 'react';

const Gallery = () => {
    return (
        <div className='max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5'>
            <img src="/gallery-1.jpg" alt="" />
            <img src="/gallery-2.jpg" alt="" />
            <img src="/gallery-3.jpg" alt="" />
            <img src="/gallery-4.jpg" alt="" />
            <img src="/gallery-5.jpg" alt="" className='w-[467px] h-[351px]' />
            <img src="/gallery-1.jpg" alt="" />
        </div>
    );
};

export default Gallery;