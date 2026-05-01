import { motion } from 'framer-motion';

export default function Loader({ message = "Processing..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <p className="mt-4 text-lg font-medium text-gray-600 animate-pulse">{message}</p>
    </div>
  );
}