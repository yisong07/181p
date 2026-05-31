import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Stats/Dashboard';
import CalendarView from './components/Calendar/CalendarView';
import TimeBlockManager from './components/TimeBlock/TimeBlockManager';
import TaskList from './components/Task/TaskList';
import StatisticsView from './components/Stats/StatisticsView';
import './App.css';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onTabChange={setActiveTab} />;
      case 'calendar':
        return <CalendarView />;
      case 'timeblocks':
        return <TimeBlockManager />;
      case 'tasks':
        return <TaskList />;
      case 'stats':
        return <StatisticsView />;
      default:
        return <Dashboard onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-6 overflow-hidden">
          <div className="max-w-6xl mx-auto h-[calc(100vh-112px)]">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
