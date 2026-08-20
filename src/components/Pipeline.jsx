import React from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  TrendingUp, 
  Building2, 
  DollarSign, 
  CheckCircle2, 
  Plus
} from 'lucide-react';

export default function Pipeline({ contacts, stages, onUpdateContact, setActiveTab }) {
  // Move contact to next or previous stage
  const moveContact = (contact, direction) => {
    const currentIndex = stages.indexOf(contact.status);
    if (currentIndex === -1) return;
    
    let nextIndex = currentIndex + direction;
    if (nextIndex >= 0 && nextIndex < stages.length) {
      onUpdateContact({
        ...contact,
        status: stages[nextIndex]
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Embudo de Ventas (Pipeline)</h2>
          <p className="text-slate-400 text-sm">Visualiza tus oportunidades y haz avanzar tus tratos comerciales.</p>
        </div>
        <button
          onClick={() => setActiveTab('contacts')}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium px-4 py-2.5 rounded-xl transition-all duration-200"
        >
          <Plus className="h-5 w-5 text-blue-500" />
          <span>Nueva Oportunidad</span>
        </button>
      </div>

      {/* Kanban Scroll Container */}
      <div className="flex overflow-x-auto gap-4 pb-4 w-full">
        {stages.map((stage) => {
          const stageContacts = contacts.filter(c => c.status === stage);
          const totalValue = stageContacts.reduce((sum, c) => sum + (Number(c.value) || 0), 0);
          
          return (
            <div key={stage} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col w-72 shrink-0 max-h-[75vh]">
              {/* Stage Header */}
              <div className="mb-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-slate-200 text-sm truncate">{stage}</h3>
                  <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full font-bold">
                    {stageContacts.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 mt-2 font-medium">
                  <span>Valor total:</span>
                  <span className="text-blue-400 font-semibold">${totalValue.toLocaleString('es-ES')}</span>
                </div>
              </div>

              {/* Stage Cards Body */}
              <div className="space-y-3 overflow-y-auto pr-1 flex-1 min-h-[150px]">
                {stageContacts.length === 0 ? (
                  <div className="h-full border-2 border-dashed border-slate-800/60 rounded-xl flex items-center justify-center py-8">
                    <span className="text-xs text-slate-600 font-medium">Vacío</span>
                  </div>
                ) : (
                  stageContacts.map((contact) => (
                    <div 
                      key={contact.id} 
                      className="glass-panel p-3.5 rounded-xl hover:border-slate-700 transition-all duration-200 flex flex-col gap-2.5 relative group"
                    >
                      {/* Card Content */}
                      <div>
                        <h4 className="font-semibold text-xs text-white group-hover:text-blue-400 transition-colors truncate">
                          {contact.name}
                        </h4>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1">
                          <Building2 className="h-3 w-3 shrink-0" />
                          <span className="truncate">{contact.company}</span>
                        </div>
                      </div>

                      {/* Value / Badge */}
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-indigo-400 font-bold">
                          ${Number(contact.value).toLocaleString('es-ES')}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium bg-slate-800/50 px-1.5 py-0.5 rounded-md">
                          {contact.source}
                        </span>
                      </div>

                      {/* Flow Buttons */}
                      <div className="flex gap-1.5 border-t border-slate-800/80 pt-2 mt-1">
                        <button
                          disabled={stages.indexOf(stage) === 0}
                          onClick={() => moveContact(contact, -1)}
                          className="flex-1 py-1 rounded-md bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-slate-800 text-slate-400 hover:text-white flex justify-center transition-colors"
                          title="Mover atrás"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          disabled={stages.indexOf(stage) === stages.length - 1}
                          onClick={() => moveContact(contact, 1)}
                          className="flex-1 py-1 rounded-md bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-slate-800 text-slate-400 hover:text-white flex justify-center transition-colors"
                          title="Mover adelante"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
