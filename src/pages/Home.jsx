import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Home = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/products");
  };

  const products = [
    {
      name: "White T-shirt",
      price: "1499",
      img: "https://images.pexels.com/photos/994517/pexels-photo-994517.jpeg",
    },
    {
      name: "Dress",
      price: "4,999",
      img: "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg",
    },
    {
      name: "Kurti",
      price: "999",
      img: "https://images.pexels.com/photos/6311387/pexels-photo-6311387.jpeg",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % products.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <div
        className="relative min-h-[95vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg)",
        }}
      >
        <div className="absolute inset-0 bg-[#f5f2ed]/80" />

        <div className="relative max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <p className="uppercase tracking-widest text-sm text-gray-700 mb-6">
              Move Comfortably • Live Freely • Feel Confident
            </p>

            <h1 className="text-[64px] md:text-[96px] font-black leading-[0.95] text-black">
              PURE COMFORT
            </h1>

            <p className="text-gray-700 text-lg pb-5 mt-4">
              Designed for everyday movement. Soft fabrics, relaxed fits,
              effortless comfort.
            </p>

            <button
              onClick={handleShopNow}
              className="px-10 py-4 rounded-full font-semibold text-sm tracking-wide
              bg-black text-white hover:bg-gray-900 transition flex items-center gap-2"
            >
              Shop Now <ArrowRight size={18} />
            </button>
          </motion.div>

          <div className="relative hidden lg:block pt-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.8 }}
                className="bg-white rounded-[40px] shadow-2xl p-6 w-[360px]"
              >
                <img
                  src={products[index].img}
                  alt={products[index].name}
                  className="rounded-[30px] h-[460px] w-full object-cover mb-6"
                />

                <div className="flex justify-between items-center px-2">
                  <span className="text-lg font-semibold">
                    {products[index].name}
                  </span>
                  <span className="text-gray-500 text-lg">
                    ₹{products[index].price}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;