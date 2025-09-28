// Utilitaire pour tester la connexion avec le backend TG-0810
import { useState } from 'react';
import { authService, analyticsService, centersService, projectsService } from '../services/api';

export const testBackendConnection = async () => {
  const results = {
    timestamp: new Date().toISOString(),
    tests: [],
    summary: {
      total: 0,
      passed: 0,
      failed: 0,
    }
  };

  // Test 1: Vérifier si le backend répond
  try {
    results.tests.push({
      name: 'Backend Health Check',
      status: 'running',
      description: 'Vérification de la disponibilité du backend'
    });

    const response = await fetch(process.env.REACT_APP_API_URL || 'http://localhost:3003');
    const isHealthy = response.ok;
    
    results.tests[0].status = isHealthy ? 'passed' : 'failed';
    results.tests[0].result = isHealthy ? 'Backend accessible' : `Erreur ${response.status}`;
    results.tests[0].details = {
      url: process.env.REACT_APP_API_URL || 'http://localhost:3003',
      status: response.status,
      statusText: response.statusText
    };
  } catch (error) {
    results.tests[0].status = 'failed';
    results.tests[0].result = 'Backend inaccessible';
    results.tests[0].error = error.message;
  }

  // Test 2: Test d'authentification
  try {
    results.tests.push({
      name: 'Authentication Test',
      status: 'running',
      description: 'Test de connexion avec des identifiants de test'
    });

    const authResult = await authService.login({
      email: 'admin@tg-0810.org',
      password: 'admin123'
    });

    results.tests[1].status = authResult.success ? 'passed' : 'failed';
    results.tests[1].result = authResult.success ? 'Authentification réussie' : authResult.error;
    results.tests[1].details = {
      hasToken: !!authResult.accessToken,
      userRole: authResult.user?.role,
      userName: authResult.user?.name
    };
  } catch (error) {
    results.tests[1].status = 'failed';
    results.tests[1].result = 'Erreur d\'authentification';
    results.tests[1].error = error.message;
  }

  // Test 3: Test des analytics
  try {
    results.tests.push({
      name: 'Analytics API Test',
      status: 'running',
      description: 'Test de récupération des statistiques'
    });

    const analyticsResult = await analyticsService.getDashboard();

    results.tests[2].status = analyticsResult.success ? 'passed' : 'failed';
    results.tests[2].result = analyticsResult.success ? 'Analytics disponibles' : analyticsResult.error;
    results.tests[2].details = analyticsResult.success ? {
      hasOverview: !!analyticsResult.data?.dashboard?.overview,
      totalCenters: analyticsResult.data?.dashboard?.overview?.totalCenters,
      totalProjects: analyticsResult.data?.dashboard?.overview?.totalProjects
    } : null;
  } catch (error) {
    results.tests[2].status = 'failed';
    results.tests[2].result = 'Erreur analytics';
    results.tests[2].error = error.message;
  }

  // Test 4: Test des centres
  try {
    results.tests.push({
      name: 'Centers API Test',
      status: 'running',
      description: 'Test de récupération des centres'
    });

    const centersResult = await centersService.getCenters();

    results.tests[3].status = centersResult.success ? 'passed' : 'failed';
    results.tests[3].result = centersResult.success ? 'Centres récupérés' : centersResult.error;
    results.tests[3].details = centersResult.success ? {
      count: centersResult.data?.centers?.length || 0,
      hasPagination: !!centersResult.data?.pagination
    } : null;
  } catch (error) {
    results.tests[3].status = 'failed';
    results.tests[3].result = 'Erreur centres';
    results.tests[3].error = error.message;
  }

  // Test 5: Test des projets
  try {
    results.tests.push({
      name: 'Projects API Test',
      status: 'running',
      description: 'Test de récupération des projets'
    });

    const projectsResult = await projectsService.getProjects();

    results.tests[4].status = projectsResult.success ? 'passed' : 'failed';
    results.tests[4].result = projectsResult.success ? 'Projets récupérés' : projectsResult.error;
    results.tests[4].details = projectsResult.success ? {
      count: projectsResult.data?.projects?.length || 0,
      hasPagination: !!projectsResult.data?.pagination
    } : null;
  } catch (error) {
    results.tests[4].status = 'failed';
    results.tests[4].result = 'Erreur projets';
    results.tests[4].error = error.message;
  }

  // Calculer le résumé
  results.summary.total = results.tests.length;
  results.summary.passed = results.tests.filter(t => t.status === 'passed').length;
  results.summary.failed = results.tests.filter(t => t.status === 'failed').length;
  results.summary.successRate = Math.round((results.summary.passed / results.summary.total) * 100);

  return results;
};

// Fonction pour afficher les résultats dans la console
export const logTestResults = (results) => {
  console.group('🧪 Test de Connexion Backend TG-0810');
  console.log(`📊 Résumé: ${results.summary.passed}/${results.summary.total} tests réussis (${results.summary.successRate}%)`);
  console.log(`⏰ Timestamp: ${results.timestamp}`);
  
  results.tests.forEach((test, index) => {
    const icon = test.status === 'passed' ? '✅' : test.status === 'failed' ? '❌' : '⏳';
    console.group(`${icon} ${test.name}`);
    console.log(`Description: ${test.description}`);
    console.log(`Résultat: ${test.result}`);
    
    if (test.details) {
      console.log('Détails:', test.details);
    }
    
    if (test.error) {
      console.error('Erreur:', test.error);
    }
    
    console.groupEnd();
  });
  
  console.groupEnd();
};

// Hook React pour utiliser les tests
export const useConnectionTest = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const runTests = async () => {
    setLoading(true);
    try {
      const testResults = await testBackendConnection();
      setResults(testResults);
      logTestResults(testResults);
      return testResults;
    } catch (error) {
      console.error('Erreur lors des tests:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, runTests };
};
