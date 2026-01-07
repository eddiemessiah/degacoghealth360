
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { ROLE_LABELS } from '../constants';
import { 
  Users, 
  Activity, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  FlaskConical,
  Stethoscope
} from 'lucide-react';

const StatCard: React.FC<{ label: string; value: string; icon: React.ReactNode; color: string }> = ({ label, value, icon, color }) => (
  <div className="glass p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all group">
    <div className="flex items-center justify-between mb-3">
      <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-400 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <span className="text-green-400 text-xs font-bold flex items-center gap-1 bg-green-400/10 px-2 py-1 rounded-full">
        <TrendingUp size={12} /> +12%
      </span>
    </div>
    <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</h3>
    <p className="text-2xl font-bold text-white mt-1">{value}</p>
  </div>
);

const DoctorDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard label="Today's Appointments" value="12" icon={<Calendar />} color="blue" />
      <StatCard label="Patients Seen" value="45" icon={<Users />} color="indigo" />
      <StatCard label="Pending Lab Results" value="3" icon={<FlaskConical />} color="orange" />
      <StatCard label="Overall Rating" value="4.9" icon={<Activity />} color="emerald" />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass p-6 rounded-2xl border border-white/10">
        <h2 className="text-lg font-bold text-white mb-4">Upcoming Appointments</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-blue-400 font-bold">JD</div>
              <div className="flex-1">
                <p className="text-sm font-bold text-white">John Doe</p>
                <p className="text-xs text-slate-400">Routine Checkup • 09:30 AM</p>
              </div>
              <button className="px-3 py-1.5 bg-blue-600/20 text-blue-400 text-xs font-bold rounded-lg border border-blue-600/30">View Chart</button>
            </div>
          ))}
        </div>
      </div>
      <div className="glass p-6 rounded-2xl border border-white/10">
        <h2 className="text-lg font-bold text-white mb-4">Patient Vitals Monitoring</h2>
        <div className="h-64 flex items-center justify-center text-slate-500 border-2 border-dashed border-white/5 rounded-xl">
           [Vitals Trend Chart Placeholder]
        </div>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard label="Total Staff" value="240" icon={<Users />} color="blue" />
      <StatCard label="Occupancy Rate" value="88%" icon={<Activity />} color="indigo" />
      <StatCard label="Monthly Revenue" value="$420k" icon={<FileText />} color="emerald" />
      <StatCard label="System Health" value="Stable" icon={<CheckCircle2 />} color="cyan" />
    </div>
    <div className="glass p-6 rounded-2xl border border-white/10">
      <h2 className="text-lg font-bold text-white mb-4">System Activity Log</h2>
      <div className="space-y-2">
        {['System backup completed', 'New user role created: Nurse-Lead', 'Database maintenance scheduled', 'Server load peak detected'].map((log, i) => (
          <div key={i} className="text-xs text-slate-400 flex items-center gap-2 py-2 border-b border-white/5 last:border-0">
             <AlertCircle size={14} className="text-blue-500" /> {log} <span className="ml-auto text-slate-600 italic">2 mins ago</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const DefaultDashboard = ({ role }: { role: UserRole }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center glass rounded-3xl border border-white/10">
    <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mb-6 text-blue-400">
      <Stethoscope size={40} />
    </div>
    <h2 className="text-2xl font-bold text-white mb-2">{ROLE_LABELS[role]} Dashboard</h2>
    <p className="text-slate-400 max-w-md mx-auto">
      Welcome to your workspace. This module is currently under active synchronization. 
      You have full access to core features via the sidebar.
    </p>
    <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-lg px-6">
       <div className="h-2 w-full bg-blue-600/30 rounded-full"></div>
       <div className="h-2 w-full bg-blue-600/30 rounded-full animate-pulse"></div>
       <div className="h-2 w-full bg-blue-600/30 rounded-full"></div>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Welcome, {user.full_name.split(' ')[0]}</h1>
        <p className="text-slate-400">Here's a breakdown of current operations for {ROLE_LABELS[user.role]}.</p>
      </div>

      {user.role === UserRole.SUPER_ADMIN || user.role === UserRole.HOSPITAL_ADMIN ? (
        <AdminDashboard />
      ) : user.role === UserRole.DOCTOR ? (
        <DoctorDashboard />
      ) : (
        <DefaultDashboard role={user.role} />
      )}
    </div>
  );
};

export default Dashboard;
