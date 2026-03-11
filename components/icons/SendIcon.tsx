import React from 'react';

const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 20 20" 
    fill="currentColor" 
    {...props}
  >
    <path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.949a.75.75 0 00.95.54l3.868-1.658a.25.25 0 01.287.287l-1.658 3.868a.75.75 0 00.54.95l4.95 1.414a.75.75 0 00.95-.826l-2.289-8.01a.75.75 0 00-.95-.54l-8.01 2.289z" />
    <path d="M9.25 11.414a.75.75 0 00-1.06-1.06l-4.25 4.25a.75.75 0 001.06 1.06l4.25-4.25z" />
  </svg>
);

export default SendIcon;
