const SEED_USERS = [
  { id: "u1", name: "Admin CRM", email: "admin@crmcode.com", password: "Zancudo.123", role: "Administrador" },
  { id: "u2", name: "Supervisor CRM", email: "supervisor@crmcode.com", password: "super123", role: "Supervisor" },
  { id: "u3", name: "Vendedor CRM", email: "vendedor@crmcode.com", password: "vendedor123", role: "Vendedor" }
];

const SEED_CONTACTS = [
  {
    id: "1",
    name: "Sofía Rodríguez",
    email: "sofia.rod@spectra.io",
    phone: "+34 612 345 678",
    company: "Spectra Tech",
    status: "Negociación",
    value: 12500,
    source: "Recomendado",
    assignedTo: "u3",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "2",
    name: "Alejandro Gómez",
    email: "agomez@innovacorp.com",
    phone: "+52 55 1234 5678",
    company: "Innova Corp",
    status: "Prospecto",
    value: 5000,
    source: "Sitio Web",
    assignedTo: "u3",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "3",
    name: "Ana María Silva",
    email: "ana.silva@andesdev.cl",
    phone: "+56 9 8765 4321",
    company: "Andes Development",
    status: "Propuesta",
    value: 24000,
    source: "LinkedIn",
    assignedTo: "u1",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "4",
    name: "Carlos Mendoza",
    email: "carlos@nexussolutions.co",
    phone: "+57 300 123 4567",
    company: "Nexus Solutions",
    status: "Contactado",
    value: 8200,
    source: "Feria Comercial",
    assignedTo: "u3",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "5",
    name: "Lucía Fernández",
    email: "lfernandez@vertex.es",
    phone: "+34 699 888 777",
    company: "Vertex Studios",
    status: "Cerrado Ganado",
    value: 35000,
    source: "Búsqueda Orgánica",
    assignedTo: "u2",
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "6",
    name: "Roberto Martínez",
    email: "roberto@datall.com.mx",
    phone: "+52 55 9876 5432",
    company: "DataLL Analytics",
    status: "Cerrado Perdido",
    value: 15000,
    source: "LinkedIn",
    assignedTo: "u1",
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const SEED_TASKS = [
  { id: "t1", contactId: "1", title: "Enviar propuesta técnica final", dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], completed: false },
  { id: "t2", contactId: "3", title: "Presentar demo de la plataforma", dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], completed: false },
  { id: "t3", contactId: "4", title: "Llamada de seguimiento inicial", dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], completed: true },
  { id: "t4", contactId: "2", title: "Investigar competidores y necesidades", dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], completed: false }
];

const SEED_INTERACTIONS = [
  { id: "i1", contactId: "1", type: "Reunión", note: "Presentamos el portafolio y se mostraron muy interesados en la integración móvil.", date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: "i2", contactId: "4", type: "Llamada", note: "Conversación introductoria. El cliente busca automatizar su embudo de marketing.", date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: "i3", contactId: "5", type: "Correo", note: "Contrato firmado y primer pago recibido. Iniciamos onboarding la próxima semana.", date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString() }
];

const DEFAULT_STAGES = [
  "Prospecto",
  "Contactado",
  "Propuesta",
  "Negociación",
  "Cerrado Ganado",
  "Cerrado Perdido"
];

export const getLocalData = () => {
  const users = localStorage.getItem("crm_users");
  const contacts = localStorage.getItem("crm_contacts");
  const tasks = localStorage.getItem("crm_tasks");
  const interactions = localStorage.getItem("crm_interactions");
  const stages = localStorage.getItem("crm_stages");
  const googleSheetUrl = localStorage.getItem("crm_gsheet_url") || "";

  return {
    users: users ? JSON.parse(users) : SEED_USERS,
    contacts: contacts ? JSON.parse(contacts) : SEED_CONTACTS,
    tasks: tasks ? JSON.parse(tasks) : SEED_TASKS,
    interactions: interactions ? JSON.parse(interactions) : SEED_INTERACTIONS,
    stages: stages ? JSON.parse(stages) : DEFAULT_STAGES,
    googleSheetUrl
  };
};

export const saveLocalData = ({ users, contacts, tasks, interactions, stages, googleSheetUrl }) => {
  if (users) localStorage.setItem("crm_users", JSON.stringify(users));
  if (contacts) localStorage.setItem("crm_contacts", JSON.stringify(contacts));
  if (tasks) localStorage.setItem("crm_tasks", JSON.stringify(tasks));
  if (interactions) localStorage.setItem("crm_interactions", JSON.stringify(interactions));
  if (stages) localStorage.setItem("crm_stages", JSON.stringify(stages));
  if (googleSheetUrl !== undefined) localStorage.setItem("crm_gsheet_url", googleSheetUrl);
};

export const syncWithGoogleSheets = async (action, payload) => {
  const url = localStorage.getItem("crm_gsheet_url");
  if (!url) return null;

  try {
    const response = await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action, ...payload }),
    });
    return response;
  } catch (error) {
    console.error("Error al sincronizar con Google Sheets:", error);
    throw error;
  }
};

// Cargar datos (remoto + local fallback)
export const fetchAllData = async () => {
  const url = localStorage.getItem("crm_gsheet_url");
  if (!url) {
    return getLocalData();
  }

  try {
    const response = await fetch(`${url}?action=read`);
    if (!response.ok) throw new Error("Error en la respuesta del servidor");
    const remoteData = await response.json();
    
    saveLocalData({
      users: remoteData.users,
      contacts: remoteData.contacts,
      tasks: remoteData.tasks,
      interactions: remoteData.interactions,
      stages: remoteData.stages
    });
    
    return {
      users: remoteData.users || SEED_USERS,
      contacts: remoteData.contacts || [],
      tasks: remoteData.tasks || [],
      interactions: remoteData.interactions || [],
      stages: remoteData.stages || DEFAULT_STAGES,
      googleSheetUrl: url
    };
  } catch (error) {
    console.warn("Fallo al leer de Google Sheets, usando base de datos local:", error);
    return getLocalData();
  }
};
