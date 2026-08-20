import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  Plus, 
  Calendar, 
  Trash2, 
  MessageSquare, 
  User, 
  Activity,
  PlusCircle,
  Tag
} from 'lucide-react';

export default function Tasks({ tasks, contacts, interactions, onAddTask, onToggleTask, onDeleteTask, onAddInteraction }) {
  const [activeSubTab, setActiveSubTab] = useState('tasks'); // 'tasks' or 'notes'
  
  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskContactId, setTaskContactId] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');

  // Note/Interaction form state
  const [noteContent, setNoteContent] = useState('');
  const [noteContactId, setNoteContactId] = useState('');
  const [noteType, setNoteType] = useState('Reunión');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskTitle || !taskContactId) return;

    onAddTask({
      id: 't-' + Date.now(),
      contactId: taskContactId,
      title: taskTitle,
      dueDate: taskDueDate || new Date().toISOString().split('T')[0],
      completed: false,
      createdAt: new Date().toISOString()
    });

    setTaskTitle('');
    setTaskContactId('');
    setTaskDueDate('');
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteContent || !noteContactId) return;

    onAddInteraction({
      id: 'i-' + Date.now(),
      contactId: noteContactId,
      type: noteType,
      note: noteContent,
      date: new Date().toISOString()
    });

    setNoteContent('');
    setNoteContactId('');
  };

  return (
    <div className="space-y-6">
      {/* Tab Selector */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Actividades y Pendientes</h2>
          <p className="text-slate-400 text-sm">Gestiona el día a día y guarda bitácoras de tus reuniones.</p>
        </div>
        <div className="flex bg-slate-800/80 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab('tasks')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeSubTab === 'tasks' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Tareas
          </button>
          <button
            onClick={() => setActiveSubTab('notes')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeSubTab === 'notes' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Historial de Notas
          </button>
        </div>
      </div>

      {activeSubTab === 'tasks' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create Task Form */}
          <div className="glass-panel p-5 rounded-2xl h-fit">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <PlusCircle className="h-5 w-5 text-blue-500" />
              Nueva Tarea
            </h3>
            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Descripción de la Tarea</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Enviar cotización técnica..."
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Asociar Contacto</label>
                <select
                  required
                  value={taskContactId}
                  onChange={(e) => setTaskContactId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="">Seleccione un contacto...</option>
                  {contacts.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Fecha Límite</label>
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-blue-600/10"
              >
                Añadir Tarea
              </button>
            </form>
          </div>

          {/* Tasks List */}
          <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white mb-2">Tareas Registradas</h3>
            
            {tasks.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">No hay tareas pendientes en este momento.</p>
            ) : (
              <div className="divide-y divide-slate-800/80">
                {tasks.map(task => {
                  const contact = contacts.find(c => c.id === task.contactId);
                  const isOverdue = new Date(task.dueDate) < new Date() && !task.completed;
                  
                  return (
                    <div key={task.id} className="py-3 flex items-center justify-between gap-4 group">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onToggleTask(task.id)}
                          className="text-slate-500 hover:text-blue-500 transition-colors"
                        >
                          {task.completed ? (
                            <CheckSquare className="h-5 w-5 text-blue-500" />
                          ) : (
                            <Square className="h-5 w-5" />
                          )}
                        </button>
                        <div className="flex flex-col">
                          <span className={`text-sm ${task.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                            {task.title}
                          </span>
                          <span className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                            <User className="h-3 w-3" /> {contact ? `${contact.name} (${contact.company})` : 'Contacto desconocido'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 font-semibold ${
                          task.completed 
                            ? 'bg-slate-800 text-slate-500'
                            : isOverdue
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          <Calendar className="h-3 w-3" />
                          {task.dueDate}
                        </span>
                        <button
                          onClick={() => onDeleteTask(task.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create Note Form */}
          <div className="glass-panel p-5 rounded-2xl h-fit">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              Nueva Nota / Interacción
            </h3>
            <form onSubmit={handleAddNote} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Contacto Relacionado</label>
                <select
                  required
                  value={noteContactId}
                  onChange={(e) => setNoteContactId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="">Seleccione un contacto...</option>
                  {contacts.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Tipo de Contacto</label>
                <select
                  value={noteType}
                  onChange={(e) => setNoteType(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="Reunión">Reunión</option>
                  <option value="Llamada">Llamada</option>
                  <option value="Correo">Correo</option>
                  <option value="Nota Interna">Nota Interna</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Contenido / Minuta de Reunión</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Detalles sobre lo conversado con el cliente..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-blue-600/10"
              >
                Registrar Nota
              </button>
            </form>
          </div>

          {/* Timeline of interactions */}
          <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white mb-2">Bitácora de Interacciones</h3>
            
            {interactions.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">Aún no hay interacciones registradas.</p>
            ) : (
              <div className="relative pl-6 border-l border-slate-800 space-y-6">
                {interactions.map(item => {
                  const contact = contacts.find(c => c.id === item.contactId);
                  
                  return (
                    <div key={item.id} className="relative group">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] top-1 bg-slate-900 border-2 border-blue-500 h-4.5 w-4.5 rounded-full flex items-center justify-center">
                        <Activity className="h-2 w-2 text-blue-400" />
                      </span>
                      
                      <div className="glass-panel p-4 rounded-xl space-y-2">
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold uppercase tracking-wider">
                              {item.type}
                            </span>
                            <span className="text-xs text-slate-300 font-semibold flex items-center gap-1">
                              <User className="h-3.5 w-3.5 text-slate-500" />
                              {contact ? `${contact.name} (${contact.company})` : 'Contacto desconocido'}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500">
                            {new Date(item.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
