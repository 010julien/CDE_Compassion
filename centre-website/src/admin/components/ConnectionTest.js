// Composant de test de connexion backend pour l'admin TG-0810
import React, { useState } from 'react';
import { testBackendConnection } from '../../utils/testConnection';
import { 
  Play, 
  CheckCircle, 
  XCircle, 
  Clock, 
  RefreshCw, 
  Server, 
  Wifi, 
  WifiOff,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

const ConnectionTest = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedTests, setExpandedTests] = useState({});

  const runTests = async () => {
    setLoading(true);
    try {
      const testResults = await testBackendConnection();
      setResults(testResults);
    } catch (error) {
      console.error('Erreur lors des tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTestExpansion = (index) => {
    setExpandedTests(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'running':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'passed':
        return 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20';
      case 'failed':
        return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20';
      default:
        return 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50';
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
            <Server className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Test de Connexion Backend
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Vérifiez la connectivité avec l'API TG-0810
            </p>
          </div>
        </div>
        
        <button
          onClick={runTests}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors"
        >
          {loading ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          {loading ? 'Test en cours...' : 'Lancer les tests'}
        </button>
      </div>

      {/* Résumé des résultats */}
      {results && (
        <div className="mb-6">
          <div className="flex items-center gap-4 p-4 bg-neutral-50 dark:bg-neutral-700/50 rounded-lg">
            <div className="flex items-center gap-2">
              {results.summary.successRate === 100 ? (
                <Wifi className="w-5 h-5 text-green-500" />
              ) : results.summary.successRate > 50 ? (
                <Wifi className="w-5 h-5 text-yellow-500" />
              ) : (
                <WifiOff className="w-5 h-5 text-red-500" />
              )}
              <span className="font-medium text-neutral-900 dark:text-white">
                Statut: {results.summary.successRate === 100 ? 'Excellent' : 
                        results.summary.successRate > 50 ? 'Partiel' : 'Problème'}
              </span>
            </div>
            
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              {results.summary.passed}/{results.summary.total} tests réussis ({results.summary.successRate}%)
            </div>
            
            <div className="text-xs text-neutral-500 dark:text-neutral-500 ml-auto">
              {new Date(results.timestamp).toLocaleString('fr-FR')}
            </div>
          </div>
        </div>
      )}

      {/* Liste des tests */}
      {results && (
        <div className="space-y-3">
          {results.tests.map((test, index) => (
            <div
              key={index}
              className={`border rounded-lg transition-all ${getStatusColor(test.status)}`}
            >
              <div
                className="flex items-center justify-between p-4 cursor-pointer"
                onClick={() => toggleTestExpansion(index)}
              >
                <div className="flex items-center gap-3">
                  {getStatusIcon(test.status)}
                  <div>
                    <div className="font-medium text-neutral-900 dark:text-white">
                      {test.name}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {test.description}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${
                    test.status === 'passed' ? 'text-green-600 dark:text-green-400' :
                    test.status === 'failed' ? 'text-red-600 dark:text-red-400' :
                    'text-yellow-600 dark:text-yellow-400'
                  }`}>
                    {test.result}
                  </span>
                  
                  {(test.details || test.error) && (
                    expandedTests[index] ? 
                      <ChevronDown className="w-4 h-4 text-neutral-400" /> :
                      <ChevronRight className="w-4 h-4 text-neutral-400" />
                  )}
                </div>
              </div>

              {/* Détails expandables */}
              {expandedTests[index] && (test.details || test.error) && (
                <div className="px-4 pb-4 border-t border-neutral-200 dark:border-neutral-600">
                  <div className="mt-3 space-y-2">
                    {test.details && (
                      <div>
                        <div className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                          Détails:
                        </div>
                        <div className="bg-neutral-100 dark:bg-neutral-700 rounded p-2 text-xs font-mono">
                          <pre className="whitespace-pre-wrap text-neutral-800 dark:text-neutral-200">
                            {JSON.stringify(test.details, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                    
                    {test.error && (
                      <div>
                        <div className="text-sm font-medium text-red-700 dark:text-red-300 mb-1">
                          Erreur:
                        </div>
                        <div className="bg-red-100 dark:bg-red-900/30 rounded p-2 text-xs font-mono text-red-800 dark:text-red-200">
                          {test.error}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Message d'aide */}
      {!results && !loading && (
        <div className="text-center py-8">
          <Server className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
          <p className="text-neutral-600 dark:text-neutral-400 mb-2">
            Aucun test effectué
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-500">
            Cliquez sur "Lancer les tests" pour vérifier la connexion avec le backend
          </p>
        </div>
      )}

      {/* Configuration actuelle */}
      <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-700">
        <div className="text-sm text-neutral-600 dark:text-neutral-400">
          <div className="flex items-center justify-between">
            <span>URL Backend:</span>
            <code className="bg-neutral-100 dark:bg-neutral-700 px-2 py-1 rounded text-xs">
              {process.env.REACT_APP_API_URL || 'http://localhost:3002'}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionTest;
