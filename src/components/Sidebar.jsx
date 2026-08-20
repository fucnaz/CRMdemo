import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Kanban, 
  CheckSquare, 
  Settings, 
  Database,
  Sparkles,
  LogOut,
  UserCheck,
  X
} from 'lucide-react';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  googleSheetUrl, 
  currentUser, 
  onLogout,
  isOpen,
  onClose
}) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'contacts', name: 'Contactos', icon: Users },
    { id: 'pipeline', name: 'Embudo de Ventas', icon: Kanban },
    { id: 'tasks', name: 'Tareas y Notas', icon: CheckSquare },
  ];

  if (currentUser?.role === 'Administrador') {
    menuItems.push({ id: 'config', name: 'Configuración', icon: Settings });
  }

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
        ></div>
      )}

      {/* Sidebar Container */}
      <aside className={`fixed md:sticky z-40 top-0 left-0 w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-2 rounded-lg text-white shadow-lg shadow-blue-500/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  CRMCode
                </h1>
                <span className="text-xs text-slate-500 font-medium">Demo Premium</span>
              </div>
            </div>
            
            {/* Close button for mobile */}
            <button 
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white md:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose(); // Auto close on mobile click
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Connection & Session Card */}
        <div className="p-4 border-t border-slate-800 space-y-4">
          {/* DB connection status */}
          <div className="glass-panel p-3 rounded-xl flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {googleSheetUrl ? (
                  <div className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </div>
                ) : (
                  <span className="inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                )}
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  {googleSheetUrl ? 'Sincronizado' : 'Modo Local'}
                </span>
              </div>
              <Database className={`h-3.5 w-3.5 ${googleSheetUrl ? 'text-emerald-400' : 'text-amber-500'}`} />
            </div>
          </div>

          {/* User Session Profile */}
          {currentUser && (
            <div className="bg-slate-800/40 border border-slate-800 p-3 rounded-xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 truncate">
                <div className="bg-slate-850 p-2 rounded-lg text-blue-400 shrink-0">
                  <UserCheck className="h-4.5 w-4.5" />
                </div>
                <div className="truncate">
                  <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{currentUser.role}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors shrink-0"
                title="Cerrar sesión"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
