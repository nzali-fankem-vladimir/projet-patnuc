import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  number: number;
  title: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  const stepNumbers = steps.map(step => step.number);

  return (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-semibold text-sm
                ${currentStep === step.number
                  ? 'bg-green-500 border-green-500 text-white'
                  : currentStep > step.number
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'bg-gray-300 border-gray-300 text-gray-500'
                }`}
            >
              {currentStep > step.number ? (
                <Check className="w-5 h-5" />
              ) : (
                step.number
              )}
            </div>
            <span className="text-xs text-gray-600 mt-2 text-center max-w-20">
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className="w-8 h-0.5 bg-gray-300 mt-4"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}