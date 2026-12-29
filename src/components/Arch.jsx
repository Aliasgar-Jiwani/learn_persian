import './Arch.css';

/** The pointed Persian arch (taq) that frames every picture in the app. */
export default function Arch({ tone = 'sky', className = '', children }) {
  return (
    <span className={`arch arch--${tone} ${className}`}>
      <span className="arch__pane">{children}</span>
    </span>
  );
}
