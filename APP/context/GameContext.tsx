import React, { createContext, useState, useContext } from 'react';

type GameContextType = {
  colorX: string;
  setColorX: (color: string) => void;
  colorO: string;
  setColorO: (color: string) => void;
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: React.ReactNode }) => {
  const [colorX, setColorX] = useState('#FF3B30'); // Vermelho padrão
  const [colorO, setColorO] = useState('#007AFF'); // Azul padrão

  return (
    <GameContext.Provider value={{ colorX, setColorX, colorO, setColorO }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext deve ser usado dentro de um GameProvider');
  }
  return context;
};
