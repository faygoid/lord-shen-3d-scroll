export default function CalmToggle({ calm, onToggle }) {
  return (
    <button className="calm" type="button" onClick={onToggle} aria-pressed={calm}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 12h4l2-5 4 10 2-5h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {calm ? "Gerakan tenang aktif" : "Mode tenang"}
    </button>
  );
}
