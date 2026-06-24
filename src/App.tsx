import { useState, useEffect, useCallback } from 'react';
import {
  MapPin,
  Users,
  Settings,
  Shield,
  Bell,
  Map,
  Phone,
  MessageCircle,
  Navigation,
  Battery,
  Wifi,
  WifiOff,
  Home,
  Briefcase,
  School,
  ShoppingBag,
  Coffee,
  Car,
  ChevronRight,
  Eye,
  EyeOff,
  Plus,
  Check,
  AlertTriangle,
  Heart,
  Clock,
  Share2,
  Volume2,
  Smartphone,
  User,
  LogOut,
} from 'lucide-react';

type Screen = 'welcome' | 'dashboard' | 'members' | 'history' | 'settings' | 'sos-alert';

interface FamilyMember {
  id: string;
  name: string;
  avatar: string;
  status: 'safe' | 'moving' | 'offline';
  location: string;
  lastSeen: string;
  battery: number;
  coordinates: { x: number; y: number };
  color: string;
}

interface LocationHistory {
  id: string;
  memberId: string;
  place: string;
  address: string;
  icon: 'home' | 'work' | 'school' | 'shop' | 'cafe' | 'car';
  time: string;
  date: string;
}

const familyMembers: FamilyMember[] = [
  {
    id: '1',
    name: 'Maria Rodriguez',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop',
    status: 'safe',
    location: 'Casa',
    lastSeen: 'Hace 2 min',
    battery: 85,
    coordinates: { x: 30, y: 45 },
    color: '#10b981',
  },
  {
    id: '2',
    name: 'Carlos Rodriguez',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=150&h=150&fit=crop',
    status: 'moving',
    location: 'En camino al trabajo',
    lastSeen: 'Ahora',
    battery: 62,
    coordinates: { x: 55, y: 35 },
    color: '#3b82f6',
  },
  {
    id: '3',
    name: 'Sofia Rodriguez',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop',
    status: 'safe',
    location: 'Escuela Lincoln',
    lastSeen: 'Hace 5 min',
    battery: 45,
    coordinates: { x: 70, y: 60 },
    color: '#f59e0b',
  },
  {
    id: '4',
    name: 'Abuela Rosa',
    avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?w=150&h=150&fit=crop',
    status: 'offline',
    location: 'Ultima ubicacion: Parque Central',
    lastSeen: 'Hace 2 horas',
    battery: 12,
    coordinates: { x: 45, y: 75 },
    color: '#8b5cf6',
  },
];

const locationHistory: LocationHistory[] = [
  {
    id: '1',
    memberId: '2',
    place: 'Oficina Centro',
    address: 'Av. Reforma 500, Col. Centro',
    icon: 'work',
    time: '09:15 AM',
    date: 'Hoy',
  },
  {
    id: '2',
    memberId: '3',
    place: 'Escuela Lincoln',
    address: 'Calle Universidad 123',
    icon: 'school',
    time: '07:45 AM',
    date: 'Hoy',
  },
  {
    id: '3',
    memberId: '1',
    place: 'Supermercado',
    address: 'Plaza Norte, Local 5',
    icon: 'shop',
    time: '06:30 PM',
    date: 'Ayer',
  },
  {
    id: '4',
    memberId: '2',
    place: 'Gimnasio',
    address: 'Av. Deportes 456',
    icon: 'cafe',
    time: '07:00 PM',
    date: 'Ayer',
  },
  {
    id: '5',
    memberId: '4',
    place: 'Casa',
    address: 'Calle Flores 789',
    icon: 'home',
    time: '02:00 PM',
    date: 'Ayer',
  },
];

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [showSosConfirmation, setShowSosConfirmation] = useState(false);
  const [sosSent, setSosSent] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [memberPositions, setMemberPositions] = useState(
    familyMembers.map((m) => ({ id: m.id, ...m.coordinates }))
  );
  const [locationSharing, setLocationSharing] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(false);

  // Simulate movement for "moving" status members
  useEffect(() => {
    const interval = setInterval(() => {
      setMemberPositions((prev) =>
        prev.map((pos) => {
          const member = familyMembers.find((m) => m.id === pos.id);
          if (member?.status === 'moving') {
            return {
              ...pos,
              x: Math.max(20, Math.min(80, pos.x + (Math.random() - 0.5) * 4)),
              y: Math.max(20, Math.min(80, pos.y + (Math.random() - 0.5) * 4)),
            };
          }
          return pos;
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Simulate random notifications
  useEffect(() => {
    if (currentScreen === 'dashboard') {
      const notifications = [
        'Carlos ha llegado a Casa',
        'Sofia ha salido de una zona segura',
        'Maria esta compartiendo su ubicacion',
      ];
      const timeout = setTimeout(() => {
        setNotificationMessage(notifications[Math.floor(Math.random() * notifications.length)]);
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 4000);
      }, 8000);
      return () => clearTimeout(timeout);
    }
  }, [currentScreen]);

  const handleSosPress = useCallback(() => {
    setShowSosConfirmation(true);
  }, []);

  const confirmSos = useCallback(() => {
    setShowSosConfirmation(false);
    setSosSent(true);
    setTimeout(() => setSosSent(false), 3000);
  }, []);

  const getIcon = (icon: string) => {
    switch (icon) {
      case 'home':
        return <Home size={18} />;
      case 'work':
        return <Briefcase size={18} />;
      case 'school':
        return <School size={18} />;
      case 'shop':
        return <ShoppingBag size={18} />;
      case 'cafe':
        return <Coffee size={18} />;
      case 'car':
        return <Car size={18} />;
      default:
        return <MapPin size={18} />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'safe':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse-dot" />
            Seguro
          </span>
        );
      case 'moving':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse-dot" />
            En movimiento
          </span>
        );
      case 'offline':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            <WifiOff size={12} />
            Sin conexion
          </span>
        );
      default:
        return null;
    }
  };

  // Welcome Screen
  const WelcomeScreen = () => (
    <div className="h-full flex flex-col bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-20 w-48 h-48 bg-green-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 relative z-10">
        {/* Logo */}
        <div className="mb-8 animate-scale-in">
          <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-xl flex items-center justify-center shadow-2xl border border-white/30">
            <Shield className="w-12 h-12 text-white" strokeWidth={2} />
          </div>
        </div>

        {/* App name */}
        <div className="text-center mb-4 animate-slide-up">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">FamGuard</h1>
          <p className="text-blue-200 text-lg">Seguridad Familiar</p>
        </div>

        {/* Tagline */}
        <p className="text-blue-100 text-center mb-12 max-w-xs animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Manten a tu familia segura y conectada en todo momento
        </p>

        {/* Features */}
        <div className="flex gap-6 mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-blue-200">Ubicacion</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-blue-200">Alertas</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-blue-200">Seguridad</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="px-6 pb-12 space-y-3 animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className="w-full py-4 rounded-2xl bg-white text-blue-600 font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Iniciar Sesion
        </button>
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className="w-full py-4 rounded-2xl bg-white/10 backdrop-blur text-white font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all"
        >
          Registrarse
        </button>
      </div>
    </div>
  );

  // Dashboard Screen
  const DashboardScreen = () => (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 relative z-20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-500 text-sm">Bienvenido</p>
            <h1 className="text-xl font-bold text-gray-900">Familia Rodriguez</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
              MR
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <div className="map-container absolute inset-0">
          {/* Map grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#64748b" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Roads simulation */}
          <div className="absolute top-1/3 left-0 right-0 h-3 bg-gray-400/30 transform -rotate-12" />
          <div className="absolute top-2/3 left-0 right-0 h-2 bg-gray-400/20 transform rotate-6" />
          <div className="absolute left-1/3 top-0 bottom-0 w-2 bg-gray-400/20 transform rotate-3" />
          <div className="absolute left-2/3 top-0 bottom-0 w-3 bg-gray-400/30 transform -rotate-6" />

          {/* Safe zones */}
          <div
            className="absolute w-28 h-20 rounded-2xl safe-zone"
            style={{ left: '15%', top: '35%' }}
          >
            <span className="absolute -top-6 left-2 text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded">
              Casa
            </span>
          </div>
          <div
            className="absolute w-24 h-16 rounded-2xl safe-zone"
            style={{ left: '60%', top: '50%' }}
          >
            <span className="absolute -top-6 left-2 text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded">
              Escuela
            </span>
          </div>

          {/* Member markers */}
          {memberPositions.map((pos, idx) => {
            const member = familyMembers.find((m) => m.id === pos.id);
            if (!member) return null;
            return (
              <div
                key={pos.id}
                className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-all duration-1000 ease-linear pin-marker"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  zIndex: idx + 10,
                }}
                onClick={() => setSelectedMember(member)}
              >
                {/* Pulse ring for moving members */}
                {member.status === 'moving' && (
                  <div
                    className="absolute inset-0 rounded-full animate-pulse-ring"
                    style={{ backgroundColor: member.color + '40' }}
                  />
                )}
                <div
                  className="w-10 h-10 rounded-full border-3 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold overflow-hidden"
                  style={{ backgroundColor: member.color }}
                >
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="w-3 h-3 rounded-full transform rotate-45 translate-y-[-6px] translate-x-1"
                  style={{ backgroundColor: member.color }}
                />
              </div>
            );
          })}
        </div>

        {/* Floating cards */}
        <div className="absolute top-4 left-4 right-4 z-20">
          <div className="bg-white rounded-2xl p-3 shadow-lg card-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Todos seguros</p>
                  <p className="text-xs text-gray-500">4 miembros conectados</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* SOS Button */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-30">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-red-500 animate-pulse-ring" />
          <button
            onClick={handleSosPress}
            className="sos-button w-16 h-16 rounded-full flex items-center justify-center relative transition-all duration-200"
          >
            <AlertTriangle className="w-7 h-7 text-white" />
          </button>
        </div>
        <p className="text-center text-xs text-gray-600 mt-2 font-medium">SOS</p>
      </div>

      {/* Bottom navigation */}
      <div className="bg-white border-t border-gray-100 px-6 py-3 pb-8 relative z-20">
        <div className="flex items-center justify-around">
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl nav-item-active"
          >
            <Map className="w-6 h-6" />
            <span className="text-xs font-medium">Mapa</span>
          </button>
          <button
            onClick={() => setCurrentScreen('members')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Users className="w-6 h-6" />
            <span className="text-xs font-medium">Miembros</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Clock className="w-6 h-6" />
            <span className="text-xs font-medium">Historial</span>
          </button>
          <button
            onClick={() => setCurrentScreen('settings')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs font-medium">Ajustes</span>
          </button>
        </div>
      </div>

      {/* Member detail bottom sheet */}
      {selectedMember && (
        <div className="absolute inset-0 bg-black/40 z-40 animate-fade-in" onClick={() => setSelectedMember(null)}>
          <div
            className="absolute bottom-0 left-0 right-0 bg-white bottom-sheet p-6 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
            <div className="flex items-center gap-4 mb-6">
              <img
                src={selectedMember.avatar}
                alt={selectedMember.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">{selectedMember.name}</h3>
                {getStatusBadge(selectedMember.status)}
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Battery className="w-4 h-4" />
                  {selectedMember.battery}%
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{selectedMember.location}</p>
                  <p className="text-sm text-gray-500">{selectedMember.lastSeen}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 py-3 rounded-xl bg-green-500 text-white font-medium flex items-center justify-center gap-2 hover:bg-green-600 transition-colors">
                <Phone className="w-5 h-5" />
                Llamar
              </button>
              <button className="flex-1 py-3 rounded-xl bg-blue-500 text-white font-medium flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
                Mensaje
              </button>
            </div>
            <button
              className="w-full mt-3 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
              onClick={() => setSelectedMember(null)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Notification toast */}
      {showNotification && (
        <div className="absolute top-20 left-4 right-4 z-50 animate-slide-up">
          <div className="bg-white rounded-2xl p-4 shadow-lg card-shadow-lg border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Bell className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{notificationMessage}</p>
                <p className="text-xs text-gray-500">Ahora</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Members Screen
  const MembersScreen = () => (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 px-5 pt-10 pb-6 relative">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-white">Miembros</h1>
          <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {familyMembers.map((member) => (
              <img
                key={member.id}
                src={member.avatar}
                alt={member.name}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <div className="text-white">
            <p className="font-semibold">Familia Rodriguez</p>
            <p className="text-sm text-blue-200">4 miembros</p>
          </div>
        </div>
      </div>

      {/* Members list */}
      <div className="flex-1 px-4 py-4 space-y-3 overflow-auto">
        {familyMembers.map((member, idx) => (
          <div
            key={member.id}
            className="bg-white rounded-2xl p-4 card-shadow animate-slide-up"
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div
                  className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
                    member.status === 'safe'
                      ? 'bg-green-500'
                      : member.status === 'moving'
                      ? 'bg-blue-500 animate-pulse-dot'
                      : 'bg-gray-400'
                  }`}
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.location}</p>
                <div className="flex items-center gap-2 mt-1">
                  {getStatusBadge(member.status)}
                  <span className="text-xs text-gray-400">{member.lastSeen}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                  <Battery className="w-3 h-3" />
                  {member.battery}%
                </div>
                {member.status !== 'offline' ? (
                  <Wifi className="w-4 h-4 text-green-500" />
                ) : (
                  <WifiOff className="w-4 h-4 text-gray-400" />
                )}
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2 rounded-lg bg-green-50 text-green-600 text-sm font-medium hover:bg-green-100 transition-colors flex items-center justify-center gap-1">
                <Phone className="w-4 h-4" />
                Llamar
              </button>
              <button className="flex-1 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
                <Navigation className="w-4 h-4" />
                Ver ubicacion
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* SOS Button */}
      <div className="px-4 pb-4 bg-gray-50">
        <button
          onClick={handleSosPress}
          className="w-full py-4 rounded-2xl bg-red-500 text-white font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:bg-red-600 transition-colors"
        >
          <AlertTriangle className="w-6 h-6" />
          EMERGENCIA SOS
        </button>
      </div>

      {/* Bottom navigation */}
      <div className="bg-white border-t border-gray-100 px-6 py-3 pb-8">
        <div className="flex items-center justify-around">
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Map className="w-6 h-6" />
            <span className="text-xs font-medium">Mapa</span>
          </button>
          <button
            onClick={() => setCurrentScreen('members')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl nav-item-active"
          >
            <Users className="w-6 h-6" />
            <span className="text-xs font-medium">Miembros</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Clock className="w-6 h-6" />
            <span className="text-xs font-medium">Historial</span>
          </button>
          <button
            onClick={() => setCurrentScreen('settings')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs font-medium">Ajustes</span>
          </button>
        </div>
      </div>
    </div>
  );

  // History Screen
  const HistoryScreen = () => (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 border-b border-gray-100">
        <h1 className="text-xl font-bold text-gray-900">Historial de Ubicaciones</h1>
        <p className="text-sm text-gray-500 mt-1">Ultimos lugares visitados</p>
      </div>

      {/* Date filter */}
      <div className="px-4 py-3 bg-white border-b border-gray-100">
        <div className="flex gap-2">
          {['Hoy', 'Ayer', 'Esta semana', 'Todo'].map((filter, idx) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                idx === 0
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* History list */}
      <div className="flex-1 px-4 py-4 overflow-auto">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

          {locationHistory.map((item, idx) => {
            const member = familyMembers.find((m) => m.id === item.memberId);
            return (
              <div
                key={item.id}
                className="relative pl-14 pb-6 animate-slide-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 w-5 h-5 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                </div>

                {/* Content card */}
                <div className="bg-white rounded-xl p-4 card-shadow">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                      {getIcon(item.icon)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.place}</h3>
                      <p className="text-sm text-gray-500">{item.address}</p>
                      <div className="flex items-center gap-2 mt-2">
                        {member && (
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-5 h-5 rounded-full"
                          />
                        )}
                        <span className="text-xs text-gray-400">
                          {member?.name?.split(' ')[0]}
                        </span>
                        <span className="text-xs text-gray-400">{'//'}</span>
                        <span className="text-xs text-gray-500">{item.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="bg-white border-t border-gray-100 px-6 py-3 pb-8">
        <div className="flex items-center justify-around">
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Map className="w-6 h-6" />
            <span className="text-xs font-medium">Mapa</span>
          </button>
          <button
            onClick={() => setCurrentScreen('members')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Users className="w-6 h-6" />
            <span className="text-xs font-medium">Miembros</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl nav-item-active"
          >
            <Clock className="w-6 h-6" />
            <span className="text-xs font-medium">Historial</span>
          </button>
          <button
            onClick={() => setCurrentScreen('settings')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs font-medium">Ajustes</span>
          </button>
        </div>
      </div>
    </div>
  );

  // Settings Screen
  const SettingsScreen = () => (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 border-b border-gray-100">
        <h1 className="text-xl font-bold text-gray-900">Configuracion</h1>
        <p className="text-sm text-gray-500 mt-1">Administra tu cuenta y preferencias</p>
      </div>

      {/* Profile section */}
      <div className="px-4 py-4">
        <div className="bg-white rounded-2xl p-4 card-shadow flex items-center gap-4">
          <img
            src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop"
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">Maria Rodriguez</h3>
            <p className="text-sm text-gray-500">maria.rodriguez@email.com</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Settings sections */}
      <div className="flex-1 px-4 space-y-4 overflow-auto pb-4">
        {/* Privacy section */}
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Privacidad</h4>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Share2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Compartir ubicacion</p>
                  <p className="text-xs text-gray-500">Tu familia puede verte en el mapa</p>
                </div>
              </div>
              <button
                onClick={() => setLocationSharing(!locationSharing)}
                className={`w-12 h-7 rounded-full transition-all relative ${
                  locationSharing ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    locationSharing ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  {privacyMode ? <EyeOff className="w-5 h-5 text-purple-600" /> : <Eye className="w-5 h-5 text-purple-600" />}
                </div>
                <div>
                  <p className="font-medium text-gray-900">Modo privado</p>
                  <p className="text-xs text-gray-500">Ocultar tu ubicacion temporalmente</p>
                </div>
              </div>
              <button
                onClick={() => setPrivacyMode(!privacyMode)}
                className={`w-12 h-7 rounded-full transition-all relative ${
                  privacyMode ? 'bg-purple-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    privacyMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Notifications section */}
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Alertas</h4>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Notificaciones</p>
                  <p className="text-xs text-gray-500">Alertas de llegada y salida</p>
                </div>
              </div>
              <button
                onClick={() => setAlertsEnabled(!alertsEnabled)}
                className={`w-12 h-7 rounded-full transition-all relative ${
                  alertsEnabled ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    alertsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <Volume2 className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Sonidos</p>
                  <p className="text-xs text-gray-500">Sonido de alertas SOS</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* General section */}
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">General</h4>
          </div>
          <div className="divide-y divide-gray-100">
            <button className="w-full px-4 py-4 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Zonas seguras</p>
                <p className="text-xs text-gray-500">Administra lugares importantes</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full px-4 py-4 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Dispositivos</p>
                <p className="text-xs text-gray-500">Gestiona dispositivos conectados</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full px-4 py-4 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Cuenta</p>
                <p className="text-xs text-gray-500">Email, contrasena, seguridad</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={() => setCurrentScreen('welcome')}
          className="w-full py-4 rounded-2xl bg-red-50 text-red-600 font-medium flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Cerrar sesion
        </button>
      </div>

      {/* Bottom navigation */}
      <div className="bg-white border-t border-gray-100 px-6 py-3 pb-8">
        <div className="flex items-center justify-around">
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Map className="w-6 h-6" />
            <span className="text-xs font-medium">Mapa</span>
          </button>
          <button
            onClick={() => setCurrentScreen('members')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Users className="w-6 h-6" />
            <span className="text-xs font-medium">Miembros</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Clock className="w-6 h-6" />
            <span className="text-xs font-medium">Historial</span>
          </button>
          <button
            onClick={() => setCurrentScreen('settings')}
            className="flex flex-col items-center gap-1 p-2 rounded-xl nav-item-active"
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs font-medium">Ajustes</span>
          </button>
        </div>
      </div>
    </div>
  );

  // SOS Alert Modal
  const SosAlertModal = () => (
    <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-6 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm animate-scale-in">
        {sosSent ? (
          <>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Alerta enviada</h2>
              <p className="text-gray-500 mb-6">
                Se ha notificado a todos los miembros de tu familia sobre tu emergencia.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-600">Contactando:</p>
                <div className="mt-2 space-y-2">
                  {familyMembers.slice(0, 3).map((member) => (
                    <div key={member.id} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium text-gray-900">{member.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setSosSent(false)}
                className="w-full py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 animate-bounce-subtle">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Alerta de Emergencia</h2>
              <p className="text-gray-500 mb-6">
                Se enviara una notificacion a todos los miembros de tu familia con tu ubicacion actual.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowSosConfirmation(false)}
                  className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmSos}
                  className="flex-1 py-3 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition-colors"
                >
                  Enviar SOS
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  // Main render
  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'members':
        return <MembersScreen />;
      case 'history':
        return <HistoryScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 md:p-8">
      {/* Desktop info panel */}
      <div className="hidden lg:block mr-8 max-w-md">
        <div className="text-white space-y-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">FamGuard</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight">
            Manten a tu familia <span className="text-blue-400">segura</span> y <span className="text-green-400">conectada</span>
          </h1>
          <p className="text-gray-400 text-lg">
            La aplicacion de seguridad familiar que te permite compartir ubicaciones en tiempo real, configurar zonas seguras, y enviar alertas de emergencia con un toque.
          </p>
          <div className="flex gap-6 pt-4">
            <div>
              <p className="text-3xl font-bold text-white">4+</p>
              <p className="text-gray-500">Miembros</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-gray-500">Proteccion</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">SOS</p>
              <p className="text-gray-500">Emergencia</p>
            </div>
          </div>
        </div>
      </div>

      {/* Phone mockup */}
      <div className="phone-frame w-[375px] h-[812px]">
        <div className="phone-screen w-full h-full bg-white relative">
          <div className="phone-notch" />
          {renderScreen()}
          {showSosConfirmation && <SosAlertModal />}
        </div>
      </div>
    </div>
  );
}

export default App;
