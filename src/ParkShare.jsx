import React, { useState, useEffect, useRef } from 'react';
import {
  Search, MapPin, Calendar, Clock, Car, Bike, Truck, Star,
  Shield, Zap, CheckCircle2, ChevronRight, Heart, User, LogOut,
  Plus, Trash2, Edit3, Eye, Phone, Mail, Navigation, Filter,
  Menu, X, Bell, DollarSign, TrendingUp, AlertCircle, Camera,
  Upload, ArrowLeft, Layers, Check, XCircle, Building2, Info
} from 'lucide-react';

// Sample realistic parking spaces (focused around Chennai / major Indian metro hubs)
const INITIAL_SPACES = [
  {
    id: 'ps-1',
    name: 'T. Nagar Smart Covered Plaza',
    ownerName: 'Rajesh Kumar',
    ownerPhone: '+91 98401 22334',
    ownerEmail: 'rajesh.park@example.com',
    address: '42 Pondy Bazaar Main Rd, T. Nagar',
    city: 'Chennai',
    lat: 13.0418,
    lng: 80.2341,
    distance: '0.4 km',
    type: 'Covered Garage',
    vehicleTypes: ['Car', 'Bike', 'Van'],
    pricePerHour: 40,
    rating: 4.8,
    reviewsCount: 124,
    availableDate: '2026-12-30',
    startTime: '06:00',
    endTime: '23:00',
    status: 'Available',
    facilities: ['CCTV', 'Security Guard', 'EV Charging', 'Covered Roof', '24/7 Access'],
    description: 'Spacious covered basement parking right behind Pondy Bazaar shopping street. Well-lit with 24/7 CCTV surveillance and a dedicated security guard.',
    images: [
      'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'ps-2',
    name: 'Adyar Tech Park Open Bay',
    ownerName: 'Priya Menon',
    ownerPhone: '+91 98405 66778',
    ownerEmail: 'priya.m@example.com',
    address: '15 Sardar Patel Rd, Adyar',
    city: 'Chennai',
    lat: 13.0067,
    lng: 80.2565,
    distance: '1.2 km',
    type: 'Open Lot',
    vehicleTypes: ['Car', 'Bike', 'Van', 'Truck'],
    pricePerHour: 30,
    rating: 4.6,
    reviewsCount: 89,
    availableDate: '2026-12-30',
    startTime: '07:00',
    endTime: '22:00',
    status: 'Available',
    facilities: ['Security Guard', 'Wide Entry', 'Lighting', 'CCTV'],
    description: 'Easy-access open parking lot suitable for SUVs, vans, and light commercial trucks. Located 2 minutes from Adyar signal.',
    images: [
      'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'ps-3',
    name: 'Velachery Metro Driveway',
    ownerName: 'Suresh Babu',
    ownerPhone: '+91 94440 11223',
    ownerEmail: 'suresh.b@example.com',
    address: '8 Bypass Road, Near Phoenix Mall, Velachery',
    city: 'Chennai',
    lat: 12.9815,
    lng: 80.2180,
    distance: '2.1 km',
    type: 'Private Driveway',
    vehicleTypes: ['Car', 'Bike'],
    pricePerHour: 25,
    rating: 4.9,
    reviewsCount: 56,
    availableDate: '2026-12-30',
    startTime: '08:00',
    endTime: '21:30',
    status: 'Available',
    facilities: ['Gated Entry', 'Covered Roof', 'CCTV'],
    description: 'Safe residential gated driveway ideal for mall visitors and daily commuters. Shaded spot with automated gate access.',
    images: [
      'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'ps-4',
    name: 'Guindy Industrial Hub Parking',
    ownerName: 'Karthik Rajan',
    ownerPhone: '+91 97890 44556',
    ownerEmail: 'karthik.r@example.com',
    address: '101 Mount Road, Guindy Estate',
    city: 'Chennai',
    lat: 13.0068,
    lng: 80.2206,
    distance: '1.8 km',
    type: 'Commercial Lot',
    vehicleTypes: ['Car', 'Van', 'Truck'],
    pricePerHour: 50,
    rating: 4.5,
    reviewsCount: 42,
    availableDate: '2026-12-30',
    startTime: '00:00',
    endTime: '23:59',
    status: 'Available',
    facilities: ['24/7 Access', 'Security Guard', 'CCTV', 'EV Charging', 'Restroom'],
    description: 'Premium commercial parking with high clearance for vans and trucks. Fast EV chargers installed on site.',
    images: [
      'https://images.unsplash.com/photo-1621929747188-0b4dc28498d2?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'ps-5',
    name: 'Anna Nagar Tower Residence Spot',
    ownerName: 'Anitha Krishnan',
    ownerPhone: '+91 98410 99887',
    ownerEmail: 'anitha.k@example.com',
    address: '2nd Avenue, Near Tower Park, Anna Nagar',
    city: 'Chennai',
    lat: 13.0850,
    lng: 80.2101,
    distance: '3.4 km',
    type: 'Covered Garage',
    vehicleTypes: ['Car', 'Bike'],
    pricePerHour: 35,
    rating: 4.7,
    reviewsCount: 73,
    availableDate: '2026-12-30',
    startTime: '06:00',
    endTime: '22:00',
    status: 'Available',
    facilities: ['Covered Roof', 'CCTV', 'Lighting', 'Gated Entry'],
    description: 'Clean, quiet covered slot near Anna Nagar Tower Park and metro station. Great for families and office-goers.',
    images: [
      'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

const INITIAL_BOOKINGS = [
  {
    id: 'BK-2026-1042',
    spaceId: 'ps-1',
    spaceName: 'T. Nagar Smart Covered Plaza',
    address: '42 Pondy Bazaar Main Rd, T. Nagar',
    date: '2026-12-31',
    startTime: '10:00',
    endTime: '13:00',
    duration: 3,
    vehicleType: 'Car',
    vehicleNumber: 'TN 09 CK 4521',
    totalAmount: 120,
    status: 'Upcoming',
    customerName: 'Dhanavarshini N',
    createdAt: '2026-12-30'
  },
  {
    id: 'BK-2026-0981',
    spaceId: 'ps-3',
    spaceName: 'Velachery Metro Driveway',
    address: '8 Bypass Road, Near Phoenix Mall, Velachery',
    date: '2026-12-20',
    startTime: '14:00',
    endTime: '16:00',
    duration: 2,
    vehicleType: 'Bike',
    vehicleNumber: 'TN 07 BZ 1189',
    totalAmount: 50,
    status: 'Completed',
    customerName: 'Dhanavarshini N',
    createdAt: '2026-12-19'
  }
];

const INITIAL_REVIEWS = [
  { id: 'r1', name: 'Arun Prasad', role: 'Car Owner', rating: 5, text: 'Found covered parking in T. Nagar in under 2 minutes! Safe, clean, and much cheaper than mall rates.' },
  { id: 'r2', name: 'Meera Sundaram', role: 'Space Owner', rating: 5, text: 'My empty apartment driveway now earns extra monthly income automatically. Booking approvals are super easy.' },
  { id: 'r3', name: 'Vikram S', role: 'Daily Commuter', rating: 4, text: 'The live map pins make comparing hourly prices effortless. Would love even more EV-ready spots!' }
];

// Dynamically load Leaflet JS if not already present
function useLeaflet() {
  const [loaded, setLoaded] = useState(typeof window !== 'undefined' && !!window.L);

  useEffect(() => {
    if (window.L) {
      setLoaded(true);
      return;
    }
    const existing = document.querySelector('script[src*="leaflet.js"]');
    if (existing) {
      existing.addEventListener('load', () => setLoaded(true));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
  }, []);

  return loaded;
}

// Interactive Leaflet Map Component
function LeafletMap({ spaces, selectedId, onSelectSpace, pickerMode = false, pickerCoords, onPickCoords }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const leafletReady = useLeaflet();

  useEffect(() => {
    if (!leafletReady || !mapRef.current) return;
    const L = window.L;

    if (!mapInstanceRef.current) {
      const center = pickerMode && pickerCoords
        ? [pickerCoords.lat, pickerCoords.lng]
        : [13.0418, 80.2341];

      const map = L.map(mapRef.current).setView(center, 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      if (pickerMode) {
        map.on('click', (e) => {
          onPickCoords && onPickCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
        });
      }
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear old markers
    Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
    markersRef.current = {};

    if (pickerMode && pickerCoords) {
      const marker = L.marker([pickerCoords.lat, pickerCoords.lng]).addTo(map)
        .bindPopup('<b>Selected Parking Location</b>').openPopup();
      markersRef.current['picker'] = marker;
      map.panTo([pickerCoords.lat, pickerCoords.lng]);
      return;
    }

    spaces.forEach((space) => {
      const isSelected = space.id === selectedId;
      const icon = L.divIcon({
        className: 'custom-price-marker',
        html: `<div style="
          background: ${isSelected ? '#0f172a' : '#0866D5'};
          color: #fff;
          font-weight: 700;
          font-size: 12px;
          padding: 4px 8px;
          border-radius: 999px;
          border: 2px solid #fff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.25);
          white-space: nowrap;
          transform: scale(${isSelected ? 1.15 : 1});
          transition: all 0.2s;
        ">₹${space.pricePerHour}/hr</div>`,
        iconSize: [68, 28],
        iconAnchor: [34, 14]
      });

      const marker = L.marker([space.lat, space.lng], { icon }).addTo(map);
      marker.bindPopup(`
        <div style="min-width:160px;font-family:sans-serif;">
          <b style="font-size:13px;color:#0f172a;">${space.name}</b><br/>
          <span style="font-size:11px;color:#475569;">${space.address}</span><br/>
          <span style="font-size:12px;font-weight:700;color:#0866D5;">₹${space.pricePerHour}/hr</span>
        </div>
      `);
      marker.on('click', () => onSelectSpace && onSelectSpace(space.id));
      markersRef.current[space.id] = marker;
    });

    if (selectedId && markersRef.current[selectedId]) {
      const target = spaces.find((s) => s.id === selectedId);
      if (target) {
        map.panTo([target.lat, target.lng], { animate: true });
        markersRef.current[selectedId].openPopup();
      }
    }
  }, [leafletReady, spaces, selectedId, pickerMode, pickerCoords]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
      <div ref={mapRef} className="w-full h-full min-h-[320px] z-0" />
      {!leafletReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 text-slate-500 text-sm">
          Loading interactive map...
        </div>
      )}
    </div>
  );
}

export default function ParkShare() {
  // Persistent state via localStorage
  const [spaces, setSpaces] = useState(() => {
    try {
      const saved = localStorage.getItem('parkshare_spaces');
      return saved ? JSON.parse(saved) : INITIAL_SPACES;
    } catch { return INITIAL_SPACES; }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('parkshare_bookings');
      return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    } catch { return INITIAL_BOOKINGS; }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('parkshare_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [page, setPage] = useState('landing'); // landing | find | details | booking | confirmation | my-bookings | owner | register-space
  const [selectedSpaceId, setSelectedSpaceId] = useState(INITIAL_SPACES[0].id);
  const [lastBooking, setLastBooking] = useState(null);
  const [toast, setToast] = useState(null);

  // Auth modal state
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // login | register
  const [authRole, setAuthRole] = useState('customer'); // customer | owner
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });

  // Search filters
  const [filters, setFilters] = useState({
    location: '',
    date: '2026-12-30',
    startTime: '09:00',
    endTime: '12:00',
    vehicleType: 'All',
    maxPrice: 100
  });

  // Booking form state
  const [bookingForm, setBookingForm] = useState({
    date: '2026-12-31',
    startTime: '10:00',
    endTime: '12:00',
    vehicleType: 'Car',
    vehicleNumber: ''
  });

  // Register space form state
  const [newSpace, setNewSpace] = useState({
    name: '',
    ownerName: '',
    ownerPhone: '',
    address: '',
    city: 'Chennai',
    lat: 13.05,
    lng: 80.24,
    type: 'Covered Garage',
    vehicleTypes: ['Car'],
    availableDate: '2026-12-30',
    startTime: '06:00',
    endTime: '22:00',
    pricePerHour: 40,
    description: '',
    facilities: ['CCTV', 'Covered Roof'],
    images: []
  });

  useEffect(() => {
    try { localStorage.setItem('parkshare_spaces', JSON.stringify(spaces)); } catch {}
  }, [spaces]);

  useEffect(() => {
    try { localStorage.setItem('parkshare_bookings', JSON.stringify(bookings)); } catch {}
  }, [bookings]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem('parkshare_user', JSON.stringify(user));
      else localStorage.removeItem('parkshare_user');
    } catch {}
  }, [user]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const selectedSpace = spaces.find((s) => s.id === selectedSpaceId) || spaces[0];

  const filteredSpaces = spaces.filter((s) => {
    const matchLoc = !filters.location.trim() ||
      s.name.toLowerCase().includes(filters.location.toLowerCase()) ||
      s.address.toLowerCase().includes(filters.location.toLowerCase()) ||
      s.city.toLowerCase().includes(filters.location.toLowerCase());
    const matchVehicle = filters.vehicleType === 'All' || s.vehicleTypes.includes(filters.vehicleType);
    const matchPrice = s.pricePerHour <= filters.maxPrice;
    return matchLoc && matchVehicle && matchPrice;
  });

  // Helper: calculate duration in hours
  const calcDuration = (start, end) => {
    if (!start || !end) return 1;
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    const diff = (eh * 60 + em) - (sh * 60 + sm);
    return Math.max(1, Math.round((diff / 60) * 10) / 10);
  };

  const bookingDuration = calcDuration(bookingForm.startTime, bookingForm.endTime);
  const bookingTotal = Math.round(bookingDuration * (selectedSpace?.pricePerHour || 0));

  // Handlers
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const displayName = authForm.name.trim() || authForm.email.split('@')[0] || 'User';
    setUser({
      name: displayName,
      email: authForm.email || 'user@parkshare.in',
      role: authRole
    });
    setShowAuthModal(false);
    showToast(`Welcome, ${displayName}! Logged in as ${authRole}.`);
    if (authRole === 'owner') setPage('owner');
    else setPage('find');
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!bookingForm.vehicleNumber.trim()) {
      showToast('Please enter your vehicle registration number.', 'error');
      return;
    }
    const newBooking = {
      id: `BK-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      spaceId: selectedSpace.id,
      spaceName: selectedSpace.name,
      address: selectedSpace.address,
      date: bookingForm.date,
      startTime: bookingForm.startTime,
      endTime: bookingForm.endTime,
      duration: bookingDuration,
      vehicleType: bookingForm.vehicleType,
      vehicleNumber: bookingForm.vehicleNumber.toUpperCase(),
      totalAmount: bookingTotal,
      status: 'Upcoming',
      customerName: user?.name || 'Guest Driver',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setBookings([newBooking, ...bookings]);
    setLastBooking(newBooking);
    setPage('confirmation');
    showToast('Booking confirmed! (Demo mode — no real payment charged)');
  };

  const handleCancelBooking = (id) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b)));
    showToast('Booking cancelled.');
  };

  const handleUpdateBookingStatus = (id, status) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)));
    showToast(`Booking marked as ${status}.`);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setNewSpace((prev) => ({
          ...prev,
          images: [...prev.images, reader.result]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRegisterSpace = (e) => {
    e.preventDefault();
    if (!newSpace.name.trim() || !newSpace.address.trim()) {
      showToast('Please fill in Parking Space Name and Full Address.', 'error');
      return;
    }
    const created = {
      id: `ps-${Date.now()}`,
      name: newSpace.name,
      ownerName: newSpace.ownerName || user?.name || 'Space Owner',
      ownerPhone: newSpace.ownerPhone || '+91 98400 00000',
      ownerEmail: user?.email || 'owner@parkshare.in',
      address: newSpace.address,
      city: newSpace.city,
      lat: newSpace.lat,
      lng: newSpace.lng,
      distance: '0.8 km',
      type: newSpace.type,
      vehicleTypes: newSpace.vehicleTypes.length ? newSpace.vehicleTypes : ['Car'],
      pricePerHour: Number(newSpace.pricePerHour) || 40,
      rating: 5.0,
      reviewsCount: 1,
      availableDate: newSpace.availableDate,
      startTime: newSpace.startTime,
      endTime: newSpace.endTime,
      status: 'Available',
      facilities: newSpace.facilities,
      description: newSpace.description || 'Newly listed safe parking space on ParkShare.',
      images: newSpace.images.length
        ? newSpace.images
        : ['https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80']
    };
    setSpaces([created, ...spaces]);
    showToast('Parking space listed successfully!');
    setNewSpace({
      name: '', ownerName: '', ownerPhone: '', address: '', city: 'Chennai',
      lat: 13.05, lng: 80.24, type: 'Covered Garage', vehicleTypes: ['Car'],
      availableDate: '2026-12-30', startTime: '06:00', endTime: '22:00',
      pricePerHour: 40, description: '', facilities: ['CCTV', 'Covered Roof'], images: []
    });
    setPage('owner');
  };

  const toggleArrayItem = (arr, item) =>
    arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];

  const handleToggleSpaceStatus = (id) => {
    setSpaces(spaces.map((s) =>
      s.id === id ? { ...s, status: s.status === 'Available' ? 'Paused' : 'Available' } : s
    ));
  };

  const handleDeleteSpace = (id) => {
    setSpaces(spaces.filter((s) => s.id !== id));
    showToast('Listing deleted.');
  };

  // Shared Logo component
  const Logo = ({ onClick }) => (
    <button onClick={onClick} className="flex items-center gap-2 font-extrabold text-xl tracking-tight text-slate-900">
      <div className="w-9 h-9 rounded-xl bg-[#0866D5] text-white flex items-center justify-center shadow-sm">
        <Car className="w-5 h-5" />
      </div>
      <span>Park<span className="text-[#0866D5]">Share</span></span>
    </button>
  );

  // Earnings & Stats for Owner Dashboard
  const totalEarnings = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-900 font-sans">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium flex items-center gap-2 ${
          toast.type === 'error' ? 'bg-red-600' : 'bg-slate-900'
        }`}>
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          {toast.msg}
        </div>
      )}

      {/* ==================== PAGE 1: LANDING PAGE ==================== */}
      {page === 'landing' && (
        <div>
          {/* Sticky Navbar */}
          <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
              <Logo onClick={() => setPage('landing')} />
              <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
                <a href="#home" className="hover:text-[#0866D5]">Home</a>
                <a href="#how" className="hover:text-[#0866D5]">How It Works</a>
                <a href="#spaces" className="hover:text-[#0866D5]">Spaces</a>
                <a href="#reviews" className="hover:text-[#0866D5]">Reviews</a>
                <a href="#contact" className="hover:text-[#0866D5]">Contact</a>
              </nav>
              <div className="flex items-center gap-2.5">
                {user ? (
                  <button
                    onClick={() => setPage(user.role === 'owner' ? 'owner' : 'find')}
                    className="px-4 py-2 rounded-xl bg-[#0866D5] text-white text-sm font-semibold hover:bg-blue-700"
                  >
                    Dashboard ({user.name})
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
                      className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => { setAuthMode('register'); setShowAuthModal(true); }}
                      className="px-4 py-2 rounded-xl bg-[#0866D5] text-white text-sm font-semibold hover:bg-blue-700 shadow-sm"
                    >
                      Register
                    </button>
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section id="home" className="relative bg-slate-900 text-white overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1600&q=80"
              alt="Parking garage"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-28 text-center">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold mb-5">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> Smart Peer-to-Peer Parking Platform
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
                Find or Share Parking Spaces
              </h1>
              <p className="mt-4 text-lg text-slate-200 max-w-2xl mx-auto">
                Smart parking solution for everyone – Book a safe space in seconds or list your empty driveway to earn!
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => setPage('find')}
                  className="px-7 py-3.5 rounded-xl bg-[#0866D5] hover:bg-blue-600 text-white font-semibold shadow-lg flex items-center gap-2"
                >
                  <Search className="w-4 h-4" /> Find Parking
                </button>
                <button
                  onClick={() => setPage('register-space')}
                  className="px-7 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-semibold shadow-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> List Your Space
                </button>
              </div>
            </div>
          </section>

          {/* Overlapping Quick Search Bar */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <div className="lg:col-span-2">
                <label className="text-xs font-semibold text-slate-500">Location</label>
                <div className="flex items-center gap-2 mt-1 border border-slate-200 rounded-xl px-3 py-2">
                  <MapPin className="w-4 h-4 text-[#0866D5]" />
                  <input
                    type="text"
                    placeholder="Area, landmark or city..."
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    className="w-full text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500">Date</label>
                <input
                  type="date"
                  value={filters.date}
                  onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                  className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500">Vehicle</label>
                <select
                  value={filters.vehicleType}
                  onChange={(e) => setFilters({ ...filters, vehicleType: e.target.value })}
                  className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none bg-white"
                >
                  <option value="All">All Vehicles</option>
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="Van">Van</option>
                  <option value="Truck">Truck</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500">Max ₹/hr: {filters.maxPrice}</label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                  className="w-full mt-3 accent-[#0866D5]"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => setPage('find')}
                  className="w-full py-2.5 rounded-xl bg-[#0866D5] hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" /> Search
                </button>
              </div>
            </div>
          </div>

          {/* Available Parking Spaces */}
          <section id="spaces" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Available Parking Spaces</h2>
                <p className="text-slate-500 mt-1">Verified spots near popular shopping, metro, and tech hubs.</p>
              </div>
              <button onClick={() => setPage('find')} className="text-sm font-semibold text-[#0866D5] hover:underline flex items-center gap-1">
                View all <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {spaces.slice(0, 3).map((s) => (
                <div key={s.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition">
                  <div className="relative h-48">
                    <img src={s.images[0]} alt={s.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-xs font-semibold">
                      {s.status}
                    </span>
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-slate-900/85 text-white text-sm font-bold">
                      ₹{s.pricePerHour}/hr
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-lg text-slate-900">{s.name}</h3>
                      <span className="flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {s.rating}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" /> {s.address}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => { setSelectedSpaceId(s.id); setPage('details'); }}
                        className="flex-1 py-2 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => { setSelectedSpaceId(s.id); setPage('booking'); }}
                        className="flex-1 py-2 rounded-xl bg-[#0866D5] text-white text-sm font-semibold hover:bg-blue-700"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* How It Works */}
          <section id="how" className="bg-white py-16 border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold">How ParkShare Works</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
                {[
                  { step: '1', icon: Search, title: 'Search & Compare', desc: 'Explore verified parking spaces near your destination with live map pins and transparent hourly prices.' },
                  { step: '2', icon: Calendar, title: 'Book Instantly', desc: 'Pick your date, time slot, and vehicle type. See automatic duration and rental cost calculations.' },
                  { step: '3', icon: Shield, title: 'Park Stress-Free', desc: 'Show your Booking ID at the location and park securely with verified hosts and clear access instructions.' }
                ].map((item) => (
                  <div key={item.step} className="p-6 rounded-2xl bg-[#F5F7FB] border border-slate-100">
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-[#0866D5] text-white flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg">{item.step}. {item.title}</h3>
                    <p className="text-sm text-slate-600 mt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Owner Promo Banner */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <div className="bg-gradient-to-r from-[#0866D5] to-blue-700 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">Have an Empty Parking Space?</h2>
                <p className="mt-2 text-blue-100 max-w-xl">
                  Turn your unused driveway, garage, or commercial lot into steady monthly income. List for free and manage bookings on your schedule.
                </p>
              </div>
              <button
                onClick={() => setPage('register-space')}
                className="px-7 py-3.5 rounded-xl bg-white text-[#0866D5] font-bold hover:bg-blue-50 shrink-0"
              >
                List Your Space Free
              </button>
            </div>
          </section>

          {/* Reviews */}
          <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">What Our Users Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {INITIAL_REVIEWS.map((r) => (
                <div key={r.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 italic">"{r.text}"</p>
                  <div className="mt-4 font-bold text-sm text-slate-900">{r.name}</div>
                  <div className="text-xs text-slate-500">{r.role}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer id="contact" className="bg-slate-900 text-slate-300 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
              <div className="font-bold text-white text-lg">ParkShare</div>
              <div>Smart Parking Space Sharing Platform &copy; 2026. Demo prototype using LocalStorage.</div>
              <div className="flex gap-4">
                <button onClick={() => setPage('find')} className="hover:text-white">Find Parking</button>
                <button onClick={() => setPage('owner')} className="hover:text-white">Owner Dashboard</button>
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* ==================== DASHBOARD LAYOUT (Pages 2, 3, 4, 5, 6, 7) ==================== */}
      {page !== 'landing' && (
        <div className="flex min-h-screen">
          {/* Left Sidebar */}
          <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 p-4 sticky top-0 h-screen">
            <div className="px-2 mb-8">
              <Logo onClick={() => setPage('landing')} />
            </div>
            <nav className="flex-1 space-y-1">
              {[
                { id: 'find', label: 'Find Parking', icon: Search },
                { id: 'my-bookings', label: 'My Bookings', icon: Calendar },
                { id: 'owner', label: 'Owner Dashboard', icon: Building2 },
                { id: 'register-space', label: 'List Your Space', icon: Plus },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    page === item.id
                      ? 'bg-[#0866D5] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="border-t border-slate-200 pt-4">
              {user ? (
                <div className="flex items-center justify-between px-2">
                  <div className="text-xs">
                    <div className="font-bold text-slate-900">{user.name}</div>
                    <div className="text-slate-500 capitalize">{user.role}</div>
                  </div>
                  <button
                    onClick={() => { setUser(null); showToast('Logged out.'); setPage('landing'); }}
                    className="p-2 text-slate-500 hover:text-red-600"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800"
                >
                  Login / Register
                </button>
              )}
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Bar */}
            <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
              <div className="flex items-center gap-3 lg:hidden">
                <Logo onClick={() => setPage('landing')} />
              </div>
              <div className="hidden lg:block text-sm font-semibold text-slate-600">
                {page === 'find' && 'Customer Dashboard — Find Parking'}
                {page === 'details' && 'Parking Space Details'}
                {page === 'booking' && 'Complete Your Booking'}
                {page === 'confirmation' && 'Booking Confirmation'}
                {page === 'my-bookings' && 'My Bookings'}
                {page === 'owner' && 'Owner Dashboard'}
                {page === 'register-space' && 'List a New Parking Space'}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setPage('find')} className="lg:hidden px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100">Find</button>
                <button onClick={() => setPage('my-bookings')} className="lg:hidden px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100">Bookings</button>
                <button onClick={() => setPage('owner')} className="lg:hidden px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100">Owner</button>
                <button className="p-2 rounded-xl hover:bg-slate-100 text-slate-600">
                  <Bell className="w-5 h-5" />
                </button>
              </div>
            </header>

            <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
              {/* ===== PAGE 2: FIND PARKING ===== */}
              {page === 'find' && (
                <div className="space-y-5">
                  {/* Filters */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    <div className="lg:col-span-2 flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2">
                      <Search className="w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search T. Nagar, Adyar, Velachery..."
                        value={filters.location}
                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        className="w-full text-sm outline-none"
                      />
                    </div>
                    <select
                      value={filters.vehicleType}
                      onChange={(e) => setFilters({ ...filters, vehicleType: e.target.value })}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-sm bg-white outline-none"
                    >
                      <option value="All">All Vehicle Types</option>
                      <option value="Car">Car</option>
                      <option value="Bike">Bike</option>
                      <option value="Van">Van</option>
                      <option value="Truck">Truck</option>
                    </select>
                    <div className="flex flex-col justify-center px-2">
                      <span className="text-xs font-semibold text-slate-500">Max Price: ₹{filters.maxPrice}/hr</span>
                      <input
                        type="range"
                        min="20"
                        max="100"
                        value={filters.maxPrice}
                        onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                        className="accent-[#0866D5]"
                      />
                    </div>
                    <button
                      onClick={() => setFilters({ location: '', date: '2026-12-30', startTime: '09:00', endTime: '12:00', vehicleType: 'All', maxPrice: 100 })}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-slate-50"
                    >
                      Reset Filters
                    </button>
                  </div>

                  {/* Split View: Cards + Interactive Map */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="text-sm font-semibold text-slate-500">
                        {filteredSpaces.length} parking spaces found
                      </div>
                      {filteredSpaces.map((s) => (
                        <div
                          key={s.id}
                          onClick={() => setSelectedSpaceId(s.id)}
                          className={`bg-white rounded-2xl border p-4 flex flex-col sm:flex-row gap-4 cursor-pointer transition ${
                            selectedSpaceId === s.id
                              ? 'border-[#0866D5] ring-2 ring-blue-100 shadow-md'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <img
                            src={s.images[0]}
                            alt={s.name}
                            className="w-full sm:w-44 h-36 object-cover rounded-xl shrink-0"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-bold text-slate-900 text-lg">{s.name}</h3>
                                <span className="text-[#0866D5] font-extrabold text-lg">₹{s.pricePerHour}<span className="text-xs font-medium text-slate-500">/hr</span></span>
                              </div>
                              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" /> {s.address} ({s.distance})
                              </p>
                              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">{s.status}</span>
                                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold flex items-center gap-1">
                                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {s.rating}
                                </span>
                                {s.vehicleTypes.map((v) => (
                                  <span key={v} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">{v}</span>
                                ))}
                              </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                              <button
                                onClick={(e) => { e.stopPropagation(); setSelectedSpaceId(s.id); setPage('details'); }}
                                className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50"
                              >
                                View Details
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); setSelectedSpaceId(s.id); setPage('booking'); }}
                                className="flex-1 py-2 rounded-xl bg-[#0866D5] text-white text-xs font-semibold hover:bg-blue-700"
                              >
                                Book Now
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Right Map */}
                    <div className="lg:col-span-5">
                      <div className="sticky top-20 h-[520px]">
                        <LeafletMap
                          spaces={filteredSpaces}
                          selectedId={selectedSpaceId}
                          onSelectSpace={(id) => setSelectedSpaceId(id)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ===== PAGE 4: PARKING DETAILS ===== */}
              {page === 'details' && selectedSpace && (
                <div className="space-y-6">
                  <button onClick={() => setPage('find')} className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900">
                    <ArrowLeft className="w-4 h-4" /> Back to Search
                  </button>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-5">
                      <div className="bg-white rounded-2xl overflow-hidden border border-slate-200">
                        <img src={selectedSpace.images[0]} alt={selectedSpace.name} className="w-full h-72 object-cover" />
                        <div className="p-6">
                          <div className="flex flex-wrap justify-between items-start gap-3">
                            <div>
                              <h1 className="text-2xl font-extrabold">{selectedSpace.name}</h1>
                              <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                                <MapPin className="w-4 h-4 text-[#0866D5]" /> {selectedSpace.address}, {selectedSpace.city}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-extrabold text-[#0866D5]">₹{selectedSpace.pricePerHour}/hr</div>
                              <div className="text-xs text-slate-500">{selectedSpace.type}</div>
                            </div>
                          </div>
                          <p className="mt-4 text-sm text-slate-600 leading-relaxed">{selectedSpace.description}</p>
                          <div className="mt-5">
                            <h3 className="font-bold text-sm mb-2">Facilities</h3>
                            <div className="flex flex-wrap gap-2">
                              {selectedSpace.facilities.map((f) => (
                                <span key={f} className="px-3 py-1 rounded-xl bg-blue-50 text-[#0866D5] text-xs font-semibold flex items-center gap-1">
                                  <Check className="w-3.5 h-3.5" /> {f}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white rounded-2xl border border-slate-200 p-4 h-72">
                        <LeafletMap spaces={[selectedSpace]} selectedId={selectedSpace.id} />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                        <h3 className="font-bold text-lg">Owner & Availability</h3>
                        <div className="text-sm space-y-2 text-slate-600">
                          <div className="flex items-center gap-2"><User className="w-4 h-4 text-[#0866D5]" /> {selectedSpace.ownerName}</div>
                          <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#0866D5]" /> {selectedSpace.ownerPhone}</div>
                          <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#0866D5]" /> {selectedSpace.startTime} – {selectedSpace.endTime}</div>
                          <div className="flex items-center gap-2"><Car className="w-4 h-4 text-[#0866D5]" /> Allows: {selectedSpace.vehicleTypes.join(', ')}</div>
                        </div>
                        <button
                          onClick={() => setPage('booking')}
                          className="w-full py-3 rounded-xl bg-[#0866D5] hover:bg-blue-700 text-white font-bold shadow-sm"
                        >
                          Proceed to Book
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ===== PAGE 5: BOOKING INTERFACE ===== */}
              {page === 'booking' && selectedSpace && (
                <div className="max-w-3xl mx-auto space-y-5">
                  <button onClick={() => setPage('find')} className="flex items-center gap-1 text-sm font-semibold text-slate-600">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <form onSubmit={handleConfirmBooking} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                    <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                      <img src={selectedSpace.images[0]} alt="" className="w-20 h-16 rounded-xl object-cover" />
                      <div>
                        <h2 className="font-bold text-lg">{selectedSpace.name}</h2>
                        <p className="text-xs text-slate-500">{selectedSpace.address}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-600">Booking Date</label>
                        <input
                          type="date"
                          required
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-600">Start Time</label>
                        <input
                          type="time"
                          required
                          value={bookingForm.startTime}
                          onChange={(e) => setBookingForm({ ...bookingForm, startTime: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-600">End Time</label>
                        <input
                          type="time"
                          required
                          value={bookingForm.endTime}
                          onChange={(e) => setBookingForm({ ...bookingForm, endTime: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-600">Vehicle Type</label>
                        <select
                          value={bookingForm.vehicleType}
                          onChange={(e) => setBookingForm({ ...bookingForm, vehicleType: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm bg-white"
                        >
                          {selectedSpace.vehicleTypes.map((v) => (
                            <option key={v} value={v}>{v}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-600">Vehicle Registration Number</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. TN 09 AB 1234"
                          value={bookingForm.vehicleNumber}
                          onChange={(e) => setBookingForm({ ...bookingForm, vehicleNumber: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm uppercase"
                        />
                      </div>
                    </div>

                    <div className="bg-[#F5F7FB] rounded-xl p-4 flex items-center justify-between">
                      <div className="text-sm text-slate-600">
                        Duration: <strong className="text-slate-900">{bookingDuration} hr(s)</strong> &times; ₹{selectedSpace.pricePerHour}/hr
                      </div>
                      <div className="text-2xl font-extrabold text-[#0866D5]">₹{bookingTotal}</div>
                    </div>

                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Info className="w-4 h-4 text-[#0866D5]" />
                      Prototype mode: No real payment is processed or charged.
                    </div>

                    <button type="submit" className="w-full py-3 rounded-xl bg-[#0866D5] hover:bg-blue-700 text-white font-bold">
                      Confirm Reservation
                    </button>
                  </form>
                </div>
              )}

              {/* ===== BOOKING CONFIRMATION ===== */}
              {page === 'confirmation' && lastBooking && (
                <div className="max-w-lg mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="text-2xl font-extrabold">Reservation Confirmed!</h2>
                  <p className="text-sm text-slate-500">Booking ID: <strong className="text-slate-900">{lastBooking.id}</strong></p>
                  <div className="text-left bg-[#F5F7FB] p-4 rounded-xl text-sm space-y-1.5">
                    <div><strong>Space:</strong> {lastBooking.spaceName}</div>
                    <div><strong>Date:</strong> {lastBooking.date} ({lastBooking.startTime} – {lastBooking.endTime})</div>
                    <div><strong>Vehicle:</strong> {lastBooking.vehicleType} ({lastBooking.vehicleNumber})</div>
                    <div><strong>Total Amount:</strong> ₹{lastBooking.totalAmount} (Pay at venue / Demo)</div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button onClick={() => setPage('my-bookings')} className="flex-1 py-2.5 rounded-xl bg-[#0866D5] text-white font-semibold text-sm">
                      View My Bookings
                    </button>
                    <button onClick={() => setPage('find')} className="flex-1 py-2.5 rounded-xl border border-slate-200 font-semibold text-sm">
                      Find Another
                    </button>
                  </div>
                </div>
              )}

              {/* ===== PAGE 6: MY BOOKINGS ===== */}
              {page === 'my-bookings' && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold">My Bookings ({bookings.length})</h2>
                  {bookings.length === 0 ? (
                    <div className="bg-white rounded-2xl p-10 text-center text-slate-500 border border-slate-200">
                      No bookings yet. Find a parking spot to get started!
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {bookings.map((b) => (
                        <div key={b.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900">{b.spaceName}</span>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                b.status === 'Upcoming' ? 'bg-blue-50 text-[#0866D5]' :
                                b.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                                'bg-red-50 text-red-600'
                              }`}>{b.status}</span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1">ID: {b.id} &bull; {b.date} | {b.startTime} – {b.endTime} ({b.duration} hrs)</p>
                            <p className="text-xs text-slate-600 mt-1">Vehicle: {b.vehicleType} — {b.vehicleNumber}</p>
                          </div>
                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                            <div className="text-lg font-extrabold text-slate-900">₹{b.totalAmount}</div>
                            {b.status === 'Upcoming' && (
                              <button
                                onClick={() => handleCancelBooking(b.id)}
                                className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ===== PAGE 3: REGISTER PARKING SPACE ===== */}
              {page === 'register-space' && (
                <form onSubmit={handleRegisterSpace} className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                  <h2 className="text-xl font-bold">Register Your Parking Space</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-600">Parking Space Name *</label>
                      <input type="text" required value={newSpace.name} onChange={(e) => setNewSpace({ ...newSpace, name: e.target.value })}
                        placeholder="e.g. Adyar Shaded Driveway" className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600">Price per Hour (₹) *</label>
                      <input type="number" required min="10" value={newSpace.pricePerHour} onChange={(e) => setNewSpace({ ...newSpace, pricePerHour: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600">Owner Name</label>
                      <input type="text" value={newSpace.ownerName} onChange={(e) => setNewSpace({ ...newSpace, ownerName: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600">Contact Number</label>
                      <input type="text" value={newSpace.ownerPhone} onChange={(e) => setNewSpace({ ...newSpace, ownerPhone: e.target.value })}
                        placeholder="+91 98400 XXXXX" className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs font-semibold text-slate-600">Full Address *</label>
                      <input type="text" required value={newSpace.address} onChange={(e) => setNewSpace({ ...newSpace, address: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-2">Vehicle Types Allowed</label>
                    <div className="flex flex-wrap gap-2">
                      {['Car', 'Bike', 'Van', 'Truck'].map((v) => (
                        <button
                          type="button"
                          key={v}
                          onClick={() => setNewSpace({ ...newSpace, vehicleTypes: toggleArrayItem(newSpace.vehicleTypes, v) })}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                            newSpace.vehicleTypes.includes(v) ? 'bg-[#0866D5] text-white border-[#0866D5]' : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-2">Upload Parking Photos</label>
                    <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 rounded-xl p-5 cursor-pointer hover:bg-slate-50 text-sm text-slate-600">
                      <Upload className="w-4 h-4" /> Click to upload photos (PNG/JPG)
                      <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    {newSpace.images.length > 0 && (
                      <div className="flex gap-3 mt-3 flex-wrap">
                        {newSpace.images.map((src, i) => (
                          <img key={i} src={src} alt="preview" className="w-24 h-20 object-cover rounded-xl border border-slate-200" />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="h-64">
                    <label className="text-xs font-semibold text-slate-600 block mb-2">Click on Map to Pin Exact Location</label>
                    <LeafletMap
                      spaces={[]}
                      pickerMode
                      pickerCoords={{ lat: newSpace.lat, lng: newSpace.lng }}
                      onPickCoords={(coords) => setNewSpace({ ...newSpace, lat: coords.lat, lng: coords.lng })}
                    />
                  </div>

                  <button type="submit" className="w-full py-3 rounded-xl bg-[#0866D5] hover:bg-blue-700 text-white font-bold">
                    Submit Parking Space
                  </button>
                </form>
              )}

              {/* ===== PAGE 7: OWNER DASHBOARD ===== */}
              {page === 'owner' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Total Spaces', value: spaces.length, icon: Building2 },
                      { label: 'Active Listings', value: spaces.filter((s) => s.status === 'Available').length, icon: CheckCircle2 },
                      { label: 'Total Bookings', value: bookings.length, icon: Calendar },
                      { label: 'Total Earnings', value: `₹${totalEarnings}`, icon: TrendingUp }
                    ].map((kpi) => (
                      <div key={kpi.label} className="bg-white rounded-2xl border border-slate-200 p-5">
                        <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                          {kpi.label} <kpi.icon className="w-4 h-4 text-[#0866D5]" />
                        </d
