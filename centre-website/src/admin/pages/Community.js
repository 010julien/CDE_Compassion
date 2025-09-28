import React from 'react';
import { MessageSquare, Shield, Trash2 } from 'lucide-react';

const AdminCommunity = () => {
  return (
    <div className="mt-16  space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Communauté</h1>
        <p className="text-neutral-600 dark:text-neutral-400">Modérez les discussions et le chat communautaire.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold">Chat général</div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Salon: general</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary btn-sm">
              <Shield className="w-4 h-4" />
              Activer le filtrage
            </button>
            <button className="btn-ghost btn-sm">
              <Trash2 className="w-4 h-4" />
              Purger anciens messages
            </button>
          </div>
        </div>

        <div className="card p-6">
          <div className="font-semibold mb-2">Guidelines</div>
          <ul className="text-sm text-neutral-600 dark:text-neutral-400 list-disc pl-5 space-y-1">
            <li>Respect et bienveillance</li>
            <li>Aucun contenu offensant</li>
            <li>Modération proactive</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminCommunity;
