import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Home, Landmark, Ticket } from 'lucide-react';
import AdminApp from './AdminApp';
import {
  DashboardHeader,
  DesktopWebFooter,
  PesanTiketIcon,
  TicketHistoryModal,
} from './components/VisitorVisuals';
import { INITIAL_TICKETS, TICKET_OPTIONS } from './data/museumData';
import AboutPage from './pages/AboutPage';
import AuthPage from './pages/AuthPage';
import BookingPage from './pages/BookingPage';
import DownloadedPage from './pages/DownloadedPage';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';
import PaymentMethodPage from './pages/PaymentMethodPage';
import PaymentResultPage from './pages/PaymentResultPage';
import YourTicketPage from './pages/YourTicketPage';
import { publicApi, tokenStorage, visitorApi } from './utils/api';
import { loadMidtransSnap } from './utils/midtrans';
import { isTicketLocked } from './utils/ticketStatus';

const VISITOR_TABS = ['beranda', 'pesan', 'riwayat', 'tentang'];

function getInitialRouteFromHash() {
  if (typeof window === 'undefined') {
    return { adminMode: false, view: 'dashboard', activeTab: 'beranda' };
  }

  const h = window.location.hash;
  const hasVisitorSession = Boolean(tokenStorage.getVisitor());

  if (h === '#admin' || h.startsWith('#admin/')) {
    return { adminMode: true, view: 'login', activeTab: 'beranda' };
  }
  if (h === '#login') return { adminMode: false, view: 'login', activeTab: 'beranda' };
  if (h === '#register') return { adminMode: false, view: 'register', activeTab: 'beranda' };

  const tab = h.replace(/^#/, '');
  if (VISITOR_TABS.includes(tab)) {
    if (tab === 'pesan' && !hasVisitorSession) {
      return { adminMode: false, view: 'login', activeTab: 'beranda' };
    }
    return { adminMode: false, view: 'dashboard', activeTab: tab };
  }

  // Empty URL or old #welcome URL: show the public home page.
  return { adminMode: false, view: 'dashboard', activeTab: 'beranda' };
}

function getHashForNav(nav) {
  if (nav.adminMode) return '#admin';
  if (nav.view === 'login') return '#login';
  if (nav.view === 'register') return '#register';
  if (nav.showDownloadedScreen) return '#tiket-diunduh';
  if (nav.showYourTicketScreen) return '#tiket-saya';
  if (nav.showHistoryModal && nav.selectedTicketDetail) return '#riwayat-detail';
  if (nav.showHistoryModal) return '#riwayat-modal';
  if (nav.activeTab === 'pesan') {
    if (nav.paymentResult) return '#hasil-pembayaran';
    if (nav.showPaymentScreen) return '#metode-pembayaran';
    return '#pesan';
  }
  return `#${nav.activeTab || 'beranda'}`;
}

export default function App() {
  const initialRoute = useMemo(() => getInitialRouteFromHash(), []);

  // Status autentikasi & navigasi halaman
  const [view, setView] = useState(initialRoute.view); // 'welcome' | 'login' | 'register' | 'dashboard'
  const [activeUser, setActiveUser] = useState({
    name: 'Pengunjung Lawang Sewu',
    email: 'pengunjung@lawangsewu.id',
  });

  // Form Login & Register
  const [loginData, setLoginData] = useState({ identifier: '', password: '', remember: false });
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [successToast, setSuccessToast] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Modal Lupa Password
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');

  // Mode admin & tab utama dashboard
  const [adminMode, setAdminMode] = useState(initialRoute.adminMode);
  const [activeTab, setActiveTab] = useState(initialRoute.activeTab);
  const [aboutBuildingKey, setAboutBuildingKey] = useState('gedungA');
  const [showMaintenanceBanner, setShowMaintenanceBanner] = useState(true);
  const [showDescriptionAccordion, setShowDescriptionAccordion] = useState(true);

  // Katalog tiket & pengumuman dari backend
  const [ticketOptions, setTicketOptions] = useState(TICKET_OPTIONS);
  const [announcements, setAnnouncements] = useState([]);

  // Form Pemesanan Tiket
  const [bookingForm, setBookingForm] = useState(() => ({
    date: new Date().toISOString().slice(0, 10),
    paymentMethod: 'Midtrans (QRIS)',
    ticketType: 'reguler',
    qty: 1,
  }));

  // Alur Pembayaran, Hasil Pembayaran, E-Tiket & Unduhan
  const [showPaymentScreen, setShowPaymentScreen] = useState(false);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [isCheckingPaymentStatus, setIsCheckingPaymentStatus] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);
  const [showYourTicketScreen, setShowYourTicketScreen] = useState(false);
  const [yourTicketVariant, setYourTicketVariant] = useState('reguler');
  const [yourTicketLocked, setYourTicketLocked] = useState(false);
  const [activeTicketDisplay, setActiveTicketDisplay] = useState(INITIAL_TICKETS[0]);
  const [showDownloadedScreen, setShowDownloadedScreen] = useState(false);

  // Riwayat Tiket & Detail Tiket
  const [tickets, setTickets] = useState([]);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [historyPage, setHistoryPage] = useState(1);
  const [selectedTicketDetail, setSelectedTicketDetail] = useState(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith('#google-auth?')) return;

    const params = new URLSearchParams(hash.slice(hash.indexOf('?') + 1));
    const token = params.get('token');

    // Hapus token dari address bar segera setelah membacanya.
    window.history.replaceState(
      {},
      document.title,
      `${window.location.pathname}#beranda`
    );

    if (!token) {
      setErrorMessage('Login Google tidak mengembalikan token.');
      commitNavigation(
        { view: 'login', activeTab: 'beranda' },
        { replace: true }
      );
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        // Validasi token sebelum menyimpannya sebagai sesi.
        const res = await visitorApi.me(token);
        if (cancelled) return;

        tokenStorage.setVisitor(token, true);
        setActiveUser(res.user);

        await loadVisitorBookings(token);
        if (cancelled) return;

        commitNavigation(
          {
            adminMode: false,
            view: 'dashboard',
            activeTab: 'beranda',
            showPaymentScreen: false,
            paymentResult: null,
            showYourTicketScreen: false,
            showDownloadedScreen: false,
            showHistoryModal: false,
            selectedTicketDetail: null,
          },
          { replace: true }
        );
      } catch (err) {
        if (cancelled) return;

        tokenStorage.clearVisitor();
        setErrorMessage(err.message || 'Gagal memvalidasi login Google.');
        commitNavigation(
          { view: 'login', activeTab: 'beranda' },
          { replace: true }
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [commitNavigation, loadVisitorBookings]);

  const navSnapshotRef = useRef({
    app: 'lawang-sewu-visitor',
    adminMode: initialRoute.adminMode,
    view: initialRoute.view,
    activeTab: initialRoute.activeTab,
    showPaymentScreen: false,
    paymentResult: null,
    showYourTicketScreen: false,
    showDownloadedScreen: false,
    showHistoryModal: false,
    selectedTicketDetail: null,
    activeTicketDisplay: INITIAL_TICKETS[0],
    yourTicketVariant: 'reguler',
    yourTicketLocked: false,
  });

  const applyNavSnapshot = useCallback((snapshot) => {
    navSnapshotRef.current = snapshot;
    setAdminMode(Boolean(snapshot.adminMode));
    setView(snapshot.view || 'dashboard');
    setActiveTab(snapshot.activeTab || 'beranda');
    setShowPaymentScreen(Boolean(snapshot.showPaymentScreen));
    setPaymentResult(snapshot.paymentResult ?? null);
    setShowYourTicketScreen(Boolean(snapshot.showYourTicketScreen));
    setShowDownloadedScreen(Boolean(snapshot.showDownloadedScreen));
    setShowHistoryModal(Boolean(snapshot.showHistoryModal));
    setSelectedTicketDetail(snapshot.selectedTicketDetail ?? null);
    if (snapshot.activeTicketDisplay) setActiveTicketDisplay(snapshot.activeTicketDisplay);
    if (snapshot.yourTicketVariant) setYourTicketVariant(snapshot.yourTicketVariant);
    if (typeof snapshot.yourTicketLocked === 'boolean') {
      setYourTicketLocked(snapshot.yourTicketLocked);
    }
  }, []);

  const commitNavigation = useCallback(
    (overrides, { replace = false } = {}) => {
      const prev = navSnapshotRef.current;
      const next = {
        ...prev,
        ...overrides,
        app: 'lawang-sewu-visitor',
      };
      const nextHash = getHashForNav(next);
      const prevHash = getHashForNav(prev);
      applyNavSnapshot(next);

      if (typeof window !== 'undefined') {
        if (replace) {
          window.history.replaceState(next, '', nextHash);
        } else if (nextHash !== prevHash) {
          window.history.pushState(next, '', nextHash);
        } else {
          window.history.replaceState(next, '', nextHash);
        }
      }
    },
    [applyNavSnapshot]
  );

  // Sinkronisasi tombol Back / Forward browser
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    if (!window.history.state) {
      const initialHash = window.location.hash.startsWith('#admin/')
        ? window.location.hash
        : getHashForNav(navSnapshotRef.current);
      window.history.replaceState(navSnapshotRef.current, '', initialHash);
    }

    const handlePopState = (ev) => {
      const state = ev.state;
      const isLoggedIn = Boolean(tokenStorage.getVisitor());

      if (state?.app === 'lawang-sewu-admin') {
        setAdminMode(true);
        return;
      }

      if (state?.app === 'lawang-sewu-visitor') {
        if (isLoggedIn && state.view !== 'dashboard' && !state.adminMode) {
          const safeHome = {
            ...navSnapshotRef.current,
            adminMode: false,
            view: 'dashboard',
            activeTab: 'beranda',
            showPaymentScreen: false,
            paymentResult: null,
            showYourTicketScreen: false,
            showDownloadedScreen: false,
            showHistoryModal: false,
            selectedTicketDetail: null,
          };
          applyNavSnapshot(safeHome);
          window.history.replaceState(safeHome, '', '#beranda');
          return;
        } if (!isLoggedIn && state.view === 'welcome') {
          const home = { ...state, view: 'dashboard', activeTab: 'beranda' };
          applyNavSnapshot(home);
          window.history.replaceState(home, '', '#beranda');
          return;
        }

        applyNavSnapshot(state);
        return;
      }

      const h = window.location.hash;
      if (h === '#admin' || h.startsWith('#admin/')) {
        setAdminMode(true);
        return;
      }
      if (isLoggedIn) {
        const tab = h.replace(/^#/, '');
        applyNavSnapshot({
          ...navSnapshotRef.current,
          adminMode: false,
          view: 'dashboard',
          activeTab: VISITOR_TABS.includes(tab) ? tab : 'beranda',
          showPaymentScreen: false,
          paymentResult: null,
          showYourTicketScreen: false,
          showDownloadedScreen: false,
          showHistoryModal: false,
          selectedTicketDetail: null,
        });
      } else {
        const fallbackView = h === '#login' ? 'login' : h === '#register' ? 'register' : 'dashboard';
        applyNavSnapshot({
          ...navSnapshotRef.current,
          adminMode: false,
          view: fallbackView,
        });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [applyNavSnapshot]);

  const selectedTicketOption = useMemo(
    () =>
      ticketOptions.find((item) => item.id === bookingForm.ticketType) ||
      ticketOptions[0] ||
      TICKET_OPTIONS[0],
    [ticketOptions, bookingForm.ticketType]
  );

  const totalPrice = selectedTicketOption.price * bookingForm.qty;

  const minTicketPrice = useMemo(() => {
    if (!ticketOptions.length) return 10000;
    return Math.min(...ticketOptions.map((item) => Number(item.price) || 0));
  }, [ticketOptions]);

  const formattedBookingDate = useMemo(() => {
    if (!bookingForm.date) return '27 November 2026';
    const parsed = new Date(`${bookingForm.date}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return '27 November 2026';
    return parsed.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }, [bookingForm.date]);

  const loadPublicCatalog = useCallback(async () => {
    try {
      const [ticketsRes, announcementsRes] = await Promise.all([
        publicApi.getTicketTypes(),
        publicApi.getAnnouncements(),
      ]);
      if (Array.isArray(ticketsRes?.ticketTypes) && ticketsRes.ticketTypes.length > 0) {
        setTicketOptions(ticketsRes.ticketTypes);
        setBookingForm((prev) => {
          const exists = ticketsRes.ticketTypes.some((t) => t.id === prev.ticketType);
          return exists ? prev : { ...prev, ticketType: ticketsRes.ticketTypes[0].id };
        });
      }
      if (Array.isArray(announcementsRes?.announcements)) {
        setAnnouncements(announcementsRes.announcements);
      }
    } catch {
      // Tetap gunakan data fallback lokal jika backend belum aktif
    }
  }, []);

  const loadVisitorBookings = useCallback(async (token) => {
    const authToken = token || tokenStorage.getVisitor();
    if (!authToken) return;
    try {
      const res = await visitorApi.getBookings(authToken);
      if (Array.isArray(res?.bookings)) {
        setTickets(res.bookings);
        if (res.bookings.length > 0) {
          setActiveTicketDisplay((prev) => prev || res.bookings[0]);
        }
      }
    } catch {
      // Abaikan sementara jika gagal memuat riwayat
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      if (active) await loadPublicCatalog();
    })();
    return () => {
      active = false;
    };
  }, [loadPublicCatalog]);

  useEffect(() => {
    const token = tokenStorage.getVisitor();
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const meRes = await visitorApi.me(token);
        if (cancelled) return;
        if (meRes?.user) {
          setActiveUser(meRes.user);
          if (!navSnapshotRef.current.adminMode) {
            const tabFromHash =
              typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '';
            const nextTab = VISITOR_TABS.includes(tabFromHash) ? tabFromHash : 'beranda';
            commitNavigation(
              {
                view: 'dashboard',
                activeTab: nextTab,
                showPaymentScreen: false,
                paymentResult: null,
                showYourTicketScreen: false,
                showDownloadedScreen: false,
                showHistoryModal: false,
                selectedTicketDetail: null,
              },
              { replace: true }
            );
          } else {
            setView('dashboard');
          }
          await loadVisitorBookings(token);
        }
      } catch {
        if (!cancelled) {
          tokenStorage.clearVisitor();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadVisitorBookings, commitNavigation]);

  const showToast = (message) => {
    setSuccessToast(message);
    setTimeout(() => {
      setSuccessToast('');
    }, 3000);
  };

  const handleVisitorTab = (tab) => {
    if (!tokenStorage.getVisitor() && (tab === 'pesan' || tab === 'riwayat')) {
      setErrorMessage('');
      commitNavigation({
        view: 'login',
        activeTab: 'beranda',
        showPaymentScreen: false,
        paymentResult: null,
      });
      return;
    }

    resetBookingFlow(tab);
  };

  const handleStartBooking = (ticketId = null) => {
    if (!tokenStorage.getVisitor()) {
      setErrorMessage('');
      commitNavigation({ view: 'login', activeTab: 'beranda' });
      return;
    }

    if (ticketId) {
      setBookingForm((prev) => ({ ...prev, ticketType: ticketId }));
    }

    resetBookingFlow('pesan');
  };

  const resetBookingFlow = (targetTab = 'beranda', { replace = false } = {}) => {
    commitNavigation(
      {
        view: 'dashboard',
        activeTab: targetTab,
        showPaymentScreen: false,
        paymentResult: null,
        showYourTicketScreen: false,
        showDownloadedScreen: false,
        showHistoryModal: false,
        selectedTicketDetail: null,
      },
      { replace }
    );
    if (targetTab === 'riwayat') {
      loadVisitorBookings();
    } else if (targetTab === 'beranda' || targetTab === 'pesan') {
      loadPublicCatalog();
    }
  };

  // ==========================================================================
  // HANDLER AUTENTIKASI
  // ==========================================================================
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!loginData.identifier.trim() || !loginData.password.trim()) {
      setErrorMessage('Mohon lengkapi email/username dan password terlebih dahulu.');
      return;
    }
    setIsLoading(true);
    try {
      const res = await visitorApi.login(loginData.identifier.trim(), loginData.password);
      tokenStorage.setVisitor(res.token, loginData.remember);
      setActiveUser(res.user);
      await Promise.all([loadVisitorBookings(res.token), loadPublicCatalog()]);
      resetBookingFlow('beranda', { replace: true });
      showToast('Selamat datang kembali di Museum Lawang Sewu!');
    } catch (err) {
      setErrorMessage(err.message || 'Gagal masuk ke akun.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage('');
    setIsLoading(true);

    try {
      const res = await visitorApi.googleRedirect();

      if (!res?.url) {
        throw new Error('URL login Google tidak diterima dari backend.');
      }

      window.location.assign(res.url);
    } catch (err) {
      setErrorMessage(err.message || 'Gagal membuka login Google.');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith('#google-auth?')) return;

    const params = new URLSearchParams(hash.slice(hash.indexOf('?') + 1));
    const token = params.get('token');

    if (!token) {
      setErrorMessage('Login Google tidak mengembalikan token.');
      window.history.replaceState({}, document.title, window.location.pathname);
      return;
    }

    tokenStorage.setVisitor(token, true);

    // Bersihkan token dari address bar, lalu muat ulang supaya alur auth
    // aplikasi yang sudah ada mengambil sesi tersimpan.
    window.history.replaceState({}, document.title, window.location.pathname);
    window.location.reload();
  }, []);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (
      !registerData.name.trim() ||
      !registerData.email.trim() ||
      !registerData.password.trim() ||
      !registerData.confirmPassword.trim()
    ) {
      setErrorMessage('Semua kolom pendaftaran wajib diisi.');
      return;
    }
    if (registerData.password.length < 6) {
      setErrorMessage('Password minimal 6 karakter.');
      return;
    }
    if (registerData.password !== registerData.confirmPassword) {
      setErrorMessage('Konfirmasi password tidak cocok dengan password.');
      return;
    }
    setIsLoading(true);
    try {
      const res = await visitorApi.register(
        registerData.name.trim(),
        registerData.email.trim(),
        registerData.password
      );
      tokenStorage.setVisitor(res.token, true);
      setActiveUser(res.user);
      setTickets([]);
      await loadPublicCatalog();
      resetBookingFlow('beranda', { replace: true });
      showToast(`Akun ${res.user.name} berhasil dibuat!`);
    } catch (err) {
      setErrorMessage(err.message || 'Pendaftaran akun gagal.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setForgotMessage('Masukkan email terdaftar Anda terlebih dahulu.');
      return;
    }
    try {
      const res = await visitorApi.forgotPassword(forgotEmail.trim());
      setForgotMessage(res.message);
    } catch (err) {
      setForgotMessage(err.message || 'Gagal mengirim instruksi reset password.');
    }
  };

  // ==========================================================================
  // HANDLER PEMESANAN, PEMBAYARAN, TIKET & UNDUHAN
  // ==========================================================================
  const handleProceedToPaymentScreen = (e) => {
    e.preventDefault();
    commitNavigation({
      activeTab: 'pesan',
      paymentResult: null,
      showYourTicketScreen: false,
      showDownloadedScreen: false,
      showPaymentScreen: true,
    });
  };

  const mapBookingToResultStatus = (ticket, fallback = 'pending') => {
    if (!ticket) return fallback;
    if (ticket.status === 'Unused' || ticket.status === 'Used') return 'success';
    if (ticket.status === 'Batal') return 'failed';
    if (ticket.status === 'Menunggu') return 'pending';
    return fallback;
  };

  const applyPaymentSyncResult = (ticket, resultStatus, redirectUrl = '') => {
    setTickets((prev) => {
      const exists = prev.some((item) => item.code === ticket.code);
      return exists ? prev.map((item) => (item.code === ticket.code ? ticket : item)) : [ticket, ...prev];
    });
    commitNavigation({
      activeTab: 'pesan',
      activeTicketDisplay: ticket,
      yourTicketVariant: ticket.variant || bookingForm.ticketType,
      yourTicketLocked: Boolean(ticket.locked),
      showPaymentScreen: false,
      paymentResult: {
        status: resultStatus,
        ticket,
        redirectUrl,
      },
    });
  };

  const syncAfterSnapCallback = async (token, createdTicket, fallbackOutcome, redirectUrl = '') => {
    let latestTicket = createdTicket;
    try {
      const synced = await visitorApi.syncPayment(token, createdTicket.code);
      if (synced?.booking) {
        latestTicket = synced.booking;
      }
    } catch {
      // Tetap gunakan fallback status bila sinkronisasi sementara gagal
    }
    const finalStatus =
      fallbackOutcome === 'failed'
        ? 'failed'
        : mapBookingToResultStatus(latestTicket, fallbackOutcome);
    applyPaymentSyncResult(latestTicket, finalStatus, redirectUrl);
  };

  const handleCheckPaymentStatus = async (ticketItem) => {
    const token = tokenStorage.getVisitor();
    if (!token || !ticketItem?.code) return;
    setIsCheckingPaymentStatus(true);
    try {
      const res = await visitorApi.syncPayment(token, ticketItem.code);
      const updated = res?.booking || ticketItem;
      const nextStatus = mapBookingToResultStatus(updated, 'pending');
      applyPaymentSyncResult(updated, nextStatus, paymentResult?.redirectUrl || '');
      if (nextStatus === 'success') {
        showToast('Pembayaran berhasil dikonfirmasi!');
      } else if (nextStatus === 'failed') {
        showToast('Pembayaran dibatalkan atau kedaluwarsa.');
      } else {
        showToast('Pembayaran masih menunggu penyelesaian di QRIS.');
      }
    } catch (err) {
      showToast(err.message || 'Gagal memeriksa status pembayaran.');
    } finally {
      setIsCheckingPaymentStatus(false);
    }
  };

  const handleExecutePayment = async () => {
    const token = tokenStorage.getVisitor();
    if (!token) {
      setErrorMessage('Sesi Anda telah berakhir. Silakan masuk kembali.');
      commitNavigation({ view: 'login' }, { replace: true });
      return;
    }
    setIsSubmittingBooking(true);
    try {
      const res = await visitorApi.createBooking(token, {
        ticketType: bookingForm.ticketType,
        date: bookingForm.date,
        qty: bookingForm.qty,
        paymentMethod: bookingForm.paymentMethod,
      });
      const createdTicket = res.booking;
      setTickets((prev) => [createdTicket, ...prev]);

      if (res.snapToken) {
        const clientKey = import.meta.env.VITE_MIDTRANS_CLIENT_KEY || res.clientKey;
        try {
          const snap = await loadMidtransSnap(clientKey, Boolean(res.isProduction));
          snap.pay(res.snapToken, {
            onSuccess: () => syncAfterSnapCallback(token, createdTicket, 'success', res.redirectUrl || ''),
            onPending: () => syncAfterSnapCallback(token, createdTicket, 'pending', res.redirectUrl || ''),
            onError: () => syncAfterSnapCallback(token, createdTicket, 'failed', res.redirectUrl || ''),
            onClose: () => syncAfterSnapCallback(token, createdTicket, 'pending', res.redirectUrl || ''),
          });
        } catch (snapErr) {
          showToast(snapErr.message || 'Popup Snap gagal dimuat, gunakan tautan pembayaran.');
          applyPaymentSyncResult(createdTicket, 'pending', res.redirectUrl || '');
        }
      } else {
        const resultStatus = mapBookingToResultStatus(createdTicket, 'success');
        applyPaymentSyncResult(createdTicket, resultStatus);
      }
    } catch (err) {
      showToast(err.message || 'Gagal memproses pemesanan tiket.');
    } finally {
      setIsSubmittingBooking(false);
    }
  };

  const openYourTicketView = (ticketItem = null, forceLocked = null) => {
    const targetTicket =
      ticketItem || paymentResult?.ticket || activeTicketDisplay || tickets[0] || INITIAL_TICKETS[0];
    const variantKey = targetTicket.variant || bookingForm.ticketType || 'reguler';
    const isLocked =
      typeof forceLocked === 'boolean' ? forceLocked : isTicketLocked(targetTicket);

    commitNavigation({
      activeTicketDisplay: targetTicket,
      yourTicketVariant: variantKey,
      yourTicketLocked: isLocked,
      showHistoryModal: false,
      selectedTicketDetail: null,
      showDownloadedScreen: false,
      showYourTicketScreen: true,
    });
  };

  const handleDownloadTicket = (targetTicket = null) => {
    const item = targetTicket || paymentResult?.ticket || activeTicketDisplay || tickets[0] || INITIAL_TICKETS[0];
    const variantMeta =
      ticketOptions.find((t) => t.id === item.variant) || ticketOptions[0] || TICKET_OPTIONS[0];

    try {
      const svgTicket = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="540" height="720" viewBox="0 0 540 720">
  <rect width="540" height="720" rx="28" fill="#FAF4E8"/>
  <rect x="26" y="26" width="488" height="668" rx="22" fill="#FFFDF9" stroke="#D8C7A8" stroke-width="2"/>
  <rect x="26" y="26" width="488" height="108" rx="22" fill="#1B3B2B"/>
  <text x="270" y="74" text-anchor="middle" fill="#FAF4E8" font-family="Georgia, serif" font-size="26" font-weight="bold">MUSEUM LAWANG SEWU</text>
  <text x="270" y="108" text-anchor="middle" fill="#E3C88B" font-family="sans-serif" font-size="14" letter-spacing="2">E-TICKET • ${variantMeta.ribbonLabel}</text>
  <text x="270" y="182" text-anchor="middle" fill="#5A625D" font-family="sans-serif" font-size="14">KODE BOOKING</text>
  <text x="270" y="218" text-anchor="middle" fill="#18211C" font-family="monospace" font-size="24" font-weight="bold">${item.code}</text>
  <rect x="170" y="242" width="200" height="200" rx="16" fill="#FFFFFF" stroke="#1B3B2B" stroke-width="3"/>
  <rect x="196" y="268" width="42" height="42" fill="#18211C"/>
  <rect x="302" y="268" width="42" height="42" fill="#18211C"/>
  <rect x="196" y="374" width="42" height="42" fill="#18211C"/>
  <rect x="250" y="322" width="40" height="40" fill="#1B3B2B"/>
  <text x="270" y="492" text-anchor="middle" fill="#18211C" font-family="sans-serif" font-size="16" font-weight="bold">Hari / Tanggal: ${item.date}</text>
  <text x="270" y="524" text-anchor="middle" fill="#333935" font-family="sans-serif" font-size="15">Waktu Kunjungan: ${item.time}</text>
  <text x="270" y="556" text-anchor="middle" fill="#333935" font-family="sans-serif" font-size="15">Berlaku Hingga: ${item.date}, 16.00 WIB</text>
  <text x="270" y="630" text-anchor="middle" fill="#1B3B2B" font-family="sans-serif" font-size="13">Tunjukkan QR Code ini saat memasuki area museum</text>
</svg>`;

      const blob = new Blob([svgTicket], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `E-Ticket-${variantMeta.ribbonLabel}-${item.code}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // Tetap tampilkan layar unduhan jika lingkungan sandbox memblokir unduhan file
    }

    commitNavigation({
      activeTicketDisplay: item,
      showYourTicketScreen: false,
      showHistoryModal: false,
      selectedTicketDetail: null,
      showDownloadedScreen: true,
    });
  };

  const handleLogout = async () => {
    const token = tokenStorage.getVisitor();
    if (token) {
      try {
        await visitorApi.logout(token);
      } catch {
        // Tetap bersihkan sesi lokal jika logout server gagal
      }
    }
    tokenStorage.clearVisitor();
    setTickets([]);
    commitNavigation(
      {
        view: 'dashboard',
        activeTab: 'beranda',
        showPaymentScreen: false,
        paymentResult: null,
        showYourTicketScreen: false,
        showDownloadedScreen: false,
        showHistoryModal: false,
        selectedTicketDetail: null,
      },
      { replace: true }
    );
  };

  if (adminMode) {
    return (
      <AdminApp
        onExit={() => {
          const hasVisitorSession = Boolean(tokenStorage.getVisitor());
          commitNavigation(
            {
              adminMode: false,
              view: hasVisitorSession ? 'dashboard' : 'login',
            },
            { replace: true }
          );
        }}
      />
    );
  }

  if (view === 'login' || view === 'register') {
    return (
      <AuthPage
        mode={view}
        onSwitchMode={(nextMode) => commitNavigation({ view: nextMode })}
        onBackToWelcome={() => commitNavigation({ view: 'dashboard', activeTab: 'beranda' })}
        onOpenAdmin={() => commitNavigation({ adminMode: true })}
        loginData={loginData}
        setLoginData={setLoginData}
        registerData={registerData}
        setRegisterData={setRegisterData}
        onLoginSubmit={handleLoginSubmit}
        onGoogleLogin={handleGoogleLogin}
        onRegisterSubmit={handleRegisterSubmit}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
        successToast={successToast}
        isLoading={isLoading}
        showForgotModal={showForgotModal}
        setShowForgotModal={setShowForgotModal}
        forgotEmail={forgotEmail}
        setForgotEmail={setForgotEmail}
        forgotMessage={forgotMessage}
        setForgotMessage={setForgotMessage}
        onForgotSubmit={handleForgotSubmit}
      />
    );
  }

  const itemsPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(tickets.length / itemsPerPage));
  const paginatedTickets = tickets.slice(
    (historyPage - 1) * itemsPerPage,
    historyPage * itemsPerPage
  );

  const currentVariantMeta =
    ticketOptions.find((item) => item.id === yourTicketVariant) ||
    ticketOptions[0] ||
    TICKET_OPTIONS[0];

  return (
    <div className="min-h-screen w-full bg-[#EFE7D6] md:bg-[#FAF4E8] text-[#18211C] flex flex-col items-center md:items-stretch justify-center md:justify-start sm:p-6 md:p-0 relative overflow-x-clip">
      {successToast && (
        <div className="fixed top-4 right-4 z-50 bg-[#1B3B2B] text-[#FAF4E8] px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium">
          {successToast}
        </div>
      )}

      <div className="w-full max-w-[440px] md:max-w-none min-h-screen sm:min-h-[840px] md:min-h-screen bg-[#FAF4E8] sm:rounded-[28px] md:rounded-none sm:shadow-[0_20px_50px_rgba(27,59,43,0.14)] md:shadow-none sm:border sm:border-[#E4D7BE] md:border-none flex flex-col justify-between relative overflow-x-clip">
        <DashboardHeader
          activeTab={activeTab}
          onSelectTab={handleVisitorTab}
          onLogout={handleLogout}
          user={activeUser}
          isLoggedIn={Boolean(tokenStorage.getVisitor())}
          onLogin={() => commitNavigation({ view: 'login' })}
          onRegister={() => commitNavigation({ view: 'register' })}
        />



        <div className="flex-1 flex flex-col">
          {showDownloadedScreen && (
            <DownloadedPage onBackHome={() => resetBookingFlow('beranda')} />
          )}

          {!showDownloadedScreen && showYourTicketScreen && (
            <YourTicketPage
              activeTicketDisplay={activeTicketDisplay}
              yourTicketVariant={yourTicketVariant}
              yourTicketLocked={yourTicketLocked}
              currentVariantMeta={currentVariantMeta}
              onBack={() => commitNavigation({ showYourTicketScreen: false })}
              onDownload={handleDownloadTicket}
            />
          )}

          {!showDownloadedScreen && !showYourTicketScreen && activeTab === 'beranda' && (
            <HomePage
              announcements={announcements}
              showMaintenanceBanner={showMaintenanceBanner}
              onDismissBanner={() => setShowMaintenanceBanner(false)}
              ticketOptions={ticketOptions}
              onOpenAbout={() => commitNavigation({ activeTab: 'tentang' })}
              onStartBooking={() => handleStartBooking()}
              onSelectTicketOption={(ticketId) => handleStartBooking(ticketId)}
            />
          )}

          {!showDownloadedScreen &&
            !showYourTicketScreen &&
            activeTab === 'pesan' &&
            !showPaymentScreen &&
            paymentResult && (
              <PaymentResultPage
                paymentResult={paymentResult}
                onDownloadTicket={handleDownloadTicket}
                onOpenTicketDetail={(ticket) => openYourTicketView(ticket, false)}
                onCheckStatus={handleCheckPaymentStatus}
                isCheckingStatus={isCheckingPaymentStatus}
                onRetryPayment={() =>
                  commitNavigation({
                    activeTab: 'pesan',
                    paymentResult: null,
                    showPaymentScreen: true,
                  })
                }
                onBackHome={() => resetBookingFlow('beranda')}
              />
            )}

          {!showDownloadedScreen &&
            !showYourTicketScreen &&
            activeTab === 'pesan' &&
            !paymentResult &&
            showPaymentScreen && (
              <PaymentMethodPage
                formattedBookingDate={formattedBookingDate}
                selectedTicketOption={selectedTicketOption}
                bookingForm={bookingForm}
                setBookingForm={setBookingForm}
                totalPrice={totalPrice}
                isSubmittingBooking={isSubmittingBooking}
                onBack={() => commitNavigation({ showPaymentScreen: false })}
                onPay={handleExecutePayment}
              />
            )}

          {!showDownloadedScreen &&
            !showYourTicketScreen &&
            activeTab === 'pesan' &&
            !paymentResult &&
            !showPaymentScreen && (
              <BookingPage
                announcements={announcements}
                bookingForm={bookingForm}
                setBookingForm={setBookingForm}
                ticketOptions={ticketOptions}
                totalPrice={totalPrice}
                showDescriptionAccordion={showDescriptionAccordion}
                setShowDescriptionAccordion={setShowDescriptionAccordion}
                onOpenPaymentScreen={() => commitNavigation({ showPaymentScreen: true })}
                onSubmitToPayment={handleProceedToPaymentScreen}
              />
            )}

          {!showDownloadedScreen && !showYourTicketScreen && activeTab === 'riwayat' && (
            <HistoryPage
              ticketsCount={tickets.length}
              paginatedTickets={paginatedTickets}
              historyPage={historyPage}
              totalPages={totalPages}
              onPageChange={setHistoryPage}
              onOpenTicket={(ticket) => openYourTicketView(ticket)}
              onOrderTicket={() => resetBookingFlow('pesan')}
            />
          )}

          {!showDownloadedScreen && !showYourTicketScreen && activeTab === 'tentang' && (
            <AboutPage
              aboutBuildingKey={aboutBuildingKey}
              setAboutBuildingKey={setAboutBuildingKey}
              minTicketPrice={minTicketPrice}
              onBackHome={() => resetBookingFlow('beranda')}
              onShowLocationToast={() =>
                showToast('Lokasi: Jl. Pemuda No. 148, Sekayu, Kota Semarang')
              }
            />
          )}
        </div>

        <DesktopWebFooter
          flush={
            showDownloadedScreen ||
            showYourTicketScreen ||
            (activeTab === 'pesan' && (Boolean(paymentResult) || showPaymentScreen))
          }
        />

        {!showYourTicketScreen && !showDownloadedScreen && (
          <button
            type="button"
            onClick={() => {
              setHistoryPage(1);
              commitNavigation({
                showHistoryModal: true,
                selectedTicketDetail: null,
              });
              loadVisitorBookings();
            }}
            aria-label="Riwayat Tiket"
            className="md:hidden fixed right-5 bottom-24 sm:right-[max(1.25rem,calc(50%-200px))] z-30 w-13 h-13 rounded-full bg-[#E3CE9E] hover:bg-[#D9C08B] active:scale-95 text-[#1B3B2B] shadow-lg border border-[#CBB37F] flex items-center justify-center transition-all cursor-pointer"
          >
            <Ticket className="w-6 h-6 stroke-[2.2]" />
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#1B3B2B] text-[#FAF4E8] text-[10px] font-bold flex items-center justify-center">
              {tickets.length}
            </span>
          </button>
        )}

        {!showYourTicketScreen && !showDownloadedScreen && (
          <div className="md:hidden sticky bottom-3 z-30 px-4 pb-1 pointer-events-none">
            <nav className="pointer-events-auto mx-auto max-w-[380px] rounded-full bg-[#FFF7E2]/95 backdrop-blur-xs border border-[#E6DAC0] shadow-[0_6px_20px_rgba(60,45,20,0.14)] px-2 py-1.5 grid grid-cols-3 items-center gap-1">
              <button
                type="button"
                onClick={() => resetBookingFlow('beranda')}
                className={`flex flex-col items-center gap-0.5 py-1.5 rounded-full cursor-pointer transition-all ${activeTab === 'beranda'
                  ? 'bg-[#E5E9DF]/85 text-[#1B3B2B] font-bold'
                  : 'text-[#5A625D] font-medium'
                  }`}
              >
                <Home className="w-5 h-5" fill={activeTab === 'beranda' ? 'currentColor' : 'none'} />
                <span className="text-[11px]">Beranda</span>
              </button>

              <button
                type="button"
                onClick={() => resetBookingFlow('pesan')}
                className={`flex flex-col items-center gap-0.5 py-1.5 rounded-full cursor-pointer transition-all ${activeTab === 'pesan'
                  ? 'bg-[#E5E9DF]/85 text-[#1B3B2B] font-bold'
                  : 'text-[#5A625D] font-medium'
                  }`}
              >
                <PesanTiketIcon className="w-5 h-5" />
                <span className="text-[11px]">Pesan Tiket</span>
              </button>

              <button
                type="button"
                onClick={() => resetBookingFlow('tentang')}
                className={`flex flex-col items-center gap-0.5 py-1.5 rounded-full cursor-pointer transition-all ${activeTab === 'tentang'
                  ? 'bg-[#E5E9DF]/85 text-[#1B3B2B] font-bold'
                  : 'text-[#5A625D] font-medium'
                  }`}
              >
                <Landmark className="w-5 h-5" />
                <span className="text-[11px]">Tentang Museum</span>
              </button>
            </nav>
          </div>
        )}

        <TicketHistoryModal
          open={showHistoryModal}
          onClose={() =>
            commitNavigation({
              showHistoryModal: false,
              selectedTicketDetail: null,
            })
          }
          selectedTicketDetail={selectedTicketDetail}
          onSelectTicketDetail={(ticket) => commitNavigation({ selectedTicketDetail: ticket })}
          paginatedTickets={paginatedTickets}
          historyPage={historyPage}
          totalPages={totalPages}
          onPageChange={setHistoryPage}
          onOrderTicket={() => resetBookingFlow('pesan')}
          onOpenYourTicketView={(ticket) => openYourTicketView(ticket)}
        />
      </div>
    </div>
  );
}
