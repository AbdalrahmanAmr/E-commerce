import { FC, ChangeEvent, JSX } from 'react';

export interface PriceSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

export const PriceSlider: FC<PriceSliderProps> = ({
  min,
  max,
  value,
  onChange,
}): JSX.Element => {
  const handleMinChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const newMin = Number(e.target.value);
    onChange([Math.min(newMin, value[1]), value[1]]);
  };

  const handleMaxChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const newMax = Number(e.target.value);
    onChange([value[0], Math.max(newMax, value[0])]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
        <span>${value[0]}</span>
        <span>${value[1]}</span>
      </div>
      <div className="relative h-2">
        <input
          type="range"
          min={min}
          max={max}
          value={value[0]}
          onChange={handleMinChange}
          className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
          style={{
            zIndex: value[0] > max - 100 ? 1 : 2,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value[1]}
          onChange={handleMaxChange}
          className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
        />
        <div className="absolute w-full h-2 bg-gray-200 rounded-lg" />
      </div>
      <style>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        .slider-thumb::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
};

