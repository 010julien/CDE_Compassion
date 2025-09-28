import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock, Mail, LogIn } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const { isAuthenticated } = useAuth();

  // Récupérer l'URL de redirection depuis l'état de navigation ou utiliser /admin par défaut
  const from = location.state?.from?.pathname || '/admin';

  // Rediriger vers la page d'origine (ou /admin) si déjà connecté
  useEffect(() => {
    // Vérifier si l'utilisateur est déjà authentifié
    // et s'il n'est pas déjà sur la page d'administration
    if (isAuthenticated) {
      console.log('Utilisateur déjà connecté, redirection vers', from);
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Validation des champs
    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    
    setError('');
    setLoading(true);
    
    try {
      console.log('Tentative de connexion avec:', { email });
      const res = await login(email, password);
      console.log('Réponse de login:', res);
      
      if (res?.success) {
        console.log('Connexion réussie, redirection vers', from);
        // Marquer une connexion récente pour éviter une redirection prématurée par les gardes
        try { sessionStorage.setItem('tg0810_just_logged_in', String(Date.now())); } catch (_) {}
        // Redirection vers la page d'origine (ou /admin par défaut)
        navigate(from, { replace: true });
      } else {
        // Afficher le message d'erreur renvoyé par le serveur
        console.error('Erreur de connexion:', res?.error);
        let errorMessage = res?.error || 'Identifiants invalides';
        
        // Vérifier le type d'erreur pour afficher un message plus précis
        if (errorMessage.includes('network') || errorMessage.includes('serveur')) {
          errorMessage = 'Impossible de se connecter au serveur. Vérifiez votre connexion.';
        }
        
        setError(errorMessage);
      }
    } catch (err) {
      console.error('Erreur lors de la connexion:', err);
      setError('Une erreur inattendue est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 px-4">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-primary-600 flex items-center justify-center mb-3">
              <Lock className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Connexion</h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Connectez-vous pour accéder à l'admin</p>
          </div>

          {!showForgot ? (
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="email"
                    className="input pl-10"
                    placeholder="admin@tg-0810.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoFocus
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mot de passe</label>
                <input
                  type="password"
                  className="input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <button type="button" className="text-sm text-primary-600 dark:text-primary-400 hover:underline" onClick={() => { setShowForgot(true); setResetEmail(email); }}>Mot de passe oublié ?</button>
                <button type="submit" disabled={loading} className="btn-primary btn-md">
                  <LogIn className="w-5 h-5" />
                  {loading ? 'Connexion...' : 'Se connecter'}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {resetSent ? (
                <div className="text-sm text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
                  Si un compte existe pour cet email, un lien de réinitialisation a été envoyé.
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                      type="email"
                      className="input"
                      placeholder="votre@email.com"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center justify-end gap-3">
                    <button className="btn-ghost btn-md" onClick={() => setShowForgot(false)}>Retour</button>
                    <button className="btn-primary btn-md" disabled={!resetEmail} onClick={() => setResetSent(true)}>Envoyer le lien</button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <div className="text-center text-sm text-neutral-500 mt-4">
          Besoin d'aide ? <Link to="/contact" className="text-primary-600 dark:text-primary-400 hover:underline">Contactez-nous</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
