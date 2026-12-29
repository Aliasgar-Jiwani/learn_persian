import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft } from 'lucide-react';
import './StepLayout.css';

export default function StepLayout({
  currentStep,
  totalSteps,
  onCloseUrl,
  children,
  onContinue,
  onBack,
  continueLabel = 'Continue',
  continueDisabled = false,
  continueVariant = 'primary', // "primary", "success", "danger"
  showCount = true,
}) {
  const progressPercent = totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0;

  // Arrow keys move between steps, so a word list can be read without the mouse.
  useEffect(() => {
    function onKeyDown(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, [role="dialog"]')) return;
      if (e.key === 'ArrowRight' && !continueDisabled) onContinue?.();
      if (e.key === 'ArrowLeft') onBack?.();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onContinue, onBack, continueDisabled]);

  return (
    <div className="step-layout">
      <header className="step-layout__header">
        <Link to={onCloseUrl} className="step-layout__close" aria-label="Close and go back to the lesson">
          <X size={24} />
        </Link>
        <div
          className="step-layout__track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={totalSteps}
          aria-valuenow={currentStep}
          aria-label="Progress in this section"
        >
          <div className="step-layout__fill" style={{ width: `${progressPercent}%` }} />
        </div>
        {showCount && totalSteps > 1 && (
          <span className="step-layout__count">{Math.min(currentStep + 1, totalSteps)} of {totalSteps}</span>
        )}
      </header>

      <div className="step-layout__content">
        <div className="step-layout__inner">{children}</div>
      </div>

      <footer className="step-layout__footer">
        <div className="step-layout__actions">
          {onBack && (
            <button type="button" className="btn btn--quiet btn--large" onClick={onBack}>
              <ChevronLeft size={20} aria-hidden="true" />
              Back
            </button>
          )}
          <button
            type="button"
            className={`btn btn--${continueVariant} btn--large step-layout__continue`}
            onClick={onContinue}
            disabled={continueDisabled}
          >
            {continueLabel}
          </button>
        </div>
      </footer>
    </div>
  );
}
