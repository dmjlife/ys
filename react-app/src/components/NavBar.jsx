import { useDeck } from '../hooks/useDeck';

export default function NavBar() {
  const { current, totalSlides, changeSlide } = useDeck();
  const progress = ((current + 1) / totalSlides) * 100;

  return (
    <div className="nav-bar">
      <button
        className="nav-btn"
        onClick={() => changeSlide(-1)}
        disabled={current === 0}
      >
        &larr; Back
      </button>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="slide-counter">
        {current + 1} / {totalSlides}
      </span>
      <button
        className="nav-btn"
        onClick={() => changeSlide(1)}
        disabled={current === totalSlides - 1}
      >
        Next &rarr;
      </button>
    </div>
  );
}
