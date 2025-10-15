import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Wand2 } from 'lucide-react';

import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import ProductSelector from './components/ProductSelector';
import ShadeSelector from './components/ShadeSelector';
import IntensitySlider from './components/IntensitySlider';
import ResultDisplay from './components/ResultDisplay';

import * as api from './services/api';
import './App.css';

function App() {
  // State management
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imageId, setImageId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const [shades, setShades] = useState([]);
  const [selectedShade, setSelectedShade] = useState(null);
  
  const [intensity, setIntensity] = useState(70);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [resultImage, setResultImage] = useState(null);
  const [processingTime, setProcessingTime] = useState(null);

  // Load products on mount
  useEffect(() => {
    loadProducts();
  }, []);

  // Load shades when product changes
  useEffect(() => {
    if (selectedProduct) {
      loadShades(selectedProduct);
    }
  }, [selectedProduct]);

  const loadProducts = async () => {
    try {
      const productsData = await api.getProducts();
      setProducts(productsData);
      if (productsData.length > 0) {
        setSelectedProduct(productsData[0].id);
      }
    } catch (error) {
      toast.error('Failed to load products');
      console.error(error);
    }
  };

  const loadShades = async (productId) => {
    try {
      const shadesData = await api.getShades(productId);
      setShades(shadesData);
      if (shadesData.length > 0) {
        setSelectedShade(shadesData[0].id);
      }
    } catch (error) {
      toast.error('Failed to load shades');
      console.error(error);
    }
  };

  const handleImageUpload = async (file) => {
    setIsUploading(true);
    setResultImage(null);
    
    try {
      const response = await api.uploadImage(file);
      setImageId(response.image_id);
      setUploadedImage(response.preview_url);
      toast.success('Image uploaded successfully!');
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to upload image';
      toast.error(errorMsg);
      console.error(error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleApplyMakeup = async () => {
    if (!imageId) {
      toast.warning('Please upload an image first');
      return;
    }
    if (!selectedProduct) {
      toast.warning('Please select a product');
      return;
    }
    if (!selectedShade) {
      toast.warning('Please select a shade');
      return;
    }

    setIsProcessing(true);
    
    try {
      const response = await api.applyMakeup(
        imageId,
        selectedProduct,
        selectedShade,
        intensity
      );
      
      setResultImage(response.result_url);
      setProcessingTime(response.processing_time);
      toast.success('Makeup applied successfully!');
      
      // Scroll to result
      setTimeout(() => {
        document.querySelector('.result-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to apply makeup';
      
      if (errorMsg.includes('No face detected')) {
        toast.error('No face detected. Please use a clear selfie with visible face.');
      } else {
        toast.error(errorMsg);
      }
      
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const canApplyMakeup = imageId && selectedProduct && selectedShade && !isProcessing;

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <div className="container">
          {/* Upload Section */}
          <ImageUpload
            onImageUpload={handleImageUpload}
            isUploading={isUploading}
            uploadedImage={uploadedImage}
          />

          {/* Configuration Section */}
          {uploadedImage && (
            <div className="config-section">
              <ProductSelector
                products={products}
                selectedProduct={selectedProduct}
                onSelectProduct={setSelectedProduct}
                disabled={isProcessing}
              />

              <ShadeSelector
                shades={shades}
                selectedShade={selectedShade}
                onSelectShade={setSelectedShade}
                disabled={isProcessing}
              />

              <IntensitySlider
                intensity={intensity}
                onIntensityChange={setIntensity}
                disabled={isProcessing}
              />

              {/* Apply Button */}
              <button
                className={`apply-btn ${canApplyMakeup ? '' : 'disabled'}`}
                onClick={handleApplyMakeup}
                disabled={!canApplyMakeup}
              >
                {isProcessing ? (
                  <>
                    <div className="spinner small"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} />
                    Apply Makeup
                  </>
                )}
              </button>
            </div>
          )}

          {/* Result Section */}
          {resultImage && (
            <ResultDisplay
              beforeImage={uploadedImage}
              afterImage={resultImage}
              processingTime={processingTime}
            />
          )}
        </div>
      </main>

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;