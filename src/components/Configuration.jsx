import React, { useState } from 'react';
import { 
  Database, 
  HelpCircle, 
  Copy, 
  Check, 
  ExternalLink, 
  AlertTriangle
} from 'lucide-react';

export default function Configuration({ 
  googleSheetUrl, 
  setGoogleSheetUrl, 
  stages, 
  setStages, 
  onSaveConfig,
  onResetToDefaults
}) {
  const [inputUrl, setInputUrl] = useState(googleSheetUrl);
  const [copied, setCopied] = useState(false);
  const [stagesInput, setStagesInput] = useState(stages.join(', '));
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    const newStages = stagesInput.split(',').map(s => s.trim()).filter(Boolean);
    onSaveConfig(inputUrl, newStages);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(APPS_SCRIPT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Configuración del CRM</h2>
        <p className="text-slate-400 text-sm">Personaliza tus etapas del embudo y enlaza tu base de datos de Google Sheets.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column: Inputs */}
        <div className="md:col-span-2 space-y-6">
          {/* Main Sync Config */}
          <div className="glass-panel p-5 rounded-2xl">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-500" />
              Conexión con Google Sheets
            </h3>
            
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  URL del Script de Google Apps Script (Web App)
                </label>
                <input
                  type="url"
                  placeholder="https://script.google.com/macros/s/.../exec"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2.5 px-3.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500"
                />
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  Pega aquí la URL de la Web App obtenida al desplegar el Apps Script de tu hoja de cálculo.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Etapas del Pipeline (Separadas por comas)
                </label>
                <input
                  type="text"
                  value={stagesInput}
                  onChange={(e) => setStagesInput(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2.5 px-3.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  Define el flujo comercial del CRM. Por ejemplo: <i>Prospecto, Contactado, Negociación, Cerrado Ganado</i>
                </p>
              </div>

              <div className="flex gap-3 border-t border-slate-800/80 pt-4 mt-6">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/10 flex items-center gap-2"
                >
                  {saveSuccess ? '¡Guardado con éxito!' : 'Guardar Configuración'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('¿Estás seguro de que deseas restablecer la base de datos local, usuarios y etapas a los valores por defecto?')) {
                      onResetToDefaults();
                      setInputUrl('');
                      setStagesInput("Prospecto, Contactado, Propuesta, Negociación, Cerrado Ganado, Cerrado Perdido");
                    }
                  }}
                  className="bg-slate-850 hover:bg-slate-800 border border-slate-700/60 text-slate-300 font-semibold text-sm px-5 py-2.5 rounded-xl transition-all"
                >
                  Restaurar Valores Demo
                </button>
              </div>
            </form>
          </div>

          {/* Quick Warning/Notice */}
          <div className="bg-amber-500/10 border border-amber-500/25 p-4 rounded-xl flex gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-amber-400">Nota sobre CORS y Google Sheets</h4>
              <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                Para que Google Sheets acepte peticiones desde el navegador sin problemas de permisos, debes desplegar el Google Apps Script como <b>Web App (Aplicación Web)</b> configurando el acceso a <b>"Cualquiera" (Anyone)</b>.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Guide */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-indigo-400" />
              Guía de Instalación
            </h3>
            
            <ol className="space-y-4 text-xs text-slate-300 list-decimal pl-4 leading-relaxed">
              <li>
                Crea una nueva hoja de cálculo en <a href="https://sheets.google.com" target="_blank" rel="noreferrer" className="text-blue-400 inline-flex items-center gap-0.5 hover:underline">Google Sheets <ExternalLink className="h-3 w-3" /></a>.
              </li>
              <li>
                En el menú superior, ve a <b>Extensiones</b> &gt; <b>Apps Script</b>.
              </li>
              <li>
                Borra el código existente y pega el script provisto a la derecha.
              </li>
              <li>
                Haz clic en el icono de guardar (diskette) y presiona <b>Implementar</b> &gt; <b>Nueva implementación</b>.
              </li>
              <li>
                Selecciona tipo <b>Aplicación web</b>. Configura:
                <ul className="list-disc pl-4 mt-1 text-slate-400 space-y-0.5">
                  <li>Ejecutar como: <b>Tú (tu cuenta de Google)</b></li>
                  <li>Quién tiene acceso: <b>Cualquiera</b></li>
                </ul>
              </li>
              <li>
                Presiona <b>Implementar</b>, autoriza los permisos si te lo solicita y copia la <b>URL de la aplicación web</b>.
              </li>
              <li>
                Pega la URL aquí en la configuración del CRM.
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Full Script Box */}
      <div className="glass-panel p-5 rounded-2xl">
        <div className="flex justify-between items-center mb-3">
          <div>
            <h3 className="text-sm font-bold text-white">Código de Google Apps Script</h3>
            <p className="text-[11px] text-slate-400">Copia y pega este código en el editor de Apps Script.</p>
          </div>
          <button
            onClick={handleCopyScript}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-white px-3 py-1.5 rounded-lg border border-slate-700/80 transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar Código</span>
              </>
            )}
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto bg-slate-950 p-4 rounded-xl border border-slate-800/80">
          <pre className="text-[11px] text-slate-300 font-mono leading-relaxed whitespace-pre-wrap">
            {APPS_SCRIPT_CODE}
          </pre>
        </div>
      </div>
    </div>
  );
}

const APPS_SCRIPT_CODE = `/**
 * CRMCode - Sincronizador de Google Sheets para CRM demo
 * 
 * Este script administra las tablas del CRMCode de manera automática.
 * Crea las hojas necesarias si no existen y responde a las operaciones de lectura y sincronización.
 */

const SHEETS = {
  USERS: "Users",
  CONTACTS: "Contacts",
  TASKS: "Tasks",
  INTERACTIONS: "Interactions",
  STAGES: "Stages"
};

function doGet(e) {
  try {
    initDatabase();
    const action = e.parameter.action;
    
    if (action === "read") {
      const data = readAllData();
      return ContentService.createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success", message: "CRMCode Web App activa" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    initDatabase();
    
    const requestData = JSON.parse(e.postData.contents);
    const action = requestData.action;
    
    if (action === "sync") {
      saveAllData(requestData);
      return ContentService.createTextOutput(JSON.stringify({ status: "success", message: "Datos sincronizados correctamente" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Acción no reconocida" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Inicializa las pestañas del documento si no existen
function initDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  Object.values(SHEETS).forEach(sheetName => {
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      // Configurar encabezados por defecto
      if (sheetName === SHEETS.USERS) {
        sheet.appendRow(["ID", "Nombre", "Email", "Contraseña", "Rol"]);
      } else if (sheetName === SHEETS.CONTACTS) {
        sheet.appendRow(["ID", "Nombre", "Email", "Teléfono", "Empresa", "Etapa", "Valor", "Origen", "Asignado A (User ID)", "Fecha de Creación"]);
      } else if (sheetName === SHEETS.TASKS) {
        sheet.appendRow(["ID", "Contacto ID", "Título", "Fecha Límite", "Completada", "Fecha de Creación"]);
      } else if (sheetName === SHEETS.INTERACTIONS) {
        sheet.appendRow(["ID", "Contacto ID", "Tipo", "Nota", "Fecha"]);
      } else if (sheetName === SHEETS.STAGES) {
        sheet.appendRow(["Nombre de Etapa"]);
      }
    }
  });
}

// Lee los datos de la hoja de cálculo
function readAllData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  const usersSheet = ss.getSheetByName(SHEETS.USERS);
  const usersData = usersSheet.getDataRange().getValues();
  const users = parseRows(usersData, ["id", "name", "email", "password", "role"]);

  const contactsSheet = ss.getSheetByName(SHEETS.CONTACTS);
  const contactsData = contactsSheet.getDataRange().getValues();
  const contacts = parseRows(contactsData, ["id", "name", "email", "phone", "company", "status", "value", "source", "assignedTo", "createdAt"]);

  const tasksSheet = ss.getSheetByName(SHEETS.TASKS);
  const tasksData = tasksSheet.getDataRange().getValues();
  const tasks = parseRows(tasksData, ["id", "contactId", "title", "dueDate", "completed", "createdAt"]);

  const interactionsSheet = ss.getSheetByName(SHEETS.INTERACTIONS);
  const interactionsData = interactionsSheet.getDataRange().getValues();
  const interactions = parseRows(interactionsData, ["id", "contactId", "type", "note", "date"]);

  const stagesSheet = ss.getSheetByName(SHEETS.STAGES);
  const stagesData = stagesSheet.getDataRange().getValues();
  const stages = stagesData.slice(1).map(row => row[0]).filter(Boolean);

  return { users, contacts, tasks, interactions, stages };
}

// Helper para parsear filas a JSON
function parseRows(dataRows, keys) {
  if (dataRows.length <= 1) return [];
  const rows = dataRows.slice(1);
  return rows.map(row => {
    const obj = {};
    keys.forEach((key, idx) => {
      let val = row[idx];
      // Manejar tipos de datos especiales
      if (key === "completed") val = (val === true || String(val).toLowerCase() === "true");
      if (key === "value") val = Number(val) || 0;
      if (val instanceof Date) val = val.toISOString();
      obj[key] = val;
    });
    return obj;
  });
}

// Sobrescribe y sincroniza todas las hojas con el payload local
function saveAllData(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (data.users) {
    const sheet = ss.getSheetByName(SHEETS.USERS);
    sheet.clearContents();
    sheet.appendRow(["ID", "Nombre", "Email", "Contraseña", "Rol"]);
    data.users.forEach(u => {
      sheet.appendRow([u.id, u.name, u.email, u.password, u.role]);
    });
  }

  if (data.contacts) {
    const sheet = ss.getSheetByName(SHEETS.CONTACTS);
    sheet.clearContents();
    sheet.appendRow(["ID", "Nombre", "Email", "Teléfono", "Empresa", "Etapa", "Valor", "Origen", "Asignado A (User ID)", "Fecha de Creación"]);
    data.contacts.forEach(c => {
      sheet.appendRow([c.id, c.name, c.email, c.phone, c.company, c.status, c.value, c.source, c.assignedTo || "", c.createdAt]);
    });
  }

  if (data.tasks) {
    const sheet = ss.getSheetByName(SHEETS.TASKS);
    sheet.clearContents();
    sheet.appendRow(["ID", "Contacto ID", "Título", "Fecha Límite", "Completada", "Fecha de Creación"]);
    data.tasks.forEach(t => {
      sheet.appendRow([t.id, t.contactId, t.title, t.dueDate, t.completed, t.createdAt]);
    });
  }

  if (data.interactions) {
    const sheet = ss.getSheetByName(SHEETS.INTERACTIONS);
    sheet.clearContents();
    sheet.appendRow(["ID", "Contacto ID", "Tipo", "Nota", "Fecha"]);
    data.interactions.forEach(i => {
      sheet.appendRow([i.id, i.contactId, i.type, i.note, i.date]);
    });
  }

  if (data.stages) {
    const sheet = ss.getSheetByName(SHEETS.STAGES);
    sheet.clearContents();
    sheet.appendRow(["Nombre de Etapa"]);
    data.stages.forEach(stage => {
      sheet.appendRow([stage]);
    });
  }
}`;
