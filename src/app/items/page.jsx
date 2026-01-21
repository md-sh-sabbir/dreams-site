'use client';

import React from 'react';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';

// Import your items data
import itemsData from '@/data/items.json';
import NavbarWithAuth from '@/components/NavbarWithAuth';

const ItemsList = () => {
    return (

        <div>
            <NavbarWithAuth></NavbarWithAuth>
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="container mx-auto px-6 md:px-12 lg:px-20">
                    {/* Page Header */}
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Our Products
                        </h1>
                        <p className="text-gray-600 text-lg">
                            Browse our collection of premium quality products
                        </p>
                    </div>

                    {/* Items Grid - 4 Columns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {itemsData.map((item) => (
                            <Link
                                href={`/items/${item.id}`}
                                key={item.id}
                                className="group"
                            >
                                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
                                    {/* Product Image */}
                                    <div className="relative h-64 bg-gray-200 overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                        {item.stock < 20 && (
                                            <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                                Low Stock
                                            </div>
                                        )}
                                    </div>

                                    {/* Product Info */}
                                    <div className="p-5 flex flex-col flex-grow">
                                        {/* Category */}
                                        <span className="text-xs text-cyan-500 font-semibold uppercase mb-2">
                                            {item.category}
                                        </span>

                                        {/* Product Name */}
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-cyan-500 transition-colors line-clamp-2">
                                            {item.name}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-2">
                                            {item.description}
                                        </p>

                                        {/* Rating */}
                                        <div className="flex items-center gap-1 mb-3">
                                            <FaStar className="text-yellow-400" size={16} />
                                            <span className="text-sm font-semibold text-gray-700">
                                                {item.rating}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                ({item.stock} in stock)
                                            </span>
                                        </div>

                                        {/* Price */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl font-bold text-gray-900">
                                                ${item.price.toFixed(2)}
                                            </span>
                                            <button className="px-4 py-2 bg-cyan-400 hover:bg-cyan-500 text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer">
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* No Items Message */}
                    {itemsData.length === 0 && (
                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg">No items found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ItemsList;