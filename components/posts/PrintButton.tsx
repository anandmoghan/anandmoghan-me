'use client';

import { useState } from 'react';

// A text link in the post's top row; styled as a link by .text-link.
export default function PrintButton() {
  const [isPrinting, setIsPrinting] = useState(false);

  const handlePrint = () => {
    setIsPrinting(true);
    // Small delay to ensure print styles are applied
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);
  };

  return (
    <button
      type="button"
      onClick={handlePrint}
      disabled={isPrinting}
      className="print-button text-link"
      title="Print or save as PDF"
    >
      Print
    </button>
  );
}
