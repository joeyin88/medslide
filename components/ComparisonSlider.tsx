import React, { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

interface ComparisonSliderProps {
  beforeImage: string;
  afterImage: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ beforeImage, afterImage }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="relative w-full aspect-[16/9] md:aspect-[16/10] overflow-hidden rounded-xl shadow-2xl border-4 border-medical-dark bg-gray-200 group">
      {/* Before Image (Background) */}
      <div className="absolute inset-0">
        <img 
          src={beforeImage} 
          alt="Before Design" 
          className="w-full h-full object-cover grayscale opacity-80"
        />
        <div className="absolute top-4 left-4 bg-gray-800/80 text-white px-3 py-1 text-sm font-bold rounded backdrop-blur-sm z-10">
          BEFORE
        </div>
      </div>

      {/* After Image (Clipped) */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img 
          src={afterImage} 
          alt="After Design" 
          className="w-full h-full object-cover object-left" 
          style={{ width: `${100 / (sliderPosition / 100)}%`, maxWidth: 'none', height: '100%' }}
        />
        <div className="absolute top-4 right-4 bg-action text-white px-3 py-1 text-sm font-bold rounded shadow-lg backdrop-blur-sm z-10">
          AFTER
        </div>
      </div>

      {/* Slider Handle Line */}
      <div 
        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-action rounded-full flex items-center justify-center border-4 border-white shadow-lg">
          <ArrowLeftRight size={16} className="text-white" />
        </div>
      </div>

      {/* Range Input Control (Invisible but interactive) */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleSliderChange}
        className="comparison-slider absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
      />
      
      <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none opacity-100 transition-opacity duration-300">
        <span className="bg-black/50 text-white px-4 py-2 rounded-full text-xs md:text-sm backdrop-blur-sm">
          拖曳滑桿查看差異
        </span>
      </div>
    </div>
  );
};

export default ComparisonSlider;