

import React, { useState } from 'react';
import { Upload, Wand2, Download, Heart, SaveIcon } from 'lucide-react';
import { toast } from 'react-toastify';

const MakeupScreen = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedMakeup, setSelectedMakeup] = useState(null);
  const [selectedShade, setSelectedShade] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const makeupTypes = [
    { id: 'lipstick', name: 'Lipstick', },
    { id: 'eyeshadow', name: 'Eyeshadow', },
    { id: 'foundation', name: 'Foundation' },
    
  ];

  const shades = {
    lipstick: ['Classic Red', 'Pink Bliss', 'Nude Beige', 'Berry Wine'],
    eyeshadow: ['Golden Brown', 'Smokey Grey', 'Rose Gold', 'Plum Purple'],
    foundation: ['Fair', 'Medium', 'Tan', 'Deep'],
    
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Image size should be less than 10MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result);
        setResultImage(null);
        toast.success('Image uploaded successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMakeupSelect = (type) => {
    setSelectedMakeup(type);
    setSelectedShade(null);
    toast.info(`${makeupTypes.find(m => m.id === type).name} selected`);
  };

  const handleApplyMakeup = () => {
    if (!selectedImage) {
      toast.warning('Please upload an image first');
      return;
    }
    if (!selectedMakeup) {
      toast.warning('Please select a makeup type');
      return;
    }
    if (!selectedShade) {
      toast.warning('Please select a shade');
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      setResultImage(selectedImage);
      setIsGenerating(false);
      toast.success('✨ Makeup applied successfully!');
    }, 2500);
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
      shade: selectedShade,
      timestamp: new Date().toISOString()
    };
    
    savedArray.unshift(newResult);
    localStorage.setItem('savedMakeupResults', JSON.stringify(savedArray));
    toast.success('💾 Saved to your collection!');
  };

  return (
    <div className="screen" style={{ paddingBottom: '110px', overflowY: 'auto' }}>
      <div className="makeup-header">
        <h2>✨ Try Virtual Makeup</h2>
        <p>Upload your selfie and apply stunning makeup looks</p>
      </div>
      
      {/* Image Upload */}
      <div style={{ padding: '0 2rem' }}>
        <label htmlFor="image-upload" className="upload-box" style={{ display: 'block', cursor: 'pointer' }}>
          {selectedImage && !resultImage ? (
            <div style={{ width: '100%', textAlign: 'center' }}>
              <img 
                src={selectedImage} 
                alt="Uploaded" 
                style={{ 
                  width: '100%',
                  maxWidth: '400px',
                  height: 'auto',
                  maxHeight: '400px',
                  borderRadius: '20px',
                  marginBottom: '1.5rem',
                  objectFit: 'contain',
                  boxShadow: '0 8px 24px rgba(139, 69, 19, 0.2)'
                }} 
              />
              <p style={{ color: '#8B4513', fontWeight: '700', fontSize: '1.1rem' }}>
                Click to change image
              </p>
            </div>
          ) : resultImage ? null : (
            <div style={{ padding: '2.5rem 1.5rem' }}>
              <Upload size={60} style={{ color: '#8B4513', marginBottom: '1.5rem' }} />
              <p style={{ color: '#3E2723', fontWeight: '700', fontSize: '1.2rem', marginBottom: '0.75rem' }}>
                Click to upload your selfie
              </p>
              <p className="upload-hint">JPG, PNG, WEBP (Max 10MB)</p>
            </div>
          )}
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
        </label>
      </div>
      
      {/* Makeup Options */}
      {selectedImage && !resultImage && (
        <>
          <div className="makeup-options" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#3E2723', fontSize: '1.5rem', fontWeight: '800' }}>
              Select Makeup Type
            </h3>
            <div className="option-grid">
              {makeupTypes.map(type => (
                <button 
                  key={type.id}
                  className="option-btn"
                  onClick={() => handleMakeupSelect(type.id)}
                  style={selectedMakeup === type.id ? {
                    background: 'linear-gradient(135deg, #8B4513 0%, #6B3410 100%)',
                    color: 'white',
                    border: '3px solid #8B4513',
                    transform: 'scale(1.05)',
                    borderRadius: '15px',

                  } : {}}
                >
                  <span style={{ fontSize: '1rem', marginRight: '0.5rem' }}>{type.icon}</span>
                  {type.name}
                </button>
              ))}
            </div>
          </div>

          {/* Shade Selection */}
          {selectedMakeup && (
            <div style={{ padding: '0 2rem 2rem' }}>
              <h3 style={{ marginBottom: '1.5rem', color: '#3E2723', fontSize: '1.5rem', fontWeight: '800' }}>
                Choose Shade
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {shades[selectedMakeup].map(shade => (
                  <button
                    key={shade}
                    onClick={() => setSelectedShade(shade)}
                    style={{
                      padding: '1.25rem',
                      border: selectedShade === shade ? '3px solid #8B4513' : '3px solid #F5E6D3',
                      background: selectedShade === shade 
                        ? 'linear-gradient(135deg, #FFF8F0 0%, #FFE4D1 100%)' 
                        : 'white',
                      borderRadius: '18px',
                      cursor: 'pointer',
                      fontSize: '1.05rem',
                      fontWeight: '700',
                      color: '#3E2723',
                      transition: 'all 0.3s',
                      boxShadow: selectedShade === shade 
                        ? '0 8px 20px rgba(139, 69, 19, 0.2)' 
                        : '0 4px 12px rgba(139, 69, 19, 0.1)'
                    }}
                  >
                    {shade}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Apply Button */}
          <div style={{ padding: '0 2rem 2rem' }}>
            <button 
              className="btn-primary" 
              style={{ maxWidth: '100%', margin: '0' }}
              onClick={handleApplyMakeup}
              disabled={!selectedShade}
            >
              <Wand2 size={24} />
              Apply Makeup
            </button>
          </div>
        </>
      )}

      {/* Result Display */}
      {resultImage && (
        <div style={{ padding: '0 2rem 2rem' }}>
          <h3 style={{ 
            marginBottom: '1.5rem', 
            color: '#3E2723', 
            fontSize: '1.7rem', 
            fontWeight: '900',
            textAlign: 'center'
          }}>
            Your Beautiful Result ✨
          </h3>
          <div style={{
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 12px 32px rgba(139, 69, 19, 0.3)',
            marginBottom: '2rem'
          }}>
            <img 
              src={resultImage} 
              alt="Result" 
              style={{ 
                width: '100%',
                height: 'auto',
                display: 'block'
              }} 
            />
          </div>

          {/* Download & Save Buttons */}
          <div className="result-actions">
            <button 
              className="result-btn download"
              onClick={handleDownload}
            >
              <Download size={24} />
              Download
            </button>
            <button 
              className="result-btn save"
              onClick={handleSave}
            >
              <SaveIcon size={24} />
              Save
            </button>
          </div>

          {/* Try Again Button */}
          <button
            onClick={() => {
              setResultImage(null);
              setSelectedImage(null);
              setSelectedMakeup(null);
              setSelectedShade(null);
            }}
            style={{
              width: '100%',
              padding: '1.25rem',
              marginTop: '1.5rem',
              background: 'white',
              border: '3px solid #8B4513',
              borderRadius: '20px',
              color: '#8B4513',
              fontWeight: '800',
              fontSize: '1.1rem',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            Try Another Look
          </button>
        </div>
      )}

      {/* Generating Overlay */}
      {isGenerating && (
        <div className="generating-overlay">
          <div className="spinner"></div>
          <p className="generating-text">✨ Applying Makeup...</p>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem', fontSize: '1.1rem' }}>
            AI is working its magic
          </p>
        </div>
      )}
    </div>
  );
};

export default MakeupScreen;






// import React, { useState } from 'react';
// import { Upload, Wand2, Download, Heart, RotateCcw } from 'lucide-react';
// import { toast } from 'react-toastify';

// const MakeupScreen = () => {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [aiProcessedImage, setAiProcessedImage] = useState(null);
//   const [isProcessingAI, setIsProcessingAI] = useState(false);
//   const [selectedMakeup, setSelectedMakeup] = useState(null);
//   const [selectedColor, setSelectedColor] = useState(null);
//   const [intensity, setIntensity] = useState(70);
//   const [resultImage, setResultImage] = useState(null);
//   const [isGenerating, setIsGenerating] = useState(false);

//   const makeupTypes = [
//     { id: 'lipstick', name: 'Lipstick', },
//     { id: 'eyeshadow', name: 'Eyeshadow', },
//     { id: 'foundation', name: 'Foundation', },
    
//   ];

//   const colorPalettes = {
//     lipstick: [
//       { id: 'classic-red', name: 'Classic Red', color: '#DC143C' },
//       { id: 'pink-bliss', name: 'Pink Bliss', color: '#FF69B4' },
//       { id: 'nude-beige', name: 'Nude Beige', color: '#D2B48C' },
//       { id: 'berry-wine', name: 'Berry Wine', color: '#8B0A50' },
//       { id: 'coral', name: 'Coral', color: '#FF7F50' },
//       { id: 'mauve', name: 'Mauve', color: '#E0B0FF' }
//     ],
//     eyeshadow: [
//       { id: 'golden-brown', name: 'Golden Brown', color: '#CD853F' },
//       { id: 'smokey-grey', name: 'Smokey Grey', color: '#696969' },
//       { id: 'rose-gold', name: 'Rose Gold', color: '#B76E79' },
//       { id: 'plum-purple', name: 'Plum Purple', color: '#8E4585' },
//       { id: 'bronze', name: 'Bronze', color: '#CD7F32' },
//       { id: 'champagne', name: 'Champagne', color: '#F7E7CE' }
//     ],
//     foundation: [
//       { id: 'fair', name: 'Fair', color: '#FFEFD5' },
//       { id: 'light', name: 'Light', color: '#F5DEB3' },
//       { id: 'medium', name: 'Medium', color: '#DEB887' },
//       { id: 'tan', name: 'Tan', color: '#D2B48C' },
//       { id: 'deep', name: 'Deep', color: '#8B7355' },
//       { id: 'rich', name: 'Rich', color: '#654321' }
//     ],
//     lipgloss: [
//       { id: 'clear-shine', name: 'Clear Shine', color: '#FFE4E1' },
//       { id: 'pink-shimmer', name: 'Pink Shimmer', color: '#FFB6C1' },
//       { id: 'coral-glow', name: 'Coral Glow', color: '#FFA07A' },
//       { id: 'peach', name: 'Peach', color: '#FFDAB9' }
//     ],
//     highlighter: [
//       { id: 'golden-glow', name: 'Golden Glow', color: '#FFD700' },
//       { id: 'rose-shimmer', name: 'Rose Shimmer', color: '#FFC0CB' },
//       { id: 'pearl-white', name: 'Pearl White', color: '#F8F8FF' },
//       { id: 'champagne', name: 'Champagne', color: '#F7E7CE' }
//     ],
//     blush: [
//       { id: 'peachy-pink', name: 'Peachy Pink', color: '#FFB6C1' },
//       { id: 'rosy-red', name: 'Rosy Red', color: '#FF6B9D' },
//       { id: 'coral-crush', name: 'Coral Crush', color: '#FF7F50' },
//       { id: 'berry', name: 'Berry', color: '#C71585' }
//     ]
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 10 * 1024 * 1024) {
//         toast.error('Image size should be less than 10MB');
//         return;
//       }
//       const reader = new FileReader();
//       reader.onload = () => {
//         setSelectedImage(reader.result);
//         setAiProcessedImage(null);
//         setResultImage(null);
//         toast.success('Image uploaded! Processing with AI...');
        
//         // Simulate AI processing
//         setIsProcessingAI(true);
//         setTimeout(() => {
//           setAiProcessedImage(reader.result); // In production, this will be AI result
//           setIsProcessingAI(false);
//           toast.success('✨ AI processing complete! Select makeup type');
//         }, 3000);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleMakeupSelect = (type) => {
//     setSelectedMakeup(type);
//     setSelectedColor(null);
//     toast.info(`${makeupTypes.find(m => m.id === type).name} selected`);
//   };

//   const handleApplyMakeup = () => {
//     if (!aiProcessedImage) {
//       toast.warning('Please wait for AI processing');
//       return;
//     }
//     if (!selectedMakeup) {
//       toast.warning('Please select a makeup type');
//       return;
//     }
//     if (!selectedColor) {
//       toast.warning('Please select a color');
//       return;
//     }

//     setIsGenerating(true);
    
//     setTimeout(() => {
//       setResultImage(aiProcessedImage); // In production, apply makeup here
//       setIsGenerating(false);
//       toast.success('✨ Makeup applied successfully!');
//     }, 2000);
//   };

//   const handleDownload = () => {
//     if (!resultImage) return;
    
//     const link = document.createElement('a');
//     link.href = resultImage;
//     link.download = `trymylook-${Date.now()}.jpg`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//     toast.success('Image downloaded successfully!');
//   };

//   const handleSave = () => {
//     if (!resultImage) return;
    
//     // Save to Saved Looks
//     const saved = localStorage.getItem('savedMakeupResults');
//     const savedArray = saved ? JSON.parse(saved) : [];
    
//     const newResult = {
//       id: Date.now(),
//       image: resultImage,
//       makeup: makeupTypes.find(m => m.id === selectedMakeup).name,
//       color: colorPalettes[selectedMakeup].find(c => c.id === selectedColor).name,
//       intensity: intensity,
//       timestamp: new Date().toISOString()
//     };
    
//     savedArray.unshift(newResult);
//     localStorage.setItem('savedMakeupResults', JSON.stringify(savedArray));
    
//     // Save to Recent
//     const recent = localStorage.getItem('recentMakeupResults');
//     const recentArray = recent ? JSON.parse(recent) : [];
//     recentArray.unshift(newResult);
//     localStorage.setItem('recentMakeupResults', JSON.stringify(recentArray));
    
//     toast.success('💾 Saved to your collection & recent!');
//   };

//   const handleReset = () => {
//     setSelectedImage(null);
//     setAiProcessedImage(null);
//     setSelectedMakeup(null);
//     setSelectedColor(null);
//     setIntensity(70);
//     setResultImage(null);
//     toast.info('Reset complete. Upload a new image!');
//   };

//   return (
//     <div className="screen makeup-screen-container">
//       <div className="makeup-header">
//         <h2>✨ AI Virtual Makeup</h2>
//         <p>Upload, AI processes, then customize your look</p>
//       </div>
      
//       {/* Show Upload Only When No Result */}
//       {!resultImage && (
//         <div style={{ padding: '0 1.5rem' }}>
//           <label htmlFor="image-upload" className="upload-box">
//             {selectedImage ? (
//               <div style={{ width: '100%', textAlign: 'center' }}>
//                 <img 
//                   src={aiProcessedImage || selectedImage} 
//                   alt="Processing" 
//                   style={{ 
//                     width: '100%',
//                     maxWidth: '400px',
//                     height: 'auto',
//                     maxHeight: '400px',
//                     borderRadius: '20px',
//                     marginBottom: '1rem',
//                     objectFit: 'contain',
//                     boxShadow: '0 8px 24px rgba(139, 69, 19, 0.2)',
//                     opacity: isProcessingAI ? 0.6 : 1
//                   }} 
//                 />
//                 {!isProcessingAI && (
//                   <p style={{ color: '#8B4513', fontWeight: '700', fontSize: '1rem' }}>
//                     AI Ready! Select makeup options below
//                   </p>
//                 )}
//               </div>
//             ) : (
//               <div style={{ padding: '2.5rem 1.5rem' }}>
//                 <Upload size={60} style={{ color: '#8B4513', marginBottom: '1.5rem' }} />
//                 <p style={{ color: '#3E2723', fontWeight: '700', fontSize: '1.2rem', marginBottom: '0.75rem' }}>
//                   Click to upload your selfie
//                 </p>
//                 <p className="upload-hint">JPG, PNG, WEBP (Max 10MB)</p>
//               </div>
//             )}
//             <input
//               id="image-upload"
//               type="file"
//               accept="image/*"
//               onChange={handleImageUpload}
//               style={{ display: 'none' }}
//               disabled={isProcessingAI}
//             />
//           </label>
//         </div>
//       )}
      
//       {/* Makeup Options - Show After AI Processing */}
//       {aiProcessedImage && !resultImage && (
//         <div style={{ padding: '1.5rem' }}>
//           <h3 className="section-title">Select Makeup Type</h3>
//           <div className="makeup-types-row">
//             {makeupTypes.map(type => (
//               <button 
//                 key={type.id}
//                 className={`makeup-type-btn ${selectedMakeup === type.id ? 'active' : ''}`}
//                 onClick={() => handleMakeupSelect(type.id)}
//               >
//                 <span className="makeup-icon">{type.icon}</span>
//                 <span className="makeup-label">{type.name}</span>
//               </button>
//             ))}
//           </div>

//           {/* Color Selection */}
//           {selectedMakeup && (
//             <>
//               <h3 className="section-title" style={{ marginTop: '2rem' }}>
//                 Choose Color
//               </h3>
//               <div className="color-palette">
//                 {colorPalettes[selectedMakeup].map(color => (
//                   <button
//                     key={color.id}
//                     className={`color-box ${selectedColor === color.id ? 'selected' : ''}`}
//                     onClick={() => setSelectedColor(color.id)}
//                     style={{ backgroundColor: color.color }}
//                     title={color.name}
//                   >
//                     {selectedColor === color.id && <span className="check-mark">✓</span>}
//                   </button>
//                 ))}
//               </div>

//               {/* Intensity Slider */}
//               {selectedColor && (
//                 <>
//                   <h3 className="section-title" style={{ marginTop: '2rem' }}>
//                     Adjust Intensity
//                   </h3>
//                   <div className="intensity-container">
//                     <div className="intensity-labels">
//                       <span>Light</span>
//                       <span className="intensity-value">{intensity}%</span>
//                       <span>Bold</span>
//                     </div>
//                     <input
//                       type="range"
//                       min="1"
//                       max="100"
//                       value={intensity}
//                       onChange={(e) => setIntensity(Number(e.target.value))}
//                       className="intensity-slider"
//                     />
//                     <div className="intensity-track">
//                       <div 
//                         className="intensity-fill" 
//                         style={{ width: `${intensity}%` }}
//                       />
//                     </div>
//                   </div>

//                   {/* Apply Button */}
//                   <button 
//                     className="btn-primary" 
//                     style={{ maxWidth: '100%', margin: '2rem 0 0 0' }}
//                     onClick={handleApplyMakeup}
//                   >
//                     <Wand2 size={24} />
//                     Apply Makeup
//                   </button>
//                 </>
//               )}
//             </>
//           )}
//         </div>
//       )}

//       {/* Result Display */}
//       {resultImage && (
//         <div style={{ padding: '1.5rem' }}>
//           <h3 className="result-title">Your Beautiful Result ✨</h3>
//           <div className="result-image-container">
//             <img src={resultImage} alt="Result" />
//           </div>

//           {/* Action Buttons */}
//           <div className="result-actions">
//             <button className="result-btn download" onClick={handleDownload}>
//               <Download size={22} />
//               <span>Download</span>
//             </button>
//             <button className="result-btn save" onClick={handleSave}>
//               <Heart size={22} />
//               <span>Save</span>
//             </button>
//           </div>

//           {/* Try Again Button */}
//           <button className="try-again-btn" onClick={handleReset}>
//             <RotateCcw size={20} />
//             Try Another Look
//           </button>
//         </div>
//       )}

//       {/* AI Processing Overlay */}
//       {isProcessingAI && (
//         <div className="generating-overlay">
//           <div className="spinner"></div>
//           <p className="generating-text">🤖 AI Processing Image...</p>
//           <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem', fontSize: '1.05rem' }}>
//             Detecting face & preparing for makeup
//           </p>
//         </div>
//       )}

//       {/* Makeup Generating Overlay */}
//       {isGenerating && (
//         <div className="generating-overlay">
//           <div className="spinner"></div>
//           <p className="generating-text">✨ Applying Makeup...</p>
//           <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem', fontSize: '1.05rem' }}>
//             Creating your perfect look
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MakeupScreen;



// // import React, { useState } from 'react';
// // import { Upload, Wand2, Download, Heart, RotateCcw } from 'lucide-react';
// // import { toast } from 'react-toastify';

// // const MakeupScreen = () => {
// //   const [selectedImage, setSelectedImage] = useState(null);
// //   const [aiProcessedImage, setAiProcessedImage] = useState(null);
// //   const [isProcessingAI, setIsProcessingAI] = useState(false);
// //   const [selectedMakeup, setSelectedMakeup] = useState(null);
// //   const [selectedColor, setSelectedColor] = useState(null);
// //   const [intensity, setIntensity] = useState(70);
// //   const [resultImage, setResultImage] = useState(null);
// //   const [isGenerating, setIsGenerating] = useState(false);

// //   const makeupTypes = [
// //     { id: 'lipstick', name: 'Lipstick', icon: '💄' },
// //     { id: 'eyeshadow', name: 'Eyeshadow', icon: '👁️' },
// //     { id: 'foundation', name: 'Foundation', icon: '🎭' },
   
// //   ];

// //   const colorPalettes = {
// //     lipstick: [
// //       { id: 'classic-red', name: 'Classic Red', color: '#DC143C' },
// //       { id: 'pink-bliss', name: 'Pink Bliss', color: '#FF69B4' },
// //       { id: 'nude-beige', name: 'Nude Beige', color: '#D2B48C' },
// //       { id: 'berry-wine', name: 'Berry Wine', color: '#8B0A50' },
// //       { id: 'coral', name: 'Coral', color: '#FF7F50' },
// //       { id: 'mauve', name: 'Mauve', color: '#E0B0FF' },
// //       { id: 'burgundy', name: 'Burgundy', color: '#800020' },
// //       { id: 'rose-pink', name: 'Rose Pink', color: '#FF66B2' },
// //       { id: 'orange-crush', name: 'Orange Crush', color: '#FF8C42' },
// //       { id: 'plum', name: 'Plum', color: '#8E4585' },
// //       { id: 'cherry', name: 'Cherry', color: '#DE3163' },
// //       { id: 'fuchsia', name: 'Fuchsia', color: '#FF00FF' }
// //     ],
// //     eyeshadow: [
// //       { id: 'golden-brown', name: 'Golden Brown', color: '#CD853F' },
// //       { id: 'smokey-grey', name: 'Smokey Grey', color: '#696969' },
// //       { id: 'rose-gold', name: 'Rose Gold', color: '#B76E79' },
// //       { id: 'plum-purple', name: 'Plum Purple', color: '#8E4585' },
// //       { id: 'bronze', name: 'Bronze', color: '#CD7F32' },
// //       { id: 'champagne', name: 'Champagne', color: '#F7E7CE' },
// //       { id: 'copper', name: 'Copper', color: '#B87333' },
// //       { id: 'emerald', name: 'Emerald', color: '#50C878' },
// //       { id: 'navy-blue', name: 'Navy Blue', color: '#000080' },
// //       { id: 'violet', name: 'Violet', color: '#8F00FF' },
// //       { id: 'teal', name: 'Teal', color: '#008080' },
// //       { id: 'burgundy', name: 'Burgundy', color: '#800020' }
// //     ],
// //     foundation: [
// //       { id: 'porcelain', name: 'Porcelain', color: '#FFF5E1' },
// //       { id: 'fair', name: 'Fair', color: '#FFEFD5' },
// //       { id: 'light', name: 'Light', color: '#F5DEB3' },
// //       { id: 'medium-light', name: 'Medium Light', color: '#DEB887' },
// //       { id: 'medium', name: 'Medium', color: '#D2B48C' },
// //       { id: 'tan', name: 'Tan', color: '#C19A6B' },
// //       { id: 'deep', name: 'Deep', color: '#8B7355' },
// //       { id: 'rich', name: 'Rich', color: '#654321' }
// //     ],
    
// //   };

// //   const handleImageUpload = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       if (file.size > 10 * 1024 * 1024) {
// //         toast.error('Image size should be less than 10MB');
// //         return;
// //       }
// //       const reader = new FileReader();
// //       reader.onload = () => {
// //         setSelectedImage(reader.result);
// //         setAiProcessedImage(null);
// //         setResultImage(null);
// //         setSelectedMakeup(null);
// //         setSelectedColor(null);
// //         setIntensity(70);
// //         toast.success('Image uploaded! Processing with AI...');
        
// //         setIsProcessingAI(true);
// //         setTimeout(() => {
// //           setAiProcessedImage(reader.result);
// //           setIsProcessingAI(false);
// //           toast.success('✨ AI processing complete! Select makeup type');
// //         }, 3000);
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   };

// //   const handleMakeupSelect = (type) => {
// //     setSelectedMakeup(type);
// //     setSelectedColor(null);
// //     toast.info(`${makeupTypes.find(m => m.id === type).name} selected`);
// //   };

// //   const handleApplyMakeup = () => {
// //     if (!aiProcessedImage) {
// //       toast.warning('Please wait for AI processing');
// //       return;
// //     }
// //     if (!selectedMakeup) {
// //       toast.warning('Please select a makeup type');
// //       return;
// //     }
// //     if (!selectedColor) {
// //       toast.warning('Please select a color');
// //       return;
// //     }

// //     setIsGenerating(true);
    
// //     setTimeout(() => {
// //       setResultImage(aiProcessedImage);
// //       setIsGenerating(false);
// //       toast.success('✨ Makeup applied successfully!');
// //     }, 2000);
// //   };

// //   const handleDownload = () => {
// //     if (!resultImage) return;
    
// //     const link = document.createElement('a');
// //     link.href = resultImage;
// //     link.download = `trymylook-${Date.now()}.jpg`;
// //     document.body.appendChild(link);
// //     link.click();
// //     document.body.removeChild(link);
// //     toast.success('Image downloaded successfully!');
// //   };

// //   const handleSave = () => {
// //     if (!resultImage) return;
    
// //     const saved = localStorage.getItem('savedMakeupResults');
// //     const savedArray = saved ? JSON.parse(saved) : [];
    
// //     const newResult = {
// //       id: Date.now(),
// //       image: resultImage,
// //       makeup: makeupTypes.find(m => m.id === selectedMakeup).name,
// //       color: colorPalettes[selectedMakeup].find(c => c.id === selectedColor).name,
// //       intensity: intensity,
// //       timestamp: new Date().toISOString()
// //     };
    
// //     savedArray.unshift(newResult);
// //     localStorage.setItem('savedMakeupResults', JSON.stringify(savedArray));
    
// //     const recent = localStorage.getItem('recentMakeupResults');
// //     const recentArray = recent ? JSON.parse(recent) : [];
// //     recentArray.unshift(newResult);
// //     localStorage.setItem('recentMakeupResults', JSON.stringify(recentArray));
    
// //     toast.success('💾 Saved to your collection & recent!');
// //   };

// //   const handleReset = () => {
// //     setSelectedImage(null);
// //     setAiProcessedImage(null);
// //     setSelectedMakeup(null);
// //     setSelectedColor(null);
// //     setIntensity(70);
// //     setResultImage(null);
// //     toast.info('Reset complete. Upload a new image!');
// //   };

// //   return (
// //     <div className="screen makeup-screen-container">
// //       <div className="makeup-header">
// //         <h2>✨ AI Virtual Makeup</h2>
// //         <p>Upload, AI processes, then customize your look</p>
// //       </div>
      
// //       {!resultImage && (
// //         <div style={{ padding: '0 1.5rem', marginBottom: '1.5rem' }}>
// //           <label 
// //             htmlFor="image-upload" 
// //             className="upload-box"
// //             style={{ 
// //               display: 'block',
// //               cursor: isProcessingAI ? 'not-allowed' : 'pointer',
// //               opacity: isProcessingAI ? 0.6 : 1
// //             }}
// //           >
// //             {selectedImage ? (
// //               <div style={{ width: '100%', textAlign: 'center' }}>
// //                 <img 
// //                   src={aiProcessedImage || selectedImage} 
// //                   alt="Processing" 
// //                   style={{ 
// //                     width: '100%',
// //                     maxWidth: '400px',
// //                     height: 'auto',
// //                     maxHeight: '400px',
// //                     borderRadius: '20px',
// //                     marginBottom: '1rem',
// //                     objectFit: 'contain',
// //                     boxShadow: '0 8px 24px rgba(139, 69, 19, 0.2)',
// //                     opacity: isProcessingAI ? 0.6 : 1
// //                   }} 
// //                 />
// //                 {!isProcessingAI && (
// //                   <p style={{ color: '#8B4513', fontWeight: '700', fontSize: '1rem' }}>
// //                     AI Ready! Select makeup options below
// //                   </p>
// //                 )}
// //               </div>
// //             ) : (
// //               <div style={{ padding: '2.5rem 1.5rem' }}>
// //                 <Upload size={60} style={{ color: '#8B4513', marginBottom: '1.5rem' }} />
// //                 <p style={{ color: '#3E2723', fontWeight: '700', fontSize: '1.2rem', marginBottom: '0.75rem' }}>
// //                   Click to upload your selfie
// //                 </p>
// //                 <p className="upload-hint">JPG, PNG, WEBP (Max 10MB)</p>
// //               </div>
// //             )}
// //           </label>
// //           <input
// //             id="image-upload"
// //             type="file"
// //             accept="image/*"
// //             onChange={handleImageUpload}
// //             style={{ display: 'none' }}
// //             disabled={isProcessingAI}
// //           />
// //         </div>
// //       )}
      
// //       {aiProcessedImage && !resultImage && (
// //         <div style={{ padding: '0 1.5rem 1.5rem' }}>
// //           <h3 className="section-title">Select Makeup Type</h3>
// //           <div className="makeup-types-row">
// //             {makeupTypes.map(type => (
// //               <button 
// //                 key={type.id}
// //                 className={`makeup-type-btn ${selectedMakeup === type.id ? 'active' : ''}`}
// //                 onClick={() => handleMakeupSelect(type.id)}
// //               >
// //                 <span className="makeup-icon">{type.icon}</span>
// //                 <span className="makeup-label">{type.name}</span>
// //               </button>
// //             ))}
// //           </div>

// //           {selectedMakeup && (
// //             <>
// //               <h3 className="section-title" style={{ marginTop: '2rem' }}>
// //                 Choose Color ({colorPalettes[selectedMakeup].length} shades)
// //               </h3>
// //               <div className="color-palette">
// //                 {colorPalettes[selectedMakeup].map(color => (
// //                   <div
// //                     key={color.id}
// //                     className={`color-box ${selectedColor === color.id ? 'selected' : ''}`}
// //                     onClick={() => {
// //                       setSelectedColor(color.id);
// //                       toast.success(`${color.name} selected`);
// //                     }}
// //                     style={{ 
// //                       backgroundColor: color.color,
// //                       position: 'relative'
// //                     }}
// //                     title={color.name}
// //                   >
// //                     {selectedColor === color.id && (
// //                       <span className="check-mark">✓</span>
// //                     )}
// //                   </div>
// //                 ))}
// //               </div>

// //               {selectedColor && (
// //                 <>
// //                   <h3 className="section-title" style={{ marginTop: '2rem' }}>
// //                     Adjust Intensity
// //                   </h3>
// //                   <div className="intensity-container">
// //                     <div className="intensity-labels">
// //                       <span>Light</span>
// //                       <span className="intensity-value">{intensity}%</span>
// //                       <span>Bold</span>
// //                     </div>
// //                     <input
// //                       type="range"
// //                       min="0"
// //                       max="100"
// //                       value={intensity}
// //                       onChange={(e) => setIntensity(Number(e.target.value))}
// //                       className="intensity-slider"
// //                     />
// //                     <div className="intensity-track">
// //                       <div 
// //                         className="intensity-fill" 
// //                         style={{ width: `${intensity}%` }}
// //                       />
// //                     </div>
// //                   </div>

// //                   <button 
// //                     className="btn-primary" 
// //                     style={{ maxWidth: '100%', margin: '2rem 0 0 0' }}
// //                     onClick={handleApplyMakeup}
// //                   >
// //                     <Wand2 size={24} />
// //                     Apply Makeup
// //                   </button>
// //                 </>
// //               )}
// //             </>
// //           )}
// //         </div>
// //       )}

// //       {resultImage && (
// //         <div style={{ padding: '0 1.5rem 1.5rem' }}>
// //           <h3 className="result-title">Your Beautiful Result ✨</h3>
// //           <div className="result-image-container">
// //             <img src={resultImage} alt="Result" />
// //           </div>

// //           <div className="result-actions">
// //             <button className="result-btn download" onClick={handleDownload}>
// //               <Download size={22} />
// //               <span>Download</span>
// //             </button>
// //             <button className="result-btn save" onClick={handleSave}>
// //               <Heart size={22} />
// //               <span>Save</span>
// //             </button>
// //           </div>

// //           <button className="try-again-btn" onClick={handleReset}>
// //             <RotateCcw size={20} />
// //             Try Another Look
// //           </button>
// //         </div>
// //       )}

// //       {isProcessingAI && (
// //         <div className="generating-overlay">
// //           <div className="spinner"></div>
// //           <p className="generating-text">🤖 AI Processing Image...</p>
// //           <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem', fontSize: '1.05rem' }}>
// //             Detecting face & preparing for makeup
// //           </p>
// //         </div>
// //       )}

// //       {isGenerating && (
// //         <div className="generating-overlay">
// //           <div className="spinner"></div>
// //           <p className="generating-text">✨ Applying Makeup...</p>
// //           <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem', fontSize: '1.05rem' }}>
// //             {makeupTypes.find(m => m.id === selectedMakeup)?.name} • {intensity}% intensity
// //           </p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default MakeupScreen;