import React, { createContext, useContext, useState } from 'react';

interface EqualizerBand {
  frequency: string;
  gain: number;
}

interface EqualizerPreset {
  name: string;
  bands: number[];
}

interface EqualizerContextType {
  isEnabled: boolean;
  currentPreset: string;
  bands: EqualizerBand[];
  presets: EqualizerPreset[];
  toggleEqualizer: () => void;
  setBandGain: (index: number, gain: number) => void;
  applyPreset: (presetName: string) => void;
  resetEqualizer: () => void;
}

const frequencies = ['60Hz', '170Hz', '310Hz', '600Hz', '1kHz', '3kHz', '6kHz', '12kHz', '14kHz', '16kHz'];

const presets: EqualizerPreset[] = [
  { name: 'Flat', bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { name: 'Rock', bands: [4, 3, -1, -2, 1, 2, 3, 3, 3, 3] },
  { name: 'Pop', bands: [-1, 2, 3, 3, 1, -1, -1, -1, 2, 3] },
  { name: 'Jazz', bands: [2, 1, 1, 0, -1, -1, 0, 1, 2, 3] },
  { name: 'Classical', bands: [3, 2, -1, -2, -1, 2, 3, 3, 3, 2] },
  { name: 'Bass Boost', bands: [6, 4, 3, 1, -1, -2, -2, -1, 1, 2] },
  { name: 'Treble Boost', bands: [-2, -1, 0, 1, 2, 3, 4, 5, 5, 5] },
  { name: 'Vocal', bands: [-2, -1, 1, 3, 3, 2, 1, 0, -1, -2] },
];

const EqualizerContext = createContext<EqualizerContextType | undefined>(undefined);

export function EqualizerProvider({ children }: { children: React.ReactNode }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [currentPreset, setCurrentPreset] = useState('Flat');
  const [bands, setBands] = useState<EqualizerBand[]>(
    frequencies.map((freq, index) => ({
      frequency: freq,
      gain: presets[0].bands[index],
    }))
  );

  const toggleEqualizer = () => {
    setIsEnabled(!isEnabled);
  };

  const setBandGain = (index: number, gain: number) => {
    setBands(prev => prev.map((band, i) => 
      i === index ? { ...band, gain } : band
    ));
    setCurrentPreset('Custom');
  };

  const applyPreset = (presetName: string) => {
    const preset = presets.find(p => p.name === presetName);
    if (preset) {
      setBands(frequencies.map((freq, index) => ({
        frequency: freq,
        gain: preset.bands[index],
      })));
      setCurrentPreset(presetName);
    }
  };

  const resetEqualizer = () => {
    applyPreset('Flat');
  };

  return (
    <EqualizerContext.Provider value={{
      isEnabled,
      currentPreset,
      bands,
      presets,
      toggleEqualizer,
      setBandGain,
      applyPreset,
      resetEqualizer,
    }}>
      {children}
    </EqualizerContext.Provider>
  );
}

export function useEqualizer() {
  const context = useContext(EqualizerContext);
  if (context === undefined) {
    throw new Error('useEqualizer must be used within an EqualizerProvider');
  }
  return context;
}