import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UploadCloud, FileVideo, X } from 'lucide-react';
import Loader from '../components/Loader';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFile = (selectedFile) => {
    if (selectedFile && (selectedFile.type.includes('video') || selectedFile.type.includes('image'))) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) return;
    setIsProcessing(true);

    // Simulated API Call
    try {
      const formData = new FormData();
      formData.append('media', file);

      // MOCK FETCH: Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // MOCK RESPONSE
      const mockResponse = {
        status: "Lame",
        confidence: 87,
        affected_leg: "Front Right"
      };

      // Navigate to results passing the data via state
      navigate('/results', { 
        state: { 
          result: mockResponse, 
          previewUrl: preview,
          fileType: file.type
        } 
      });
    } catch (error) {
      console.error("Upload failed", error);
      setIsProcessing(false);
    }
  };

  if (isProcessing) {
    return <Loader message="Analyzing gait mechanics..." />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto mt-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Upload Media for Analysis</h2>
        
        {!file ? (
          <div
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${
              isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
          >
            <input type="file" ref={fileInputRef} className="hidden" accept="video/*, image/*" onChange={(e) => handleFile(e.target.files[0])} />
            <UploadCloud className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-700">Drag & drop your file here</p>
            <p className="text-sm text-gray-500 mt-2">Supports MP4, MOV, JPG, PNG (Max 50MB)</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative rounded-xl overflow-hidden bg-gray-100 flex justify-center max-h-80">
              <button 
                onClick={() => { setFile(null); setPreview(null); }}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 z-10"
              >
                <X className="w-5 h-5" />
              </button>
              {file.type.includes('video') ? (
                <video src={preview} controls className="max-h-80 w-auto" />
              ) : (
                <img src={preview} alt="Preview" className="max-h-80 w-auto object-contain" />
              )}
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <FileVideo className="w-5 h-5 text-blue-500" />
              <span className="truncate flex-1">{file.name}</span>
              <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
            </div>
            <button 
              onClick={handleSubmit}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors"
            >
              Analyze Media
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}