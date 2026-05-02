export default function SpeakerNote({ title, text }) {
  return (
    <div className="speaker-note visible">
      <h4>{title}</h4>
      <p style={{ whiteSpace: 'pre-line' }}>{text}</p>
    </div>
  );
}
