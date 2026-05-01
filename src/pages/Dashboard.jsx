import { motion } from 'framer-motion';
import { Calendar, FileVideo, AlertCircle, CheckCircle2 } from 'lucide-react';

const mockHistory = [
  { id: 1, date: '2024-05-10', type: 'Video', status: 'Lame', leg: 'Front Right', confidence: 87 },
  { id: 2, date: '2024-05-08', type: 'Image', status: 'Healthy', leg: 'N/A', confidence: 95 },
  { id: 3, date: '2024-05-05', type: 'Video', status: 'Lame', leg: 'Hind Left', confidence: 92 },
];

export default function Dashboard() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto mt-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analysis History</h1>
          <p className="text-gray-500 mt-1">Review previous uploads and model predictions.</p>
        </div>
      </div>

      <div className="grid gap-4">
        {mockHistory.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              <div className={`p-3 rounded-full ${item.status === 'Lame' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                {item.status === 'Lame' ? <AlertCircle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{item.status}</h3>
                <div className="flex items-center text-sm text-gray-500 space-x-3 mt-1">
                  <span className="flex items-center"><Calendar className="w-3 h-3 mr-1"/> {item.date}</span>
                  <span className="flex items-center"><FileVideo className="w-3 h-3 mr-1"/> {item.type}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center w-full sm:w-auto mt-4 sm:mt-0 space-x-8">
              <div className="text-sm">
                <p className="text-gray-500">Affected Limb</p>
                <p className="font-semibold text-gray-900">{item.leg}</p>
              </div>
              <div className="text-sm">
                <p className="text-gray-500">Confidence</p>
                <p className="font-semibold text-gray-900">{item.confidence}%</p>
              </div>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View</button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}