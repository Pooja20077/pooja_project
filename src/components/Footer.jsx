import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E5E2DC] bg-[#F3F1EC]/50">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#6E6961] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-serif text-base font-medium text-[#141414]">
            CBE Style Edit
          </span>
          <span className="mx-2 text-[#D5D0C6]">|</span>
          <span>Coimbatore&apos;s Top 10 Fashion Stores Guide</span>
        </div>
        <p className="tracking-wide">
          RS Puram · Prozone Mall · Brookefields · Fun Republic · Lakshmi Mills
        </p>
      </div>
    </footer>
  );
}
