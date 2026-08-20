import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Contacts from './components/Contacts';
import Pipeline from './components/Pipeline';
import Tasks from './components/Tasks';
import Configuration from './components/Configuration';
import Login from './components/Login';
import { 
  fetchAllData, 
  saveLocalData, 
  syncWithGoogleSheets, 
  getLocalData 
} from './services/db';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  
  // Auth state
  const [currentUser, setCurrentUser] = useState(null);
  
  // Responsive sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // App state
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [stages, setStages] = useState([]);
  const [googleSheetUrl, setGoogleSheetUrl] = useState('');

  // Initial load
  useEffect(() => {
    const initApp = async () => {
      try {
        const data = await fetchAllData();
        setUsers(data.users || []);
        setContacts(data.contacts || []);
        setTasks(data.tasks || []);
        setInteractions(data.interactions || []);
        setStages(data.stages || []);
        setGoogleSheetUrl(data.googleSheetUrl || '');
        
        // Auto session recovery if exists in sessionStorage
        const savedUser = sessionStorage.getItem("crm_current_user");
        if (savedUser) {
          setCurrentUser(JSON.parse(savedUser));
        }
      } catch (err) {
        console.error("Error cargando base de datos inicial:", err);
      } finally {
        setLoading(false);
      }
    };
    initApp();
  }, []);

  // Helper to update state and persist
  const updateAndPersist = (updatedState) => {
    const newState = {
      users: updatedState.users ?? users,
      contacts: updatedState.contacts ?? contacts,
      tasks: updatedState.tasks ?? tasks,
      interactions: updatedState.interactions ?? interactions,
      stages: updatedState.stages ?? stages,
      googleSheetUrl: updatedState.googleSheetUrl !== undefined ? updatedState.googleSheetUrl : googleSheetUrl
    };

    // Update React State
    if (updatedState.users) setUsers(updatedState.users);
    if (updatedState.contacts) setContacts(updatedState.contacts);
    if (updatedState.tasks) setTasks(updatedState.tasks);
    if (updatedState.interactions) setInteractions(updatedState.interactions);
    if (updatedState.stages) setStages(updatedState.stages);
    if (updatedState.googleSheetUrl !== undefined) setGoogleSheetUrl(updatedState.googleSheetUrl);

    // Save to LocalStorage
    saveLocalData(newState);

    // Sync in background to Google Sheets if configured
    if (googleSheetUrl || updatedState.googleSheetUrl) {
      syncWithGoogleSheets("sync", {
        users: newState.users,
        contacts: newState.contacts,
        tasks: newState.tasks,
        interactions: newState.interactions,
        stages: newState.stages
      }).catch(err => {
        console.error("Fallo al sincronizar con Google Sheets en segundo plano:", err);
      });
    }
  };

  // Auth Handlers
  const handleLogin = (user) => {
    setCurrentUser(user);
    sessionStorage.setItem("crm_current_user", JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem("crm_current_user");
    setActiveTab('dashboard');
  };

  // Contacts Handlers
  const handleAddContact = (newContact) => {
    const updated = [newContact, ...contacts];
    updateAndPersist({ contacts: updated });
  };

  const handleUpdateContact = (updatedContact) => {
    const updated = contacts.map(c => c.id === updatedContact.id ? updatedContact : c);
    updateAndPersist({ contacts: updated });
  };

  const handleDeleteContact = (contactId) => {
    const updatedContacts = contacts.filter(c => c.id !== contactId);
    const updatedTasks = tasks.filter(t => t.contactId !== contactId);
    const updatedInteractions = interactions.filter(i => i.contactId !== contactId);
    updateAndPersist({ 
      contacts: updatedContacts, 
      tasks: updatedTasks, 
      interactions: updatedInteractions 
    });
  };

  // Tasks Handlers
  const handleAddTask = (newTask) => {
    const updated = [newTask, ...tasks];
    updateAndPersist({ tasks: updated });
  };

  const handleToggleTask = (taskId) => {
    const updated = tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
    updateAndPersist({ tasks: updated });
  };

  const handleDeleteTask = (taskId) => {
    const updated = tasks.filter(t => t.id !== taskId);
    updateAndPersist({ tasks: updated });
  };

  // Interactions Handlers
  const handleAddInteraction = (newInteraction) => {
    const updated = [newInteraction, ...interactions];
    updateAndPersist({ interactions: updated });
  };

  // Settings Config Handlers
  const handleSaveConfig = (newUrl, newStages) => {
    updateAndPersist({ 
      googleSheetUrl: newUrl, 
      stages: newStages 
    });
  };

  const handleResetToDefaults = () => {
    localStorage.removeItem("crm_users");
    localStorage.removeItem("crm_contacts");
    localStorage.removeItem("crm_tasks");
    localStorage.removeItem("crm_interactions");
    localStorage.removeItem("crm_stages");
    localStorage.removeItem("crm_gsheet_url");
    
    const defaultData = getLocalData();
    setUsers(defaultData.users);
    setContacts(defaultData.contacts);
    setTasks(defaultData.tasks);
    setInteractions(defaultData.interactions);
    setStages(defaultData.stages);
    setGoogleSheetUrl(defaultData.googleSheetUrl);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center gap-4">
        <div className="relative flex h-10 w-10">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-10 w-10 bg-blue-500"></span>
        </div>
        <p className="text-sm font-semibold text-slate-400">Cargando base de datos de CRMCode...</p>
      </div>
    );
  }

  // Redirect to Login if user is not authenticated
  if (!currentUser) {
    return <Login users={users} onLogin={handleLogin} />;
  }

  // Filter CRM Data based on user role
  // "Vendedor" can only view and edit their own contacts
  const displayContacts = currentUser.role === 'Vendedor' 
    ? contacts.filter(c => c.assignedTo === currentUser.id) 
    : contacts;

  const displayTasks = currentUser.role === 'Vendedor'
    ? tasks.filter(t => displayContacts.some(c => c.id === t.contactId))
    : tasks;

  const displayInteractions = currentUser.role === 'Vendedor'
    ? interactions.filter(i => displayContacts.some(c => c.id === i.contactId))
    : interactions;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between md:hidden shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-1.5 rounded-lg text-white">
            <span className="font-extrabold text-sm tracking-tight">C</span>
          </div>
          <span className="font-bold text-sm text-white">CRMCode</span>
        </div>
        <button 
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Navigation sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        googleSheetUrl={googleSheetUrl}
        currentUser={currentUser}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Workspace Area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto h-screen">
        {activeTab === 'dashboard' && (
          <Dashboard 
            contacts={displayContacts} 
            tasks={displayTasks} 
            stages={stages} 
          />
        )}
        
        {activeTab === 'contacts' && (
          <Contacts 
            contacts={displayContacts} 
            stages={stages}
            users={users}
            currentUser={currentUser}
            onAddContact={handleAddContact} 
            onUpdateContact={handleUpdateContact} 
            onDeleteContact={handleDeleteContact} 
          />
        )}

        {activeTab === 'pipeline' && (
          <Pipeline 
            contacts={displayContacts} 
            stages={stages} 
            onUpdateContact={handleUpdateContact} 
            setActiveTab={setActiveTab} 
          />
        )}

        {activeTab === 'tasks' && (
          <Tasks 
            tasks={displayTasks} 
            contacts={displayContacts} 
            interactions={displayInteractions} 
            onAddTask={handleAddTask} 
            onToggleTask={handleToggleTask} 
            onDeleteTask={handleDeleteTask} 
            onAddInteraction={handleAddInteraction} 
          />
        )}

        {/* Prevent unauthorized access to configuration */}
        {activeTab === 'config' && currentUser.role === 'Administrador' && (
          <Configuration 
            googleSheetUrl={googleSheetUrl} 
            setGoogleSheetUrl={setGoogleSheetUrl} 
            stages={stages} 
            setStages={setStages} 
            onSaveConfig={handleSaveConfig} 
            onResetToDefaults={handleResetToDefaults} 
          />
        )}
      </main>
    </div>
  );
}
