import Image from "next/image";
import itemsData from "@/data/items.json";
import { notFound } from "next/navigation";

const ItemDetailsPage = async ({ params }) => {
    // ✅ unwrap params
    const { id } = await params;

    const item = itemsData.find(
        (item) => item.id === Number(id)
    );

    if (!item) {
        notFound();
    }

    return (
        <div className="bg-gray-50 min-h-screen flex justify-center items-center">
            <div className="bg-white max-w-6xl mx-auto px-6 py-10 rounded-2xl">
                <div className="grid md:grid-cols-2 gap-10">

                    {/* Image */}
                    <div className="relative w-full h-[400px]">
                        <img
                            src={item.image}
                            alt={item.name}
                            // fill
                            className="object-cover rounded-xl"
                        // priority
                        />
                    </div>

                    {/* Details */}
                    <div>
                        <h1 className="text-3xl font-bold mb-3 text-black">{item.name}</h1>

                        <p className="text-gray-600 mb-4">
                            {item.description}
                        </p>

                        <p className="text-2xl font-semibold text-green-600 mb-4">
                            ${item.price}
                        </p>

                        <div className="space-y-2 mb-6 text-black">
                            <p><strong>Category:</strong> {item.category}</p>
                            <p><strong>Rating:</strong> ⭐ {item.rating}</p>
                            <p><strong>Stock:</strong> {item.stock}</p>
                        </div>

                        <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 cursor-pointer text-white rounded-lg hover:bg-blue-700">
                            Add to Cart
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ItemDetailsPage;
