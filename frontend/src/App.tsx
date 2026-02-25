import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/Layout';
import MentorForm from './components/MentorForm';
import MentorList from './components/MentorList';

function AppContent() {
  const [activeView, setActiveView] = useState<'form' | 'list'>('form');

  return (
    <Layout activeView={activeView} onViewChange={setActiveView}>
      {activeView === 'form' ? <MentorForm /> : <MentorList />}
    </Layout>
  );
}

function App() {
  return <AppContent />;
}

export default App;
