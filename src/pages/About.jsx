import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto mt-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">How It Works</h1>
      
      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        <p className="text-lg">
          Our Lameness Detection System utilizes state-of-the-art Convolutional Neural Networks (CNNs) and pose-estimation algorithms to analyze animal biomechanics in real-time.
        </p>
        
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h3 className="text-blue-900 font-bold mb-2">1. Pose Extraction</h3>
          <p className="text-blue-800 text-sm">
            When you upload a video, our model isolates the animal and identifies key skeletal markers (joints, hooves, spine) across every frame.
          </p>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h3 className="text-blue-900 font-bold mb-2">2. Gait Analysis</h3>
          <p className="text-blue-800 text-sm">
            We measure stride length, head-nod amplitude, and pelvic asymmetry. Anomalies in these spatial-temporal parameters are strong indicators of weight-bearing or swinging-leg lameness.
          </p>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h3 className="text-blue-900 font-bold mb-2">3. Classification</h3>
          <p className="text-blue-800 text-sm">
            The extracted patterns are fed into a classification network trained on thousands of veterinary-diagnosed cases, outputting a Healthy/Lame status, an affected limb estimation, and a confidence score.
          </p>
        </div>
      </div>
    </motion.div>
  );
}