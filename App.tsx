
import React, { useState, useEffect, useMemo } from 'react';
import { UserRole, User, Barbershop, SubscriptionPlan, SubscriptionStatus, Appointment, Service } from './types';
import DashboardLayout from './components/DashboardLayout';
import OwnerOverview from './components/OwnerOverview';
import PublicBooking from './components/PublicBooking';
import AdminOverview from './components/AdminOverview';
import BarberOverview from './components/BarberOverview';
import LiveConsultation from './components/LiveConsultation';
import LoginPage from './components/LoginPage';
import CustomerCRM from './components/CustomerCRM';
import ManagementPanel from './components/ManagementPanel';
import AICopilot from './components/AICopilot';

const STORAGE_KEY = 'barberflow_v1_session';
const STATE_KEY = 'barberflow_v1_state';

const INITIAL_SERVICES: Service[] = [
  { id: '1', shopId: 'shop-1', name: 'Corte Tradicional', description: 'Corte clássico com tesoura ou máquina.', price: 50, durationMinutes: 40, category: 'CORTE' },
  { id: '2', shopId: 'shop-1', name: 'Barba Terapia', description: 'Toalha quente e massagem relaxante.', price: 40, durationMinutes: 30, category: 'BARBA' },
  { id: '3', shopId: 'shop-1', name: 'Combo Premium', description: 'Corte + Barba + Sobrancelha.', price: 85, durationMinutes: 75, category: 'ESTETICA' },
  { id: '4', shopId: 'shop-1', name: 'Platinado Global', description: 'Descoloração total com tratamento.', price: 180, durationMinutes: 120, category: 'QUIMICA' },
];

const INITIAL_BARBERS = [
  { id: 'b1', name: 'Ricardo Silva', avatar: 'https://picsum.photos/seed/b1/100', rating: 4.9 },
  { id: 'b2', name: 'Marcos Oliver', avatar: 'https://picsum.photos/seed/b2/100', rating: 4.8 },
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [currentView, setCurrentView] = useState('overview');
  const [isPublic, setIsPublic] = useState(false);
  const [showLiveConsult, setShowLiveConsult] = useState(false);
  
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem(`${STATE_KEY}_appointments`);
    return saved ? JSON.parse(saved) : [];
  });
  
  const [shopBalance, setShopBalance] = useState(() => {
    const saved = localStorage.getItem(`${STATE_KEY}_balance`);
    return saved ? Number(saved) : 14850;
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(`${STATE_KEY}_appointments`, JSON.stringify(appointments));
    localStorage.setItem(`${STATE_KEY}_balance`, shopBalance.toString());
  }, [appointments, shopBalance]);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      setIsPublic(hash.startsWith('booking'));
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleLogin = (email: string, pass: string) => {
    if (email === 'jcodogn@gmail.com' && pass === 'Pedro12@') {
      setUser({ id: 'adm-1', name: 'Admin Master', email: 'jcodogn@gmail.com', role: UserRole.ADMIN });
      setCurrentView('admin-stats');
    } else if (email.includes('owner')) {
      setUser({ id: 'u1', name: 'João Barber', email, role: UserRole.OWNER, shopId: 'shop-1' });
      setCurrentView('overview');
    } else {
      alert('Acesso negado.');
    }
  };

  const addAppointment = (newApp: Appointment) => {
    setAppointments(prev => [newApp, ...prev]);
    setShopBalance(prev => prev + newApp.totalPrice);
  };

  const metrics = useMemo(() => {
    const revenue = appointments.reduce((acc, curr) => acc + curr.totalPrice, 0);
    return { revenue, count: appointments.length, clients: new Set(appointments.map(a => a.clientId)).size };
  }, [appointments]);

  if (isPublic) {
    return (
      <div className="min-h-screen bg-black text-white selection:bg-gold selection:text-black">
        {showLiveConsult && <LiveConsultation onClose={() => setShowLiveConsult(false)} />}
        <PublicBooking shopName="Barbearia Nobre" onBookingComplete={addAppointment} services={INITIAL_SERVICES} barbers={INITIAL_BARBERS} />
        <div className="fixed bottom-6 right-6 flex gap-2 z-50">
            <button onClick={() => setShowLiveConsult(true)} className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center text-gold shadow-2xl hover:bg-white/20 transition-all"><i className="fa-solid fa-headset text-xl"></i></button>
            <button onClick={() => window.location.hash = ''} className="px-4 py-2 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-2xl shadow-2xl">Admin Login</button>
        </div>
      </div>
    );
  }

  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <DashboardLayout user={user} currentView={currentView} setCurrentView={setCurrentView} onLogout={() => setUser(null)}>
      {user.role === UserRole.OWNER ? (
        <>
            {currentView === 'overview' && <OwnerOverview metrics={metrics} appointments={appointments} />}
            {currentView === 'agenda' && <div className="p-20 text-center text-gray-500">Módulo de Agenda Visual em construção...</div>}
            {currentView === 'services' && <ManagementPanel services={INITIAL_SERVICES} />}
            {currentView === 'barbers' && <ManagementPanel services={[]} />}
            {currentView === 'clients' && <CustomerCRM />}
            {currentView === 'wallet' && (
                <div className="p-8 bg-dark-card rounded-3xl border border-white/5">
                    <h1 className="text-3xl font-bold mb-6">Minha Carteira</h1>
                    <div className="bg-gold p-8 rounded-2xl text-black">
                        <p className="text-xs font-black uppercase tracking-widest mb-1 opacity-70">Saldo Disponível</p>
                        <h2 className="text-5xl font-black mb-8">R$ {shopBalance.toLocaleString()}</h2>
                        <button className="bg-black text-gold px-8 py-3 rounded-xl font-bold uppercase tracking-widest hover:scale-105 transition-all">Solicitar Saque PIX</button>
                    </div>
                </div>
            )}
            {currentView === 'subscription' && <div className="p-20 text-center text-gray-500">Módulo Stripe Billing em construção...</div>}
            <AICopilot businessData={{ metrics, services: INITIAL_SERVICES.length, balance: shopBalance }} />
        </>
      ) : <AdminOverview />}
    </DashboardLayout>
  );
};

export default App;
