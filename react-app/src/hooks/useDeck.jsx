import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const DeckContext = createContext();

export function DeckProvider({ children, totalSlides }) {
  const [current, setCurrent] = useState(() => {
    const saved = parseInt(localStorage.getItem('yieldschool_deck_slide')) || 0;
    return saved < totalSlides ? saved : 0;
  });
  const [notesVisible, setNotesVisible] = useState(false);
  const [pricingOption, setPricingOption] = useState(2);

  const goToSlide = useCallback(
    (index) => {
      if (index < 0 || index >= totalSlides) return;
      setCurrent(index);
      localStorage.setItem('yieldschool_deck_slide', index);
    },
    [totalSlides]
  );

  const changeSlide = useCallback(
    (dir) => goToSlide(current + dir),
    [current, goToSlide]
  );

  const toggleNotes = useCallback(() => setNotesVisible((v) => !v), []);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        changeSlide(1);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        changeSlide(-1);
      }
      if (e.key >= '1' && e.key <= '4') {
        setPricingOption(parseInt(e.key));
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [changeSlide]);

  const consultantMonths = pricingOption === 4 ? 6 : { 1: 3, 2: 6, 3: 12 }[pricingOption];

  return (
    <DeckContext.Provider
      value={{
        current,
        totalSlides,
        goToSlide,
        changeSlide,
        notesVisible,
        toggleNotes,
        pricingOption,
        setPricingOption,
        consultantMonths,
      }}
    >
      {children}
    </DeckContext.Provider>
  );
}

export function useDeck() {
  return useContext(DeckContext);
}
