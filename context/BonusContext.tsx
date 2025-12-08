import React, { createContext, useContext, useState } from "react";

interface BonusContextProps {
  isClaimed: boolean;
  bonusAmount: number;
  claimBonus: () => void;
}

const BonusContext = createContext<BonusContextProps>({
  isClaimed: false,
  bonusAmount: 0,
  claimBonus: () => {},
});

export const BonusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isClaimed, setIsClaimed] = useState(false);
  const [bonusAmount] = useState(500);

  const claimBonus = () => setIsClaimed(true);

  return (
    <BonusContext.Provider value={{ isClaimed, bonusAmount, claimBonus }}>
      {children}
    </BonusContext.Provider>
  );
};

export const useBonus = () => useContext(BonusContext);
