import React from 'react';
import { AGENT_CONTACT } from '../data/products';

export const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-300 py-10 px-4 text-sm">
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <p className="font-bold text-white">{AGENT_CONTACT.brand}</p>
          <p className="text-slate-400">{AGENT_CONTACT.address}</p>
        </div>
        <div className="text-slate-400">
          <p>{AGENT_CONTACT.phoneDisplay} · {AGENT_CONTACT.hours}</p>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
        created design &amp; development by deskawps
      </div>
    </div>
  </footer>
);
