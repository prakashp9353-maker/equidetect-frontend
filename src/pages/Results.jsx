import { useLocation, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, ArrowLeft, Crosshair } from 'lucide-react';

export default function Results() {
  const location = useLocation();
  const { result, previewUrl, fileType } = location.state || {};

  if (!result) {
    return <Navigate to="/upload" />;
  }

  const isLame = result.status === 'Lame';

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto mt-8">
      <Link to="/upload" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-6">
        <ArrowLeft className="w-4 h-4 mr-1" /> New Analysis
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Media Column */}
        <div className="bg-black rounded-2xl overflow-hidden shadow-lg flex items-center justify-center min-h-[300px]">
          {fileType?.includes('video') ? (
            <video src={previewUrl} controls autoPlay loop className="w-full h-auto max-h-[500px]" />
          ) : (
            <div className="relative">
              <img src={previewUrl} alt="Analyzed media" className="w-full h-auto" />
              {/* Fake visual indicator for affected limb */}
              {isLame && (
                <div className="absolute top-1/2 left-1/4 w-16 h-16 border-4 border-red-500 rounded-full animate-ping opacity-75" />
              )}
            </div>
          )}
        </div>

        {/* Data Column */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-4">Analysis Result</h2>
            
            <div className={`flex items-center p-4 rounded-xl mb-6 ${isLame ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
              {isLame ? <AlertTriangle className="w-8 h-8 mr-3" /> : <CheckCircle className="w-8 h-8 mr-3" />}
              <div>
                <p className="text-2xl font-bold">{result.status}</p>
                <p className="text-sm opacity-80">{isLame ? 'Veterinary attention recommended.' : 'No gait abnormalities detected.'}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Confidence Score</span>
                  <span className="text-sm font-medium text-gray-700">{result.confidence}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${result.confidence}%` }}></div>
                </div>
              </div>

              {isLame && (
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 mt-4">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <Crosshair className="w-5 h-5 text-gray-500" />
                    <span className="font-medium">Affected Region:</span>
                  </div>
                  <span className="font-bold text-gray-900 bg-white px-3 py-1 rounded-md shadow-sm">
                    {result.affected_leg}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}