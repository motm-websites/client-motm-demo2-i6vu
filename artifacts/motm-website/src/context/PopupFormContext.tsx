import React, { createContext, useContext, useState, ReactNode } from 'react';

type IntentData = {
  category?: string;
  symptoms?: string[];
};

type PopupFormContextType = {
  isOpen: boolean;
  intent: string;
  prefilled: IntentData;
  openPopup: (intent?: string, prefilled?: IntentData) => void;
  closePopup: () => void;
};

const PopupFormContext = createContext<PopupFormContextType | undefined>(undefined);

export function PopupFormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [intent, setIntent] = useState("");
  const [prefilled, setPrefilled] = useState<IntentData>({});

  const openPopup = (intent = "", prefilledData: IntentData = {}) => {
    setIntent(intent);
    setPrefilled(prefilledData);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closePopup = () => {
    setIsOpen(false);
    setTimeout(() => {
      setIntent("");
      setPrefilled({});
    }, 300);
    document.body.style.overflow = '';
  };

  return (
    <PopupFormContext.Provider value={{ isOpen, intent, prefilled, openPopup, closePopup }}>
      {children}
    </PopupFormContext.Provider>
  );
}

export function usePopupForm() {
  const context = useContext(PopupFormContext);
  if (context === undefined) {
    throw new Error('usePopupForm must be used within a PopupFormProvider');
  }
  return context;
}
