import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { UserPlus } from 'lucide-react';

const UsersPage = () => {
  const { USER_TYPES } = useAuth();

  const mockUsers = [
    { id: 1, name: 'Administrateur Principal', email: 'admin@tg-0810.org', type: USER_TYPES.ADMIN },
    { id: 2, name: 'Centre Lomé', email: 'centre.lome@tg-0810.org', type: USER_TYPES.CENTER_MANAGER },
    { id: 3, name: 'Marie Kouassi', email: 'benevole@tg-0810.org', type: USER_TYPES.VOLUNTEER },
    { id: 4, name: 'Jean Dupont', email: 'donateur@tg-0810.org', type: USER_TYPES.DONOR },
  ];

  const typeLabel = {
    [USER_TYPES.ADMIN]: 'Admin',
    [USER_TYPES.CENTER_MANAGER]: 'Gestionnaire',
    [USER_TYPES.VOLUNTEER]: 'Bénévole',
    [USER_TYPES.DONOR]: 'Donateur',
    [USER_TYPES.PARTNER]: 'Partenaire',
  };

  return (
    <div className="mt-16  space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Utilisateurs</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Gérez les comptes et les rôles.</p>
        </div>
        <button className="btn-primary btn-md">
          <UserPlus className="w-5 h-5" />
          Nouvel utilisateur
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-500">
              <th className="py-3 pr-6">Nom</th>
              <th className="py-3 pr-6">Email</th>
              <th className="py-3 pr-6">Rôle</th>
              <th className="py-3 pr-6">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((u) => (
              <tr key={u.id} className="border-t border-neutral-200 dark:border-neutral-800">
                <td className="py-3 pr-6 font-medium">{u.name}</td>
                <td className="py-3 pr-6">{u.email}</td>
                <td className="py-3 pr-6">{typeLabel[u.type]}</td>
                <td className="py-3 pr-6">
                  <div className="flex gap-2">
                    <button className="btn-secondary btn-sm">Modifier</button>
                    <button className="btn-danger btn-sm">Désactiver</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
