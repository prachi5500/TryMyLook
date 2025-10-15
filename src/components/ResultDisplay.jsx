import React, { useState } from 'react';
import { Download, ArrowLeftRight } from 'lucide-react';
import { toast } from 'react-toastify';

const ResultDisplay = ({ beforeImage, afterImage, processingTime }) => {
  const [showComparison, setShowComparison] = useState(true);

  const handleDownload = async () => {
    try {
      const response = await fetch(afterImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `trymylook-result-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Image downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download image');
    }
  };

  return (
    <div className="result-section">
      <div className="result-header">
        <h2 className="section-title">Your Result</h2>
        <div className="result-actions">
          <button
            className="toggle-btn"
            onClick={() => setShowComparison(!showComparison)}
          >
            <ArrowLeftRight size={18} />
            {showComparison ? 'Single View' : 'Compare'}
          </button>
          <button className="download-btn" onClick={handleDownload}>
            <Download size={18} />
            Download
          </button>
        </div>
      </div>

      {showComparison ? (
        <div className="comparison-view">
          <div className="comparison-item">
            <img src={beforeImage} alt="Before" />
            <span className="comparison-label">Before</span>
          </div>
          <div className="comparison-divider" />
          <div className="comparison-item">
            <img src={afterImage} alt="After" />
            <span className="comparison-label">After</span>
          </div>
        </div>
      ) : (
        <div className="single-view">
          <img src={afterImage} alt="Result" />
        </div>
      )}

      {processingTime && (
        <p className="processing-time">
          Processed in {processingTime.toFixed(2)}s
        </p>
      )}
    </div>
  );
};

export default ResultDisplay;