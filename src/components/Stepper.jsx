/**
 * Stepper Component
 * 
 * Purpose: Visual progress indicator for multi-step forms
 * Features:
 * - Shows current, completed, and upcoming steps
 * - Clickable steps for navigation (optional)
 * - Accessible with ARIA labels
 * - Responsive design
 * - Modern visual design with animations
 */

export default function Stepper({ 
  steps, 
  currentStep, 
  onStepClick,
  allowNavigation = false 
}) {
  const getStepStatus = (index) => {
    if (index < currentStep) return "completed";
    if (index === currentStep) return "active";
    return "upcoming";
  };

  return (
    <nav className="booking-stepper" aria-label="Booking progress">
      <ol className="stepper-list">
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isClickable = allowNavigation && index < currentStep;
          
          return (
            <li 
              key={step.id}
              className={`stepper-step stepper-step-${status}`}
            >
              <button
                type="button"
                className="stepper-button"
                onClick={() => isClickable && onStepClick?.(index)}
                disabled={!isClickable}
                aria-current={status === "active" ? "step" : undefined}
                aria-label={`Step ${index + 1}: ${step.label}${status === "completed" ? " (completed)" : ""}`}
              >
                <span className="stepper-number">
                  {status === "completed" ? (
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 16 16" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path 
                        d="M13.5 4L6 11.5L2.5 8" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </span>
                <span className="stepper-label">{step.label}</span>
                {step.subtitle && (
                  <span className="stepper-subtitle">{step.subtitle}</span>
                )}
              </button>
              
              {index < steps.length - 1 && (
                <div className="stepper-connector" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
