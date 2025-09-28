import React, { useEffect, useRef, useState } from 'react';
import chatService from '../../services/chatService';
import { useAuth } from '../../contexts/AuthContext';
import { Send, MessageSquare, X } from 'lucide-react';

const ChatRoom = ({ roomId, title = 'Chat' }) => {
  const { user, isAuthenticated, login } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [showIdentityModal, setShowIdentityModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    const unsubscribe = chatService.subscribe(roomId, (event) => {
      if (event.type === 'messages_updated') {
        setMessages(event.payload.messages || []);
      } else if (event.type === 'message_new') {
        setMessages((prev) => [...prev, event.payload.message]);
      }
    });
    return () => unsubscribe();
  }, [roomId]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages.length]);

  // Open identity modal if user is not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setShowIdentityModal(true);
    } else {
      setShowIdentityModal(false);
    }
  }, [isAuthenticated]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (!isAuthenticated) {
      setShowIdentityModal(true);
      return;
    }

    const sender = { id: user?.id || 'user', name: user?.name || 'Utilisateur' };

    chatService.sendMessage(roomId, { text, user: sender });
    setText('');
  };

  return (
    <div className="card p-0 overflow-hidden">
      <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-700 flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-neutral-900 dark:text-white">{title}</h3>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">Salon: {roomId}</div>
        </div>
      </div>

      {!isAuthenticated && (
        <div className="px-6 py-3 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 text-sm flex items-center justify-between">
          <span>Vous devez vous connecter (email et mot de passe) pour discuter.</span>
          <button onClick={() => setShowIdentityModal(true)} className="btn-accent btn-sm">Se connecter</button>
        </div>
      )}

      <div ref={listRef} className="px-6 py-4 h-80 overflow-y-auto space-y-3 bg-white dark:bg-neutral-800">
        {messages.length === 0 && (
          <div className="text-center text-neutral-500 dark:text-neutral-400 text-sm">Aucun message pour le moment. Démarrez la conversation !</div>
        )}
        {messages.map((m) => (
          <div key={m.id} className="flex flex-col">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-medium text-neutral-700 dark:text-neutral-300">{m.user?.name || 'Utilisateur'}</span>
              <span className="mx-1">•</span>
              <span>{new Date(m.createdAt).toLocaleString()}</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-neutral-100 w-fit max-w-[80%]">
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900">
        <div className="flex items-center gap-3">
          <input
            type="text"
            className="input flex-1"
            placeholder="Écrire un message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={2000}
            disabled={!isAuthenticated}
          />
          <button type="submit" className="btn-primary">
            <Send className="w-4 h-4" />
            Envoyer
          </button>
        </div>
      </form>

      {/* Identity Modal */}
      {showIdentityModal && !isAuthenticated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowIdentityModal(false)}></div>
          <div className="relative bg-white dark:bg-neutral-800 rounded-2xl shadow-large w-full max-w-md border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
              <h3 className="font-semibold text-neutral-900 dark:text-white">{showForgot ? 'Réinitialiser le mot de passe' : 'Connexion requise'}</h3>
              <button className="text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200" onClick={() => setShowIdentityModal(false)} aria-label="Fermer">
                <X className="w-5 h-5" />
              </button>
            </div>
            {!showForgot ? (
              <>
                <div className="px-6 py-4 space-y-4">
                  <p className="text-sm text-neutral-600 dark:text-neutral-300">Veuillez vous connecter pour participer au chat.</p>
                  {authError && (
                    <div className="text-sm text-red-600 dark:text-red-400">{authError}</div>
                  )}
                  <div className="space-y-3">
                    <input
                      type="email"
                      className="input"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoFocus
                    />
                    <input
                      type="password"
                      className="input"
                      placeholder="Mot de passe"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div>
                    <button type="button" className="text-sm text-primary-600 dark:text-primary-400 hover:underline" onClick={() => { setShowForgot(true); setResetEmail(email); }}>
                      Mot de passe oublié ?
                    </button>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-700 flex justify-end gap-3 bg-neutral-50 dark:bg-neutral-900 rounded-b-2xl">
                  <button className="btn-ghost" onClick={() => setShowIdentityModal(false)}>Annuler</button>
                  <button
                    className="btn-primary"
                    disabled={authLoading || !email || !password}
                    onClick={async () => {
                      setAuthError('');
                      setAuthLoading(true);
                      const res = await login(email, password);
                      setAuthLoading(false);
                      if (res?.success) {
                        setShowIdentityModal(false);
                      } else {
                        setAuthError(res?.error || 'Identifiants invalides');
                      }
                    }}
                  >
                    {authLoading ? 'Connexion...' : 'Se connecter'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="px-6 py-4 space-y-4">
                  {resetSuccess ? (
                    <div className="text-sm text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
                      {resetSuccess}
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">Entrez votre email pour recevoir un lien de réinitialisation.</p>
                      <input
                        type="email"
                        className="input"
                        placeholder="Email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        autoFocus
                      />
                    </>
                  )}
                </div>
                <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-700 flex justify-between gap-3 bg-neutral-50 dark:bg-neutral-900 rounded-b-2xl">
                  <button className="btn-ghost" onClick={() => setShowForgot(false)}>Retour à la connexion</button>
                  {!resetSuccess && (
                    <button
                      className="btn-primary"
                      disabled={resetLoading || !resetEmail}
                      onClick={async () => {
                        setResetLoading(true);
                        // Simulation d'envoi (sans backend)
                        setResetSuccess("Si un compte existe pour cet email, un lien de réinitialisation a été envoyé.");
                        setResetLoading(false);
                      }}
                    >
                      {resetLoading ? 'Envoi...' : 'Envoyer le lien'}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatRoom;
