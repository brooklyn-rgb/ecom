// components/storefront/Checkout/CheckoutSteps.tsx
interface CheckoutStepsProps {
  activeStep: 'shipping' | 'payment' | 'review';
}

export default function CheckoutSteps({ activeStep }: CheckoutStepsProps) {
  const steps = [
    { id: 'shipping', label: 'Shipping', description: 'Address & delivery' },
    { id: 'payment', label: 'Payment', description: 'Payment method' },
    { id: 'review', label: 'Review', description: 'Confirm order' },
  ];

  const activeIndex = steps.findIndex(step => step.id === activeStep);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              {/* Step Circle */}
              <div className={`
                w-10 h-10 rounded-full border-2 flex items-center justify-center font-medium
                ${index < activeIndex ? 'bg-green-100 border-green-600 text-green-600' :
                  index === activeIndex ? 'bg-blue-100 border-blue-600 text-blue-600' :
                  'bg-gray-100 border-gray-300 text-gray-400'}
              `}>
                {index < activeIndex ? '✓' : index + 1}
              </div>
              
              {/* Step Label */}
              <div className="mt-2 text-center">
                <div className={`text-sm font-medium ${
                  index <= activeIndex ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {step.label}
                </div>
                <div className="text-xs text-gray-500 hidden sm:block">
                  {step.description}
                </div>
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className={`flex-1 h-1 mx-2 sm:mx-4 ${
                index < activeIndex ? 'bg-green-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Mobile Step Indicator */}
      <div className="sm:hidden mt-4 text-center">
        <div className="text-sm font-medium text-gray-900">
          Step {activeIndex + 1} of {steps.length}: {steps[activeIndex].label}
        </div>
      </div>
    </div>
  );
}