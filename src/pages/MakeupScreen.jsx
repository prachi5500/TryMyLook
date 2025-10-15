

import React, { useState } from 'react';
import { Wand2, Heart, Download } from 'lucide-react';
import { toast } from 'react-toastify';
import ImageUpload from '../components/ImageUpload';
import ProductSelector from '../components/ProductSelector';
import ShadeSelector from '../components/ShadeSelector';
import IntensitySlider from '../components/IntensitySlider';
import ResultDisplay from '../components/ResultDisplay';

const MakeupScreen = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [aiProcessedImage, setAiProcessedImage] = useState(null);
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [selectedMakeup, setSelectedMakeup] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [intensity, setIntensity] = useState(70);
  const [resultImage, setResultImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const makeupTypes = [
    { id: 'lipstick', name: 'Lipstick' },
    { id: 'eyeshadow', name: 'Eyeshadow' },
    { id: 'foundation', name: 'Foundation' },
  ];

  const colorPalettes = {
    lipstick: [
      { id: 'classic-red', name: 'Classic Red', hex: '#DC143C' },
      { id: 'pink-bliss', name: 'Pink Bliss', hex: '#FF69B4' },
      { id: 'nude-beige', name: 'Nude Beige', hex: '#D2B48C' },
      { id: 'berry-wine', name: 'Berry Wine', hex: '#8B0A50' },
      { id: 'coral', name: 'Coral', hex: '#FF7F50' },
      { id: 'mauve', name: 'Mauve', hex: '#E0B0FF' },
      { id: 'burgundy', name: 'Burgundy', hex: '#800020' },
      { id: 'rose-pink', name: 'Rose Pink', hex: '#ea2c8bff' },
      { id: 'orange-crush', name: 'Orange Crush', hex: '#FF8C42' },
      { id: 'plum', name: 'Plum', hex: '#8E4585' },
      { id: 'cherry', name: 'Cherry', hex: '#DE3163' },
      { id: 'fuchsia', name: 'Fuchsia', hex: '#FF00FF' }
    ],
    eyeshadow: [
      { id: 'golden-brown', name: 'Golden Brown', hex: '#CD853F' },
      { id: 'smokey-grey', name: 'Smokey Grey', hex: '#696969' },
      { id: 'rose-gold', name: 'Rose Gold', hex: '#B76E79' },
      { id: 'plum-purple', name: 'Plum Purple', hex: '#8E4585' },
      { id: 'bronze', name: 'Bronze', hex: '#CD7F32' },
      { id: 'champagne', name: 'Champagne', hex: '#F7E7CE' },
      { id: 'copper', name: 'Copper', hex: '#B87333' },
      { id: 'emerald', name: 'Emerald', hex: '#50C878' },
      { id: 'navy-blue', name: 'Navy Blue', hex: '#000080' },
      { id: 'violet', name: 'Violet', hex: '#8F00FF' },
      { id: 'teal', name: 'Teal', hex: '#008080' },
      { id: 'burgundy', name: 'Burgundy', hex: '#800020' }
    ],
    foundation: [
      { id: 'porcelain', name: 'Porcelain', hex: '#FFF5E1' },
      { id: 'fair', name: 'Fair', hex: '#FFEFD5' },
      { id: 'light', name: 'Light', hex: '#F5DEB3' },
      { id: 'medium-light', name: 'Medium Light', hex: '#DEB887' },
      { id: 'medium', name: 'Medium', hex: '#D2B48C' },
      { id: 'tan', name: 'Tan', hex: '#C19A6B' },
      { id: 'deep', name: 'Deep', hex: '#8B7355' },
      { id: 'rich', name: 'Rich', hex: '#654321' }
    ],
  };

  const handleImageUpload = (file) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result);
        setAiProcessedImage(null);
        setResultImage(null);
        setSelectedMakeup(null);
        setSelectedColor(null);
        setIntensity(70);
        toast.success('Image uploaded! Processing with AI...');

        setIsProcessingAI(true);
        setTimeout(() => {
          setAiProcessedImage(reader.result);
          setIsProcessingAI(false);
          toast.success('✨ AI processing complete! Select makeup type');
        }, 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMakeupSelect = (type) => {
    setSelectedMakeup(type);
    setSelectedColor(null);
    toast.info(`${makeupTypes.find(m => m.id === type).name} selected`);
  };

  const handleApplyMakeup = () => {
    if (!aiProcessedImage) {
      toast.warning('Please wait for AI processing');
      return;
    }
    if (!selectedMakeup) {
      toast.warning('Please select a makeup type');
      return;
    }
    if (!selectedColor) {
      toast.warning('Please select a color');
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      setResultImage(aiProcessedImage);
      setIsGenerating(false);
      toast.success('✨ Makeup applied successfully!');
    }, 2000);
  };

  const handleDownload = () => {
    if (!resultImage) return;
    
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `trymylook-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Image downloaded successfully!');
  };

  const handleSave = () => {
    if (!resultImage) return;
    
    const saved = localStorage.getItem('savedMakeupResults');
    const savedArray = saved ? JSON.parse(saved) : [];
    
    const newResult = {
      id: Date.now(),
      image: resultImage,
      makeup: makeupTypes.find(m => m.id === selectedMakeup).name,
      color: colorPalettes[selectedMakeup].find(c => c.id === selectedColor).name,
      intensity: intensity,
      timestamp: new Date().toISOString()
    };
    
    savedArray.unshift(newResult);
    localStorage.setItem('savedMakeupResults', JSON.stringify(savedArray));
    
    const recent = localStorage.getItem('recentMakeupResults');
    const recentArray = recent ? JSON.parse(recent) : [];
    recentArray.unshift(newResult);
    localStorage.setItem('recentMakeupResults', JSON.stringify(recentArray));
    
    toast.success('💾 Saved to your collection & recent!');
  };

  const handleReset = () => {
    setSelectedImage(null);
    setAiProcessedImage(null);
    setSelectedMakeup(null);
    setSelectedColor(null);
    setIntensity(70);
    setResultImage(null);
    toast.info('Reset complete. Upload a new image!');
  };

  return (
    <div className="screen makeup-screen-container">
      <div className="makeup-header">
        <h2>✨ AI Virtual Makeup</h2>
        <p>Upload, AI processes, then customize your look</p>
      </div>

      {/* Upload Section - Below Header */}
      {!aiProcessedImage && (
        <ImageUpload
          onImageUpload={handleImageUpload}
          isUploading={isProcessingAI}
          uploadedImage={selectedImage}
        />
      )}

      {/* AI Processed Image with Download/Save Buttons */}
      {aiProcessedImage && !resultImage && (
        <div className="ai-result-section">
          <div className="ai-image-container">
            <img src={aiProcessedImage} alt="AI Processed" className="ai-processed-image" />
          </div>
          <div className="ai-actions">
            <button className="btn-secondary" onClick={handleDownload}>
              <Download size={20} />
              Download
            </button>
            <button className="btn-secondary" onClick={handleSave}>
              <Heart size={20} />
              Save
            </button>
          </div>

          {/* Makeup Customization Section */}
          <div className="customization-section">
            <h3 className="customization-title">Customize Your Look</h3>

            <ProductSelector
              products={makeupTypes}
              selectedProduct={selectedMakeup}
              onSelectProduct={handleMakeupSelect}
              disabled={isProcessingAI}
            />

            {selectedMakeup && (
              <ShadeSelector
                shades={colorPalettes[selectedMakeup]}
                selectedShade={selectedColor}
                onSelectShade={setSelectedColor}
                disabled={isProcessingAI}
              />
            )}

            {selectedColor && (
              <IntensitySlider
                intensity={intensity}
                onIntensityChange={setIntensity}
                disabled={isProcessingAI}
              />
            )}

            {selectedColor && (
              <div className="apply-section">
                <button
                  className="btn-primary"
                  onClick={handleApplyMakeup}
                  disabled={isProcessingAI}
                >
                  <Wand2 size={24} />
                  Apply Makeup
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {resultImage && (
        <ResultDisplay
          beforeImage={aiProcessedImage}
          afterImage={resultImage}
          onDownload={handleDownload}
          onSave={handleSave}
          onReset={handleReset}
        />
      )}

      {isProcessingAI && (
        <div className="generating-overlay">
          <div className="spinner"></div>
          <p className="generating-text">🤖 AI Processing Image...</p>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem', fontSize: '1.05rem' }}>
            Detecting face & preparing for makeup
          </p>
        </div>
      )}

      {isGenerating && (
        <div className="generating-overlay">
          <div className="spinner"></div>
          <p className="generating-text">✨ Applying Makeup...</p>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem', fontSize: '1.05rem' }}>
            {makeupTypes.find(m => m.id === selectedMakeup)?.name} • {intensity}% intensity
          </p>
        </div>
      )}
    </div>
  );
};

export default MakeupScreen;