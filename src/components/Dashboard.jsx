import React from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  CheckCircle2, 
  ArrowUpRight, 
  Briefcase
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

export default function Dashboard({ contacts, tasks, stages }) {
  // 1. Calculations
  const totalContacts = contacts.length;
  
  const closedWonValue = contacts
    .filter(c => c.status === 'Cerrado Ganado')
    .reduce((sum, c) => sum + (Number(c.value) || 0), 0);

  const pipelineValue = contacts
    .filter(c => c.status !== 'Cerrado Ganado' && c.status !== 'Cerrado Perdido')
    .reduce((sum, c) => sum + (Number(c.value) || 0), 0);

  const pendingTasks = tasks.filter(t => !t.completed).length;

  // 2. Chart data: Opportunities per Stage
  const stageCounts = stages.map(stage => {
    const stageContacts = contacts.filter(c => c.status === stage);
    const count = stageContacts.length;
    const value = stageContacts.reduce((sum, c) => sum + (Number(c.value) || 0), 0);
    return { name: stage, Oportunidades: count, Valor: value };
  });

  // 3. Lead source distribution
  const sourceDistribution = contacts.reduce((acc, c) => {
    acc[c.source] = (acc[c.source] || 0) + 1;
    return acc;
  }, {});

  const sourceData = Object.entries(sourceDistribution).map(([name, count]) => ({
    name,
    count,
    percentage: Math.round((count / totalContacts) * 100) || 0
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-6">
      {/* Upper header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Panel de Control</h2>
          <p className="text-slate-400 text-sm">Resumen de rendimiento y métricas clave de CRMCode.</p>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* KPI 1 */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 bg-gradient-to-l from-blue-500/10 to-transparent w-24 h-24 rounded-bl-full pointer-events-none"></div>
          <div className="flex justify-between items-start">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Ventas Ganadas</p>
            <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-400">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-white">
              ${closedWonValue.toLocaleString('es-ES')}
            </h3>
            <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
              <TrendingUp className="h-3 w-3" />
              <span>Cerradas con éxito</span>
            </p>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden group hover:border-indigo-500/50 transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 bg-gradient-to-l from-indigo-500/10 to-transparent w-24 h-24 rounded-bl-full pointer-events-none"></div>
          <div className="flex justify-between items-start">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Valor del Embudo</p>
            <div className="bg-indigo-500/10 p-2 rounded-lg text-indigo-400">
              <Briefcase className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-white">
              ${pipelineValue.toLocaleString('es-ES')}
            </h3>
            <p className="text-[11px] text-indigo-400 flex items-center gap-1 mt-1 font-medium">
              <ArrowUpRight className="h-3 w-3" />
              <span>Oportunidades activas</span>
            </p>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden group hover:border-purple-500/50 transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 bg-gradient-to-l from-purple-500/10 to-transparent w-24 h-24 rounded-bl-full pointer-events-none"></div>
          <div className="flex justify-between items-start">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Contactos</p>
            <div className="bg-purple-500/10 p-2 rounded-lg text-purple-400">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-white">{totalContacts}</h3>
            <p className="text-[11px] text-purple-400 flex items-center gap-1 mt-1 font-medium">
              <span>Registrados en la BD</span>
            </p>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden group hover:border-amber-500/50 transition-all duration-300">
          <div className="absolute top-0 right-0 p-6 bg-gradient-to-l from-amber-500/10 to-transparent w-24 h-24 rounded-bl-full pointer-events-none"></div>
          <div className="flex justify-between items-start">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Tareas Pendientes</p>
            <div className="bg-amber-500/10 p-2 rounded-lg text-amber-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-white">{pendingTasks}</h3>
            <p className="text-[11px] text-amber-400 flex items-center gap-1 mt-1 font-medium">
              <span>Por completar</span>
            </p>
          </div>
        </div>
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Opportunity Value Chart */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Valor Total por Fases</h3>
            <p className="text-xs text-slate-400 mb-4">Representación del capital asignado a cada etapa.</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stageCounts} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                  formatter={(val) => [`$${val.toLocaleString('es-ES')}`, 'Valor']}
                />
                <Area type="monotone" dataKey="Valor" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Sources breakdown */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Canales de Adquisición</h3>
            <p className="text-xs text-slate-400 mb-4">Origen de las oportunidades capturadas.</p>
          </div>
          <div className="space-y-4">
            {sourceData.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-8">Sin datos de origen disponibles</p>
            ) : (
              sourceData.slice(0, 5).map((source) => (
                <div key={source.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">{source.name}</span>
                    <span className="text-slate-400">{source.count} ({source.percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full" 
                      style={{ width: `${source.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="border-t border-slate-800 pt-4 mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>Canales analizados</span>
            <span className="font-semibold text-white">{sourceData.length}</span>
          </div>
        </div>
      </div>

      {/* Secondary Chart: Count of Deals */}
      <div className="glass-panel p-5 rounded-2xl">
        <div>
          <h3 className="text-sm font-semibold text-white">Número de Oportunidades</h3>
          <p className="text-xs text-slate-400 mb-4">Cantidad de negociaciones por etapa.</p>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stageCounts}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                labelStyle={{ color: '#fff', fontWeight: 'bold' }}
              />
              <Bar dataKey="Oportunidades" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
