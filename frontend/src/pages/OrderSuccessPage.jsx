import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";

function OrderSuccessPage() {
  const navigate = useNavigate();
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // 🎉 Update confetti size on resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-gray-50 overflow-hidden">
      {/* 🎉 Confetti Animation */}
      <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={300} />

      {/* 🏆 Success Card */}
      <motion.div
        className="bg-white shadow-lg rounded-2xl p-10 text-center max-w-md w-full relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="bg-green-100 w-20 h-20 mx-auto flex items-center justify-center rounded-full mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 150, damping: 10 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="3"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>

        <h1 className="text-3xl font-bold text-gray-800 mb-3">Order Placed Successfully!</h1>
        <p className="text-gray-500 mb-8">
          Thank you for your purchase. Your order has been placed and is now being processed. 🎉
        </p>

        <div className="space-y-4">
          <motion.button
            onClick={() => navigate("/")}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition"
            whileTap={{ scale: 0.95 }}
          >
            Back to Home
          </motion.button>

          <motion.button
            onClick={() => navigate("/orders")}
            className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 py-3 rounded-lg font-medium transition"
            whileTap={{ scale: 0.95 }}
          >
            View My Orders
          </motion.button>
        </div>
      </motion.div>
    </main>
  );
}

export default OrderSuccessPage;
