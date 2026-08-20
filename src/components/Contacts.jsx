import React, { useState } from 'react';
import { 
  Search, 
  Mail, 
  Phone, 
  Building2, 
  Trash2, 
  Edit2, 
  X, 
  UserPlus, 
  CheckCircle2,
  User
} from 'lucide-react';

export default function Contacts({ 
  contacts, 
  stages, 
  users, 
  currentUser, 
  onAddContact, 
  onUpdateContact, 
  onDeleteContact 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentContact, setCurrentContact] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: stages[0] || 'Prospecto',
    value: '',
    source: 'Directo',
    assignedTo: currentUser?.id || 'u3'
  });

  const handleOpenModal = (contact = null) => {
    if (contact) {
      setCurrentContact(contact);
      setFormData({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        company: contact.company,
        status: contact.status,
        value: contact.value,
        source: contact.source,
        assignedTo: contact.assignedTo || currentUser?.id || 'u3'
      });
    } else {
      setCurrentContact(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        status: stages[0] || 'Prospecto',
        value: '',
        source: 'Directo',
        assignedTo: currentUser?.id || 'u3'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentContact(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanValue = Number(formData.value) || 0;
    
    // For Sellers, enforce that they assign contacts to themselves
    const assignedUser = currentUser?.role === 'Vendedor' ? currentUser.id : formData.assignedTo;

    if (currentContact) {
      onUpdateContact({ 
        ...currentContact, 
        ...formData, 
        value: cleanValue,
        assignedTo: assignedUser
      });
    } else {
      onAddContact({ 
        ...formData, 
        id: Date.now().toString(), 
        value: cleanValue, 
        assignedTo: assignedUser,
        createdAt: new Date().toISOString() 
      });
    }
    handleCloseModal();
  };

  // Filtered Contacts
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStage = filterStage === 'All' || contact.status === filterStage;

    return matchesSearch && matchesStage;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Directorio de Contactos</h2>
          <p className="text-slate-400 text-sm">Gestiona tus prospectos, clientes y oportunidades.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200"
        >
          <UserPlus className="h-5 w-5" />
          <span>Añadir Contacto</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass-panel p-4 rounded-2xl">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por nombre, email o empresa..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-medium shrink-0">Filtrar por etapa:</span>
          <select
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            className="w-full md:w-48 bg-slate-800 border border-slate-700/60 rounded-xl py-2.5 px-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all"
          >
            <option value="All">Todas las etapas</option>
            {stages.map(stage => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Contacts List / Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-400 bg-slate-900/40">
                <th className="py-4 px-6">Contacto</th>
                <th className="py-4 px-6">Empresa</th>
                <th className="py-4 px-6">Etapa</th>
                <th className="py-4 px-6">Valor Contrato</th>
                <th className="py-4 px-6">Responsable</th>
                <th className="py-4 px-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {filteredContacts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-500">
                    No se encontraron contactos que coincidan con la búsqueda.
                  </td>
                </tr>
              ) : (
                filteredContacts.map(contact => {
                  const assignedUser = users.find(u => u.id === contact.assignedTo);
                  
                  return (
                    <tr key={contact.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="font-semibold text-white">{contact.name}</span>
                          <div className="flex gap-3 text-xs text-slate-400 mt-1">
                            <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {contact.email}</span>
                            <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {contact.phone}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-300">
                        <span className="flex items-center gap-1.5"><Building2 className="h-4 w-4 text-slate-500" /> {contact.company}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          contact.status === 'Cerrado Ganado' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : contact.status === 'Cerrado Perdido'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : contact.status === 'Negociación'
                            ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                            : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {contact.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-semibold text-white">
                        ${Number(contact.value).toLocaleString('es-ES')}
                      </td>
                      <td className="py-4 px-6 text-slate-300">
                        <span className="flex items-center gap-1.5 text-xs">
                          <User className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                          {assignedUser ? assignedUser.name : 'No Asignado'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleOpenModal(contact)}
                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                            title="Editar contacto"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`¿Estás seguro de que deseas eliminar a ${contact.name}?`)) {
                                onDeleteContact(contact.id);
                              }
                            }}
                            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                            title="Eliminar contacto"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit Contact */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/60">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {currentContact ? 'Editar Contacto' : 'Añadir Nuevo Contacto'}
              </h3>
              <button onClick={handleCloseModal} className="text-slate-400 hover:text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  placeholder="Ej. Juan Pérez"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    placeholder="juan@ejemplo.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Teléfono</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    placeholder="+54 9 11 2345 6789"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Empresa</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    placeholder="Spectra Corp"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Canal de Origen</label>
                  <select
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Directo">Directo</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Sitio Web">Sitio Web</option>
                    <option value="Recomendado">Recomendado</option>
                    <option value="Feria Comercial">Feria Comercial</option>
                    <option value="Búsqueda Orgánica">Búsqueda Orgánica</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Fase de Pipeline</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    {stages.map(stage => (
                      <option key={stage} value={stage}>{stage}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Valor Estimado ($)</label>
                  <input
                    type="number"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    placeholder="15000"
                  />
                </div>
              </div>

              {/* Show Assigned Seller select only to Admin and Supervisor roles */}
              {currentUser?.role !== 'Vendedor' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Responsable Asignado</label>
                  <select
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex justify-end gap-3 border-t border-slate-800 pt-5 mt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition-all"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Guardar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
