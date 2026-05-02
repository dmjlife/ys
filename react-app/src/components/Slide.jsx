import { useDeck } from '../hooks/useDeck';
import SpeakerNote from './SpeakerNote';

export default function Slide({ index, children, noteTitle, noteText }) {
  const { current, notesVisible } = useDeck();
  const isActive = current === index;

  return (
    <div
      className={`slide ${isActive ? 'active' : ''}`}
      style={{
        opacity: isActive ? 1 : 0,
        pointerEvents: isActive ? 'auto' : 'none',
        zIndex: isActive ? 10 : 0,
      }}
    >
      {children}
      {isActive && notesVisible && noteText && (
        <SpeakerNote title={noteTitle} text={noteText} />
      )}
    </div>
  );
}
