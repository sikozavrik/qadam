import React, { useState, useEffect, useMemo } from 'react';
import QRCode from 'qrcode';
import { Dumbbell, Snowflake, LogOut, Plus, QrCode, CreditCard, X, ShieldAlert, Users, TrendingUp, Calendar, MapPin, CheckCircle2, AlertCircle, Trophy, Flame, Footprints, ScanLine, Bell, Search } from 'lucide-react';
import UpgradesPanel from "./components/UpgradesPanel";

const API_URL = 'http://127.0.0.1:8000';

const PLAN_PRICES = { 1: 14990, 3: 39990 };

const TRANSLATIONS = {
  ru: {
    subtitle: 'Премиальный мульти-абонемент в лучшие фитнес-студии',
    login: 'Вход',
    register: 'Регистрация',
    nameLabel: 'Ваше имя',
    namePlaceholder: 'Сабырхан Серік',
    phoneLabel: 'Номер телефона',
    passwordLabel: 'Пароль',
    loginBtn: 'Войти в систему',
    registerBtn: 'Создать аккаунт',
    corpTitle: 'Корпоративный вход:',
    corpDesc: 'Для доступа к панели управления используйте логин администратора:',
    invalidCreds: 'Неверный телефон или пароль',
    regError: 'Ошибка регистрации',
    tabStudios: 'Студии',
    tabWorkouts: 'Расписание',
    tabProfile: 'Абонемент',
    tabProgress: 'Прогресс',
    tabUpgrades: 'Qadam+',
    tabAdmin: '👑 Панель админа',
    roleAdmin: '🛡️ Администратор',
    subFrozen: '❄️ Заморожен',
    subActive: '✅ Активный абонемент',
    subNone: '❌ Нет подписки',
    logoutTitle: 'Выйти',
    studiosTitle: 'Партнерские студии',
    studiosSubtitle: 'Выбирайте лучшие фитнес-пространства города по одному абонементу',
    catAll: 'Все студии',
    noStudios: 'Студии не найдены',
    noStudiosDesc: 'В этой категории пока нет добавленных точек.',
    addFirstStudio: 'Добавить первую студию в админке',
    workoutsBtn: 'Расписание тренировок',
    workoutsTitle: 'Расписание занятий',
    workoutsSubtitle: 'Бронируйте места на групповые и персональные тренировки',
    noWorkouts: 'Расписание пока пусто',
    noWorkoutsDesc: 'Администратор еще не добавил активные тренировки.',
    createWorkoutBtn: 'Создать тренировку',
    studioFallback: 'Студия',
    trainerLabel: 'Тренер',
    bookedSpotsLabel: 'Занято мест',
    noSpots: 'Мест нет',
    bookBtn: 'Забронировать место',
    passTitle: 'Ваш абонемент Qadam',
    passStatusLabel: 'Статус подписки:',
    passActive: 'Активен',
    passInactive: 'Не активен',
    passUntilLabel: 'Действует до:',
    freezeModeLabel: 'Режим заморозки:',
    frozenYes: '❄️ Заморожен',
    frozenNo: '☀️ Активен',
    extendTitle: 'Продлить или активировать',
    month1: '1 месяц',
    months3: '3 месяца',
    unfreezeBtn: 'Разморозить абонемент',
    freezeBtn: 'Заморозить абонемент',
    paymentsHistory: 'История платежей',
    mosShort: 'мес.',
    bookingsTitle: 'Мои бронирования и QR-коды',
    noBookings: 'У вас пока нет активных записей на тренировки.',
    statusLabel: 'Статус',
    cancelBtn: 'Отменить',
    statusConfirmed: 'Подтверждена',
    statusVisited: 'Посещена ✅',
    statusCancelled: 'Отменена',
    progressTitle: 'Мой прогресс',
    progressSubtitle: 'Каждая подтверждённая тренировка — это 1 qadam алға («шаг вперёд»). Занимайтесь каждую неделю, чтобы не прервать серию.',
    loading: 'Загрузка...',
    qadamLabel: 'Qadam',
    streakLabel: 'Серия недель',
    bestStreakLabel: 'Лучшая серия',
    levelLabel: 'Ваш уровень',
    nextLevelText: (steps, next) => `${steps} / ${next} qadam до следующего уровня`,
    maxLevelText: 'Максимальный уровень достигнут 🎉',
    badgesTitle: 'Бейджи',
    noBadges: 'Пока нет бейджей. Сходите на первую тренировку и пройдите чекин!',
    leaderboardTitle: 'Топ-10 по qadam',
    noLeaderboard: 'Рейтинг появится после первых подтверждённых посещений.',
    upgradesTitle: 'Qadam+',
    upgradesSubtitle: 'Оплата, рабочий QR-код, бейджи, кэш расписания и автонапоминания',
    statStudios: 'Партнерские студии',
    statWorkouts: 'Активные тренировки',
    statBookings: 'Всего бронирований',
    checkinTitle: 'Чекин по QR-коду',
    checkinBtn: 'Подтвердить посещение',
    addStudioTitle: 'Добавить новую студию',
    studioNameLabel: 'Название студии',
    categoryLabel: 'Категория',
    addressLabel: 'Адрес',
    descLabel: 'Описание',
    saveStudioBtn: 'Сохранить студию',
    createWorkoutTitle: 'Создать тренировку',
    studioSelectLabel: 'Студия',
    studioSelectPlaceholder: 'Выберите студию из списка...',
    workoutTitleLabel: 'Название тренировки',
    trainerInputLabel: 'Имя тренера',
    dateTimeLabel: 'Дата и время',
    maxSpotsLabel: 'Макс. мест',
    publishWorkoutBtn: 'Опубликовать в расписание',
    payModalTitle: 'Оплата абонемента',
    payModalSub: (m) => `Продление на ${m} ${m === 1 ? 'месяц' : 'месяца'}`,
    cardNumLabel: 'Номер банковской карты',
    expiryLabel: 'Срок (ММ/ГГ)',
    payBtn: (amt) => `Оплатить ${amt}`,
    searchPlaceholder: 'Поиск по студиям, тренировкам и броням...',
    searchClear: 'Сбросить',
    searchAll: 'Все',
    searchFound: (n) => `Найдено совпадений: ${n}`,
    searchEmpty: 'По вашему запросу ничего не найдено. Попробуйте изменить ключевое слово.',
    openTabStudios: 'К студии',
    openTabWorkouts: 'К расписанию',
    openTabBookings: 'К бронированиям',
    needSubToast: 'Для записи на тренировку необходим активный абонемент Qadam!',
    bookedToast: 'Тренировка успешно забронирована!',
    bookErrToast: 'Ошибка бронирования',
    cancelErrToast: 'Ошибка отмены',
    studioAddedToast: 'Студия успешно добавлена в сеть!',
    studioErrToast: 'Ошибка создания студии',
    manageTitle: 'Управление студиями и тренировками',
    manageStudios: 'Студии',
    manageWorkouts: 'Тренировки',
    editBtn: 'Изменить',
    deleteBtn: 'Удалить',
    saveBtn: 'Сохранить',
    noItemsYet: 'Пока ничего нет',
    confirmDeleteStudio: 'Удалить студию вместе с её тренировками и бронями?',
    confirmDeleteWorkout: 'Удалить тренировку вместе с бронями?',
    updatedToast: 'Изменения сохранены успешно',
    deletedToast: 'Удалено успешно',
    adminOpErrToast: 'Операция не выполнена',
    workoutAddedToast: 'Тренировка опубликована в расписание!',
    workoutErrToast: 'Ошибка создания тренировки',
    cardInvalidToast: 'Неверный номер карты',
    expInvalidToast: 'Неверный или истёкший срок действия карты',
    cvvInvalidToast: 'Неверный CVV',
    payErrToast: 'Ошибка оплаты',
    paySuccessToast: (tx) => `Оплата прошла успешно (${tx})! Абонемент Qadam активирован 🎉`,
    freezeErrToast: 'Ошибка при изменении статуса заморозки',
    checkinErrToast: 'Ошибка чекина',
    checkinSuccessToast: (name, title) => `${name}: «${title}» — чекин подтверждён! +1 qadam алға 🚀`,
  },
  en: {
    subtitle: 'Premium multi-studio pass to top fitness spaces',
    login: 'Sign In',
    register: 'Sign Up',
    nameLabel: 'Full Name',
    namePlaceholder: 'Sabyrkhan Serik',
    phoneLabel: 'Phone Number',
    passwordLabel: 'Password',
    loginBtn: 'Sign In',
    registerBtn: 'Create Account',
    corpTitle: 'Corporate Access:',
    corpDesc: 'Use the administrator phone to open the management panel:',
    invalidCreds: 'Invalid phone or password',
    regError: 'Registration failed',
    tabStudios: 'Studios',
    tabWorkouts: 'Schedule',
    tabProfile: 'Membership',
    tabProgress: 'Progress',
    tabUpgrades: 'Qadam+',
    tabAdmin: '👑 Admin Panel',
    roleAdmin: '🛡️ Administrator',
    subFrozen: '❄️ Frozen',
    subActive: '✅ Active Pass',
    subNone: '❌ No Pass',
    logoutTitle: 'Sign Out',
    studiosTitle: 'Partner Studios',
    studiosSubtitle: 'Access top fitness studios across the city with one pass',
    catAll: 'All Studios',
    noStudios: 'No studios found',
    noStudiosDesc: 'No venues have been added to this category yet.',
    addFirstStudio: 'Add first studio in Admin Panel',
    workoutsBtn: 'View Schedule',
    workoutsTitle: 'Class Schedule',
    workoutsSubtitle: 'Book spots for group and personal workouts',
    noWorkouts: 'Schedule is empty',
    noWorkoutsDesc: 'An administrator has not added active workouts yet.',
    createWorkoutBtn: 'Create Workout',
    studioFallback: 'Studio',
    trainerLabel: 'Coach',
    bookedSpotsLabel: 'Booked spots',
    noSpots: 'Sold Out',
    bookBtn: 'Book Spot',
    passTitle: 'Your Qadam Pass',
    passStatusLabel: 'Membership status:',
    passActive: 'Active',
    passInactive: 'Inactive',
    passUntilLabel: 'Valid until:',
    freezeModeLabel: 'Freeze mode:',
    frozenYes: '❄️ Frozen',
    frozenNo: '☀️ Active',
    extendTitle: 'Activate or Extend',
    month1: '1 Month',
    months3: '3 Months',
    unfreezeBtn: 'Unfreeze Pass',
    freezeBtn: 'Freeze Pass',
    paymentsHistory: 'Payment History',
    mosShort: 'mo.',
    bookingsTitle: 'My Bookings & QR Codes',
    noBookings: 'You have no workout bookings yet.',
    statusLabel: 'Status',
    cancelBtn: 'Cancel',
    statusConfirmed: 'Confirmed',
    statusVisited: 'Attended ✅',
    statusCancelled: 'Cancelled',
    progressTitle: 'My Progress',
    progressSubtitle: 'Every checked-in workout is 1 qadam алға (“step forward”). Train weekly to keep your streak alive.',
    loading: 'Loading...',
    qadamLabel: 'Qadam',
    streakLabel: 'Week Streak',
    bestStreakLabel: 'Best Streak',
    levelLabel: 'Your Level',
    nextLevelText: (steps, next) => `${steps} / ${next} qadam to next level`,
    maxLevelText: 'Max level reached 🎉',
    badgesTitle: 'Badges',
    noBadges: 'No badges yet. Complete your first workout check-in!',
    leaderboardTitle: 'Top-10 by Qadam',
    noLeaderboard: 'Leaderboard will appear after the first check-ins.',
    upgradesTitle: 'Qadam+',
    upgradesSubtitle: 'Payments, live QR check-in, badges, schedule cache & reminders',
    statStudios: 'Partner Studios',
    statWorkouts: 'Active Workouts',
    statBookings: 'Total Bookings',
    checkinTitle: 'QR Code Check-In',
    checkinBtn: 'Confirm Check-In',
    addStudioTitle: 'Add New Studio',
    studioNameLabel: 'Studio Name',
    categoryLabel: 'Category',
    addressLabel: 'Address',
    descLabel: 'Description',
    saveStudioBtn: 'Save Studio',
    createWorkoutTitle: 'Create Workout',
    studioSelectLabel: 'Studio',
    studioSelectPlaceholder: 'Select a studio...',
    workoutTitleLabel: 'Workout Title',
    trainerInputLabel: 'Coach Name',
    dateTimeLabel: 'Date & Time',
    maxSpotsLabel: 'Max Spots',
    publishWorkoutBtn: 'Publish to Schedule',
    payModalTitle: 'Pass Payment',
    payModalSub: (m) => `Extend for ${m} ${m === 1 ? 'month' : 'months'}`,
    cardNumLabel: 'Card Number',
    expiryLabel: 'Expiry (MM/YY)',
    payBtn: (amt) => `Pay ${amt}`,
    searchPlaceholder: 'Search studios, workouts, and bookings...',
    searchClear: 'Clear',
    searchAll: 'All',
    searchFound: (n) => `Matches found: ${n}`,
    searchEmpty: 'No matching items found. Try another keyword.',
    openTabStudios: 'Open Studio',
    openTabWorkouts: 'Open Schedule',
    openTabBookings: 'Open Bookings',
    needSubToast: 'An active Qadam pass is required to book a workout!',
    bookedToast: 'Workout booked successfully!',
    bookErrToast: 'Booking failed',
    cancelErrToast: 'Cancellation failed',
    studioAddedToast: 'Studio added to network!',
    studioErrToast: 'Failed to create studio',
    manageTitle: 'Manage studios and workouts',
    manageStudios: 'Studios',
    manageWorkouts: 'Workouts',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    saveBtn: 'Save',
    noItemsYet: 'Nothing here yet',
    confirmDeleteStudio: 'Delete this studio with all its workouts and bookings?',
    confirmDeleteWorkout: 'Delete this workout with its bookings?',
    updatedToast: 'Changes saved successfully',
    deletedToast: 'Deleted successfully',
    adminOpErrToast: 'Operation failed',
    workoutAddedToast: 'Workout published to schedule!',
    workoutErrToast: 'Failed to create workout',
    cardInvalidToast: 'Invalid card number',
    expInvalidToast: 'Invalid or expired card date',
    cvvInvalidToast: 'Invalid CVV',
    payErrToast: 'Payment failed',
    paySuccessToast: (tx) => `Payment succeeded (${tx})! Qadam pass activated 🎉`,
    freezeErrToast: 'Failed to update freeze status',
    checkinErrToast: 'Check-in failed',
    checkinSuccessToast: (name, title) => `${name}: “${title}” — checked in! +1 qadam алға 🚀`,
  },
};

function QrImage({ text, dim }) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    QRCode.toDataURL(text, { width: 160, margin: 1 }).then(setSrc).catch(() => setSrc(''));
  }, [text]);
  return src ? (
    <img src={src} alt={text} className={`w-20 h-20 rounded-xl bg-white p-1 shrink-0 ${dim ? 'opacity-30 grayscale' : ''}`} />
  ) : (
    <div className="w-20 h-20 rounded-xl bg-slate-800 shrink-0"></div>
  );
}

const LEVEL_STEPS = [0, 5, 15, 30, 60];

const levelProgress = (s) => {
  if (s.next_level_at == null) return 100;
  const lower = [...LEVEL_STEPS].reverse().find((x) => x <= s.steps) ?? 0;
  return Math.round(((s.steps - lower) / (s.next_level_at - lower)) * 100);
};

const luhnValid = (num) => {
  if (!/^\d{13,19}$/.test(num)) return false;
  let sum = 0, alt = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let n = Number(num[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
};

const expiryValid = (v) => {
  const m = /^(\d{2})\/(\d{2})$/.exec(v);
  if (!m) return false;
  const mon = Number(m[1]);
  const yr = 2000 + Number(m[2]);
  if (mon < 1 || mon > 12) return false;
  return new Date(yr, mon, 1) > new Date();
};

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('qadam_lang') || 'ru');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ru;
  const formatKzt = (n) => `${Number(n).toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU')} ₸`;

  const changeLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem('qadam_lang', nextLang);
  };

  const statusLabels = {
    confirmed: t.statusConfirmed,
    visited: t.statusVisited,
    cancelled: t.statusCancelled,
  };

  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('studios');
  const [studios, setStudios] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  // Поиск по 3 сущностям: студии, тренировки, бронирования
  const [searchQuery, setSearchQuery] = useState('');
  const [searchEntity, setSearchEntity] = useState('all');

  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [adminStats, setAdminStats] = useState(null);
  const [editStudio, setEditStudio] = useState(null);
  const [editWorkout, setEditWorkout] = useState(null);
  const adminHeaders = (extra = {}) => ({ ...extra, 'X-User-Id': String(user ? user.id : '') });
  const [checkinCode, setCheckinCode] = useState('');
  const [payments, setPayments] = useState([]);

  const [toast, setToast] = useState(null);
  const notify = (msg, type) => {
    const tType = type || (/успешн|активирован|добавлена|опубликована|подтвержд|success|activated|added|published|checked/i.test(msg) ? 'success' : 'error');
    setToast({ msg, type: tType });
    setTimeout(() => setToast(null), tType === 'info' ? 9000 : 3500);
  };

  const refreshAll = async () => {
    try {
      const res = await fetch(`${API_URL}/users/${user.id}`);
      if (res.ok) setUser(await res.json());
    } catch (e) { console.error(e); }
    fetchBookings();
    fetchStats();
    fetchPayments();
    fetchWorkouts();
  };

  useEffect(() => {
    if (!user || user.role === 'admin') return;
    const check = async () => {
      try {
        const res = await fetch(`${API_URL}/reminders/upcoming?phone=${encodeURIComponent(user.phone)}`);
        if (!res.ok) return;
        const data = await res.json();
        const seen = JSON.parse(localStorage.getItem('qadam_seen_reminders') || '[]');
        const fresh = (data.reminders || []).filter((r) => !seen.includes(r.booking_id));
        if (fresh.length > 0) {
          notify(fresh[0].message, 'info');
          localStorage.setItem('qadam_seen_reminders', JSON.stringify([...seen, fresh[0].booking_id].slice(-100)));
        }
      } catch (e) { console.error(e); }
    };
    check();
    const timer = setInterval(check, 60000);
    return () => clearInterval(timer);
  }, [user]);

  const loginUser = (u) => {
    localStorage.setItem('qadam_user_id', String(u.id));
    setUser(u);
  };
  const logout = () => {
    localStorage.removeItem('qadam_user_id');
    setUser(null);
    setStats(null);
    setSearchQuery('');
    setTab('studios');
  };

  const [isLoginView, setIsLoginView] = useState(true);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  const [selectedCategory, setSelectedCategory] = useState('All');

  const [showCardModal, setShowCardModal] = useState(false);
  const [selectedMonths, setSelectedMonths] = useState(1);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [newStudio, setNewStudio] = useState({ name: '', category: 'Gym', address: '', description: '' });
  const [newWorkout, setNewWorkout] = useState({ studio_id: '', title: '', trainer_name: '', start_time: '', max_spots: 15 });

  useEffect(() => {
    fetchStudios();
    fetchWorkouts();

    const savedId = localStorage.getItem('qadam_user_id');
    if (savedId) {
      fetch(`${API_URL}/users/${savedId}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((u) => { if (u) setUser(u); })
        .catch(() => {});
    }

    const timer = setInterval(fetchWorkouts, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (user) {
      fetchBookings();
      fetchStats();
      fetchPayments();
      if (user.role === 'admin') {
        fetchAllUsers();
        fetchAdminStats();
      }
    }
  }, [user]);

  useEffect(() => {
    if (user && tab === 'progress') {
      fetchStats();
      fetchLeaderboard();
    }
  }, [tab]);

  const fetchStudios = async () => {
    try {
      const res = await fetch(`${API_URL}/studios`);
      setStudios(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchWorkouts = async () => {
    try {
      const res = await fetch(`${API_URL}/workouts`);
      setWorkouts(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/users/${user.id}/bookings`);
      setBookings(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchPayments = async () => {
    try {
      const res = await fetch(`${API_URL}/users/${user.id}/payments`);
      if (res.ok) setPayments(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_URL}/users/${user.id}/stats`);
      if (res.ok) setStats(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch(`${API_URL}/leaderboard`);
      if (res.ok) setLeaderboard(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchAdminStats = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/stats`, { headers: adminHeaders() });
      if (res.ok) setAdminStats(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchAllUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/users`, { headers: adminHeaders() });
      if (res.ok) setAllUsers(await res.json());
    } catch (e) {
      setAllUsers([
        { id: user.id, full_name: user.full_name, phone: user.phone, role: user.role, subscription_active: user.subscription_active }
      ]);
    }
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { studios: [], workouts: [], bookings: [], total: 0 };

    const matchedStudios = studios.filter((s) =>
      [s.name, s.category, s.address, s.description].some((v) => v && String(v).toLowerCase().includes(q))
    );

    const matchedWorkouts = workouts.filter((w) => {
      const studioName = studios.find((s) => s.id === w.studio_id)?.name || '';
      return [w.title, w.trainer_name, studioName].some((v) => v && String(v).toLowerCase().includes(q));
    });

    const matchedBookings = bookings.filter((b) =>
      [b.qr_code, b.workout_title, b.studio_name, b.status].some((v) => v && String(v).toLowerCase().includes(q))
    );

    return {
      studios: matchedStudios,
      workouts: matchedWorkouts,
      bookings: matchedBookings,
      total: matchedStudios.length + matchedWorkouts.length + matchedBookings.length,
    };
  }, [searchQuery, studios, workouts, bookings]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password })
      });
      if (!res.ok) throw new Error(t.invalidCreds);
      loginUser(await res.json());
    } catch (err) { notify(err.message); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: fullName, phone, password, role: 'user' })
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || t.regError);
      }
      loginUser(await res.json());
    } catch (err) { notify(err.message); }
  };

  const openCardModal = (months) => {
    setSelectedMonths(months);
    setShowCardModal(true);
  };

  const handleCardPayment = async (e) => {
    e.preventDefault();
    if (!luhnValid(cardNumber.replace(/\s/g, ''))) { notify(t.cardInvalidToast, 'error'); return; }
    if (!expiryValid(cardExpiry)) { notify(t.expInvalidToast, 'error'); return; }
    if (!/^\d{3,4}$/.test(cardCvv)) { notify(t.cvvInvalidToast, 'error'); return; }

    try {
      const res = await fetch(`${API_URL}/payments/card`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: user.phone,
          card_number: cardNumber.replace(/\s/g, ''),
          expiry: cardExpiry,
          cvv: cardCvv,
          plan_months: selectedMonths,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || t.payErrToast);
      setShowCardModal(false);
      setCardNumber('');
      setCardExpiry('');
      setCardCvv('');
      notify(t.paySuccessToast(data.payment.tx_id));
      refreshAll();
    } catch (e) {
      notify(e.message || t.payErrToast, 'error');
    }
  };

  const toggleFreeze = async () => {
    try {
      const res = await fetch(`${API_URL}/users/${user.id}/freeze`, { method: 'POST' });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || t.freezeErrToast);
      }
      const updatedUser = await res.json();
      setUser((prev) => ({
        ...prev,
        is_frozen: updatedUser.is_frozen !== undefined ? updatedUser.is_frozen : !prev.is_frozen,
        subscription_active: updatedUser.subscription_active !== undefined ? updatedUser.subscription_active : prev.subscription_active
      }));
    } catch (e) {
      console.error("Freeze error:", e);
      notify(e.message || t.freezeErrToast);
    }
  };

  const bookWorkout = async (workoutId) => {
    if (!user.subscription_active) {
      notify(t.needSubToast);
      setTab('profile');
      return;
    }
    try {
      const res = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id, workout_id: workoutId })
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || t.bookErrToast);
      }
      notify(t.bookedToast);
      fetchWorkouts();
      fetchBookings();
    } catch (err) { notify(err.message); }
  };

  const cancelBooking = async (bookingId) => {
    try {
      await fetch(`${API_URL}/bookings/${bookingId}/cancel`, { method: 'POST' });
      fetchWorkouts();
      fetchBookings();
    } catch (e) { notify(t.cancelErrToast); }
  };

  const handleCheckin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/bookings/${encodeURIComponent(checkinCode.trim())}/checkin`, { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || t.checkinErrToast);
      notify(t.checkinSuccessToast(data.user_name, data.workout_title), 'success');
      setCheckinCode('');
      fetchAdminStats();
    } catch (err) { notify(err.message, 'error'); }
  };

  const handleCreateStudio = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/studios`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(newStudio)
      });
      if (res.ok) {
        notify(t.studioAddedToast);
        setNewStudio({ name: '', category: 'Gym', address: '', description: '' });
        fetchStudios();
      }
    } catch (e) { notify(t.studioErrToast); }
  };

  const handleCreateWorkout = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/workouts`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          ...newWorkout,
          studio_id: Number(newWorkout.studio_id),
          max_spots: Number(newWorkout.max_spots)
        })
      });
      if (res.ok) {
        notify(t.workoutAddedToast);
        setNewWorkout({ studio_id: '', title: '', trainer_name: '', start_time: '', max_spots: 15 });
        fetchWorkouts();
      }
    } catch (e) { notify(t.workoutErrToast); }
  };

  const adminRequest = async (path, method, body) => {
    try {
      const res = await fetch(`${API_URL}${path}`, {
        method,
        headers: adminHeaders(body ? { 'Content-Type': 'application/json' } : {}),
        body: body ? JSON.stringify(body) : undefined
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        notify(err.detail || t.adminOpErrToast, 'error');
        return false;
      }
      return true;
    } catch (e) { notify(t.adminOpErrToast, 'error'); return false; }
  };

  const handleUpdateStudio = async () => {
    const { id, name, category, address, description } = editStudio;
    if (await adminRequest(`/studios/${id}`, 'PUT', { name, category, address, description: description || '' })) {
      notify(t.updatedToast, 'success'); setEditStudio(null); fetchStudios();
    }
  };

  const handleDeleteStudio = async (id) => {
    if (!window.confirm(t.confirmDeleteStudio)) return;
    if (await adminRequest(`/studios/${id}`, 'DELETE')) {
      notify(t.deletedToast, 'success'); fetchStudios(); fetchWorkouts(); fetchAdminStats();
    }
  };

  const handleUpdateWorkout = async () => {
    const { id, title, trainer_name, start_time, max_spots } = editWorkout;
    if (await adminRequest(`/workouts/${id}`, 'PUT', { title, trainer_name, start_time, max_spots: Number(max_spots) })) {
      notify(t.updatedToast, 'success'); setEditWorkout(null); fetchWorkouts();
    }
  };

  const handleDeleteWorkout = async (id) => {
    if (!window.confirm(t.confirmDeleteWorkout)) return;
    if (await adminRequest(`/workouts/${id}`, 'DELETE')) {
      notify(t.deletedToast, 'success'); fetchWorkouts(); fetchAdminStats();
    }
  };

  const langSwitcher = (
    <div className="flex items-center bg-slate-950/90 border border-slate-800 rounded-xl p-1 shrink-0">
      {['ru', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => changeLang(code)}
          className={`px-2.5 py-1 rounded-lg text-xs font-black uppercase transition ${
            lang === code ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );

  const toastEl = toast && (
    <div className={`fixed top-6 right-6 z-[100] max-w-sm px-5 py-4 rounded-2xl border shadow-2xl backdrop-blur-xl font-semibold text-sm flex items-start gap-3 ${toast.type === 'success' ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : toast.type === 'info' ? 'bg-amber-500/15 border-amber-500/40 text-amber-200' : 'bg-red-500/15 border-red-500/40 text-red-300'}`}>
      {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : toast.type === 'info' ? <Bell className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
      <span>{toast.msg}</span>
    </div>
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex items-center justify-center p-4 relative overflow-hidden">
        {toastEl}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/80 p-8 rounded-3xl w-full max-w-md shadow-2xl relative z-10">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-2xl">
                <Dumbbell className="w-8 h-8 text-emerald-400" />
              </div>
              <h1 className="text-3xl font-black text-white tracking-wider">QADAM</h1>
            </div>
            {langSwitcher}
          </div>
          <p className="text-slate-400 text-sm mb-8">{t.subtitle}</p>

          <div className="flex bg-slate-950/80 p-1.5 rounded-2xl mb-6 border border-slate-800">
            <button
              type="button"
              onClick={() => setIsLoginView(true)}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${isLoginView ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}
            >
              {t.login}
            </button>
            <button
              type="button"
              onClick={() => setIsLoginView(false)}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${!isLoginView ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}
            >
              {t.register}
            </button>
          </div>

          <form onSubmit={isLoginView ? handleLogin : handleRegister} className="space-y-4">
            {!isLoginView && (
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">{t.nameLabel}</label>
                <input
                  type="text"
                  placeholder={t.namePlaceholder}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            )}
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">{t.phoneLabel}</label>
              <input
                type="text"
                placeholder="+7 701 000 0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">{t.passwordLabel}</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>
            <button type="submit" className="w-full bg-emerald-500 text-slate-950 font-bold py-4 rounded-2xl hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 mt-2">
              {isLoginView ? t.loginBtn : t.registerBtn}
            </button>
          </form>

          {isLoginView && (
            <div className="mt-6 p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl text-xs text-slate-400 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-purple-400 font-bold">{t.corpTitle}</span><br />
                {t.corpDesc} <code className="text-slate-200 bg-slate-900 px-1.5 py-0.5 rounded font-mono">+77770000000</code>.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const filteredStudios = selectedCategory === 'All'
    ? studios
    : studios.filter((s) => s.category.toLowerCase() === selectedCategory.toLowerCase());

  const showSearchPanel = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950">
      {toastEl}
      <div className="pointer-events-none fixed -top-40 -left-40 w-[30rem] h-[30rem] bg-emerald-500/10 rounded-full blur-3xl"></div>
      <div className="pointer-events-none fixed -bottom-40 -right-40 w-[30rem] h-[30rem] bg-purple-500/10 rounded-full blur-3xl"></div>

      <header className="border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-xl sticky top-0 z-50 px-6 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-2 rounded-xl">
            <Dumbbell className="w-6 h-6 text-emerald-400" />
          </div>
          <span className="text-xl font-black tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">QADAM</span>
        </div>

        <nav className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 p-1.5 rounded-2xl max-w-full overflow-x-auto whitespace-nowrap">
          <button onClick={() => setTab('studios')} className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${tab === 'studios' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}>{t.tabStudios}</button>
          <button onClick={() => setTab('workouts')} className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${tab === 'workouts' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}>{t.tabWorkouts}</button>
          <button onClick={() => setTab('profile')} className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${tab === 'profile' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}>{t.tabProfile}</button>
          <button onClick={() => setTab('progress')} className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${tab === 'progress' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}>{t.tabProgress}</button>
          <button onClick={() => setTab('upgrades')} className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${tab === 'upgrades' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}>{t.tabUpgrades}</button>
          {user.role === 'admin' && (
            <button onClick={() => setTab('admin')} className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${tab === 'admin' ? 'bg-purple-500 text-slate-950 shadow-md shadow-purple-500/20' : 'text-purple-400 hover:bg-purple-500/10'}`}>{t.tabAdmin}</button>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {langSwitcher}
          <div className="text-right hidden sm:block">
            <div className="font-bold text-sm">{user.full_name}</div>
            <div className="text-xs font-medium text-emerald-400 flex items-center justify-end gap-1">
              {user.role === 'admin' ? (
                <span className="text-purple-400">{t.roleAdmin}</span>
              ) : (
                user.subscription_active ? (user.is_frozen ? t.subFrozen : t.subActive) : t.subNone
              )}
            </div>
          </div>
          <button onClick={logout} className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition" title={t.logoutTitle}>
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 space-y-6">
        {/* Поиск по 3 сущностям: Студии, Тренировки, Бронирования */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col md:flex-row items-stretch md:items-center gap-3 backdrop-blur-xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-9 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                title={t.searchClear}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
            {[
              { id: 'all', label: `${t.searchAll} (${searchResults.total})` },
              { id: 'studios', label: `${t.tabStudios} (${searchResults.studios.length})` },
              { id: 'workouts', label: `${t.tabWorkouts} (${searchResults.workouts.length})` },
              { id: 'bookings', label: `${t.bookingsTitle.split(' ')[0]} (${searchResults.bookings.length})` },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSearchEntity(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                  searchEntity === item.id ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {showSearchPanel && (
          <div className="bg-slate-900/80 border border-emerald-500/30 rounded-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div className="text-sm font-bold text-emerald-400">{t.searchFound(searchResults.total)}</div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-slate-400 hover:text-white transition"
              >
                {t.searchClear}
              </button>
            </div>

            {searchResults.total === 0 ? (
              <p className="text-sm text-slate-400 py-4">{t.searchEmpty}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {(searchEntity === 'all' || searchEntity === 'studios') && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">{t.tabStudios}</div>
                    {searchResults.studios.map((s) => (
                      <div key={s.id} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-white">{s.name}</div>
                          <div className="text-xs text-slate-400">{s.category} · {s.address}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setTab('studios'); setSearchQuery(''); }}
                          className="text-xs font-bold text-emerald-400 hover:underline shrink-0"
                        >
                          {t.openTabStudios}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {(searchEntity === 'all' || searchEntity === 'workouts') && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">{t.tabWorkouts}</div>
                    {searchResults.workouts.map((w) => (
                      <div key={w.id} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-white">{w.title}</div>
                          <div className="text-xs text-slate-400">{w.trainer_name} · {new Date(w.start_time).toLocaleString()}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setTab('workouts'); setSearchQuery(''); }}
                          className="text-xs font-bold text-emerald-400 hover:underline shrink-0"
                        >
                          {t.openTabWorkouts}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {(searchEntity === 'all' || searchEntity === 'bookings') && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">{t.bookingsTitle}</div>
                    {searchResults.bookings.map((b) => (
                      <div key={b.id} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-white font-mono">{b.qr_code}</div>
                          <div className="text-xs text-slate-400">{b.workout_title || t.tabWorkouts} · {statusLabels[b.status] || b.status}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setTab('profile'); setSearchQuery(''); }}
                          className="text-xs font-bold text-emerald-400 hover:underline shrink-0"
                        >
                          {t.openTabBookings}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div key={tab} className="animate-fade-in">
          {tab === 'studios' && (
            <div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                  <h2 className="text-3xl font-black tracking-tight">{t.studiosTitle}</h2>
                  <p className="text-slate-400 text-sm mt-1">{t.studiosSubtitle}</p>
                </div>
                <div className="flex flex-wrap gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
                  {['All', 'Gym', 'Yoga', 'CrossFit', 'Swimming'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition ${selectedCategory === cat ? 'bg-slate-800 text-emerald-400 border border-slate-700' : 'text-slate-400 hover:text-white'}`}
                    >
                      {cat === 'All' ? t.catAll : cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredStudios.length === 0 ? (
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-3xl p-12 text-center text-slate-400 backdrop-blur">
                  <MapPin className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-lg font-semibold text-white">{t.noStudios}</p>
                  <p className="text-sm mt-1">{t.noStudiosDesc}</p>
                  {user.role === 'admin' && (
                    <button onClick={() => setTab('admin')} className="mt-4 px-6 py-2.5 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-xl font-bold text-sm hover:bg-purple-500/20 transition">
                      {t.addFirstStudio}
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredStudios.map((s) => (
                    <div key={s.id} className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-emerald-500/40 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 group shadow-xl">
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-xs font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full">{s.category}</span>
                          <span className="text-xs text-slate-500 font-mono">ID #{s.id}</span>
                        </div>
                        <h3 className="text-xl font-extrabold group-hover:text-emerald-400 transition">{s.name}</h3>
                        <p className="text-slate-400 text-xs mt-1.5 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-400" /> {s.address}</p>
                        <p className="text-slate-300 text-sm mt-4 leading-relaxed">{s.description}</p>
                      </div>
                      <button onClick={() => setTab('workouts')} className="mt-8 w-full bg-slate-800/80 hover:bg-emerald-500 hover:text-slate-950 py-3 rounded-2xl text-sm font-bold transition-all shadow-md">
                        {t.workoutsBtn}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'workouts' && (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-black tracking-tight">{t.workoutsTitle}</h2>
                <p className="text-slate-400 text-sm mt-1">{t.workoutsSubtitle}</p>
              </div>

              {workouts.length === 0 ? (
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-3xl p-12 text-center text-slate-400 backdrop-blur">
                  <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-lg font-semibold text-white">{t.noWorkouts}</p>
                  <p className="text-sm mt-1">{t.noWorkoutsDesc}</p>
                  {user.role === 'admin' && (
                    <button onClick={() => setTab('admin')} className="mt-4 px-6 py-2.5 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-xl font-bold text-sm hover:bg-purple-500/20 transition">
                      {t.createWorkoutBtn}
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {workouts.map((w) => {
                    const studio = studios.find((s) => s.id === w.studio_id);
                    const isFull = w.booked_spots >= w.max_spots;
                    return (
                      <div key={w.id} className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-3 py-1 rounded-full">
                              {studio ? studio.name : `${t.studioFallback} #${w.studio_id}`}
                            </span>
                            <span className="text-xs text-slate-400 font-medium">{t.trainerLabel}: <strong className="text-white">{w.trainer_name}</strong></span>
                          </div>
                          <h3 className="text-xl font-bold mt-2">{w.title}</h3>
                          <div className="text-sm text-slate-400 mt-2 flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-emerald-400" /> {new Date(w.start_time).toLocaleString()}
                          </div>
                          <div className="mt-4 flex items-center justify-between text-xs text-slate-400 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                            <span>{t.bookedSpotsLabel}: <strong className="text-white">{w.booked_spots} / {w.max_spots}</strong></span>
                            <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden">
                              <div className="bg-emerald-400 h-full transition-all" style={{ width: `${(w.booked_spots / w.max_spots) * 100}%` }}></div>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => bookWorkout(w.id)}
                          disabled={isFull}
                          className={`mt-6 w-full py-3.5 rounded-2xl font-bold text-sm transition-all ${isFull ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20'}`}
                        >
                          {isFull ? t.noSpots : t.bookBtn}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'profile' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black mb-6">{t.passTitle}</h3>
                  <div className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800/80 mb-6 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">{t.passStatusLabel}</span>
                      <span className={`font-bold px-3 py-1 rounded-full text-xs ${user.subscription_active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/10 text-red-400 border border-red-500/30'}`}>
                        {user.subscription_active ? t.passActive : t.passInactive}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">{t.passUntilLabel}</span>
                      <span className="text-white font-bold font-mono">{user.subscription_until ? new Date(user.subscription_until).toLocaleDateString() : '—'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">{t.freezeModeLabel}</span>
                      <span className="text-white font-bold">{user.is_frozen ? t.frozenYes : t.frozenNo}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">{t.extendTitle}</p>
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={() => openCardModal(1)} className="bg-emerald-500 text-slate-950 font-bold py-3.5 rounded-2xl hover:bg-emerald-400 transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
                        <CreditCard className="w-4 h-4" /> {t.month1} · {formatKzt(PLAN_PRICES[1])}
                      </button>
                      <button onClick={() => openCardModal(3)} className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 rounded-2xl transition flex items-center justify-center gap-2 border border-slate-700">
                        <CreditCard className="w-4 h-4 text-emerald-400" /> {t.months3} · {formatKzt(PLAN_PRICES[3])}
                      </button>
                    </div>
                  </div>
                </div>

                <button onClick={toggleFreeze} className="mt-6 w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 text-slate-300 transition">
                  <Snowflake className="w-5 h-5 text-cyan-400" /> {user.is_frozen ? t.unfreezeBtn : t.freezeBtn}
                </button>

                {payments.length > 0 && (
                  <div className="mt-8">
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-3">{t.paymentsHistory}</p>
                    <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                      {payments.map((p) => (
                        <div key={p.id} className="flex justify-between items-center bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2.5 text-xs">
                          <div>
                            <div className="font-mono font-bold text-emerald-400">{p.tx_id}</div>
                            <div className="text-slate-500">{new Date(p.created_at).toLocaleDateString()} · •••• {p.card_last4} · {p.plan_months} {t.mosShort}</div>
                          </div>
                          <div className="font-black text-white">{formatKzt(p.amount_kzt)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-black mb-6">{t.bookingsTitle}</h3>
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  {bookings.length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                      <QrCode className="w-12 h-12 mx-auto mb-2 opacity-40" />
                      <p className="text-sm">{t.noBookings}</p>
                    </div>
                  ) : (
                    bookings.map((b) => (
                      <div key={b.id} className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <QrImage text={b.qr_code} dim={b.status !== 'confirmed'} />
                          <div>
                            {b.workout_title && <div className="font-bold text-white">{b.workout_title}</div>}
                            {b.start_time && <div className="text-xs text-slate-400">{b.studio_name ? `${b.studio_name} · ` : ''}{new Date(b.start_time).toLocaleString()}</div>}
                            <div className="font-mono font-bold text-emerald-400 text-lg tracking-wider mt-1">{b.qr_code}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{t.statusLabel}: <span className="text-white font-semibold">{statusLabels[b.status] || b.status}</span></div>
                          </div>
                        </div>
                        {b.status === 'confirmed' && (
                          <button onClick={() => cancelBooking(b.id)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-xl text-xs font-bold transition">
                            {t.cancelBtn}
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'progress' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-black tracking-tight">{t.progressTitle}</h2>
                <p className="text-slate-400 text-sm mt-1">{t.progressSubtitle}</p>
              </div>

              {!stats ? (
                <div className="text-slate-400">{t.loading}</div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center gap-4">
                      <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-emerald-400"><Footprints className="w-8 h-8" /></div>
                      <div>
                        <div className="text-slate-400 text-xs font-bold uppercase">{t.qadamLabel}</div>
                        <div className="text-3xl font-black mt-1">{stats.steps}</div>
                      </div>
                    </div>
                    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center gap-4">
                      <div className="bg-orange-500/10 border border-orange-500/30 p-4 rounded-2xl text-orange-400"><Flame className="w-8 h-8" /></div>
                      <div>
                        <div className="text-slate-400 text-xs font-bold uppercase">{t.streakLabel}</div>
                        <div className="text-3xl font-black mt-1">{stats.current_streak}</div>
                      </div>
                    </div>
                    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center gap-4">
                      <div className="bg-purple-500/10 border border-purple-500/30 p-4 rounded-2xl text-purple-400"><Trophy className="w-8 h-8" /></div>
                      <div>
                        <div className="text-slate-400 text-xs font-bold uppercase">{t.bestStreakLabel}</div>
                        <div className="text-3xl font-black mt-1">{stats.best_streak}</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8">
                    <div className="flex justify-between items-end mb-3">
                      <div>
                        <div className="text-slate-400 text-xs font-bold uppercase">{t.levelLabel}</div>
                        <div className="text-2xl font-black text-emerald-400">{stats.level}</div>
                      </div>
                      <div className="text-xs text-slate-400">
                        {stats.next_level_at != null ? t.nextLevelText(stats.steps, stats.next_level_at) : t.maxLevelText}
                      </div>
                    </div>
                    <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full transition-all duration-700" style={{ width: `${levelProgress(stats)}%` }}></div>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8">
                    <h3 className="text-xl font-black mb-4">{t.badgesTitle}</h3>
                    {stats.badges.length === 0 ? (
                      <p className="text-slate-500 text-sm">{t.noBadges}</p>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {stats.badges.map((b) => (
                          <div key={b.id} className="bg-slate-950/80 border border-slate-800 px-4 py-3 rounded-2xl flex items-center gap-2 text-sm font-bold">
                            <span className="text-xl">{b.emoji}</span> {b.title}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8">
                <h3 className="text-xl font-black mb-4 flex items-center gap-2"><Trophy className="w-5 h-5 text-purple-400" /> {t.leaderboardTitle}</h3>
                {leaderboard.length === 0 ? (
                  <p className="text-slate-500 text-sm">{t.noLeaderboard}</p>
                ) : (
                  <div className="space-y-2">
                    {leaderboard.map((r, i) => (
                      <div key={r.user_id} className={`flex items-center justify-between px-4 py-3 rounded-2xl border ${r.user_id === user.id ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-950/60 border-slate-800'}`}>
                        <div className="flex items-center gap-3">
                          <span className="w-6 text-center font-black text-slate-400">{i + 1}</span>
                          <span className="font-semibold">{r.full_name}</span>
                        </div>
                        <span className="font-mono font-bold text-emerald-400">{r.steps}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'upgrades' && (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-black tracking-tight">{t.upgradesTitle}</h2>
                <p className="text-slate-400 text-sm mt-1">{t.upgradesSubtitle}</p>
              </div>
              <UpgradesPanel defaultPhone={user?.phone || "+77059998877"} onChange={refreshAll} />
            </div>
          )}

          {tab === 'admin' && user.role === 'admin' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center gap-4">
                  <div className="bg-purple-500/10 border border-purple-500/30 p-4 rounded-2xl text-purple-400">
                    <Users className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs font-bold uppercase">{t.statStudios}</div>
                    <div className="text-3xl font-black mt-1">{studios.length}</div>
                  </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center gap-4">
                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-emerald-400">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs font-bold uppercase">{t.statWorkouts}</div>
                    <div className="text-3xl font-black mt-1">{workouts.length}</div>
                  </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex items-center gap-4">
                  <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-2xl text-blue-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs font-bold uppercase">{t.statBookings}</div>
                    <div className="text-3xl font-black mt-1">{adminStats ? adminStats.bookings : 0}</div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleCheckin} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col md:flex-row gap-4 md:items-end">
                <div className="flex-1">
                  <h3 className="text-xl font-black text-purple-400 flex items-center gap-2 mb-3"><ScanLine className="w-6 h-6" /> {t.checkinTitle}</h3>
                  <input
                    type="text"
                    placeholder="QADAM-XXXXXXXX"
                    value={checkinCode}
                    onChange={(e) => setCheckinCode(e.target.value.toUpperCase())}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white font-mono tracking-widest focus:outline-none focus:border-purple-500"
                  />
                </div>
                <button type="submit" className="bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold px-8 py-3.5 rounded-2xl transition shadow-lg shadow-purple-500/20">{t.checkinBtn}</button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <form onSubmit={handleCreateStudio} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 space-y-4 shadow-xl">
                  <h3 className="text-xl font-black text-purple-400 flex items-center gap-2"><Plus className="w-6 h-6" /> {t.addStudioTitle}</h3>
                  <div>
                    <label className="text-xs text-slate-400 uppercase font-bold">{t.studioNameLabel}</label>
                    <input type="text" placeholder="FitNation Premium" value={newStudio.name} onChange={(e) => setNewStudio({ ...newStudio, name: e.target.value })} required className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 uppercase font-bold">{t.categoryLabel}</label>
                    <select value={newStudio.category} onChange={(e) => setNewStudio({ ...newStudio, category: e.target.value })} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                      <option value="Gym">Gym</option>
                      <option value="Yoga">Yoga</option>
                      <option value="CrossFit">CrossFit</option>
                      <option value="Swimming">Swimming</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 uppercase font-bold">{t.addressLabel}</label>
                    <input type="text" placeholder="Dostyk Ave, 120" value={newStudio.address} onChange={(e) => setNewStudio({ ...newStudio, address: e.target.value })} required className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 uppercase font-bold">{t.descLabel}</label>
                    <textarea value={newStudio.description} onChange={(e) => setNewStudio({ ...newStudio, description: e.target.value })} className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 h-24" />
                  </div>
                  <button type="submit" className="w-full bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold py-3.5 rounded-2xl transition shadow-lg shadow-purple-500/20">{t.saveStudioBtn}</button>
                </form>

                <form onSubmit={handleCreateWorkout} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 space-y-4 shadow-xl">
                  <h3 className="text-xl font-black text-purple-400 flex items-center gap-2"><Plus className="w-6 h-6" /> {t.createWorkoutTitle}</h3>
                  <div>
                    <label className="text-xs text-slate-400 uppercase font-bold">{t.studioSelectLabel}</label>
                    <select value={newWorkout.studio_id} onChange={(e) => setNewWorkout({ ...newWorkout, studio_id: e.target.value })} required className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                      <option value="">{t.studioSelectPlaceholder}</option>
                      {studios.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.category})</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 uppercase font-bold">{t.workoutTitleLabel}</label>
                    <input type="text" placeholder="Functional Training" value={newWorkout.title} onChange={(e) => setNewWorkout({ ...newWorkout, title: e.target.value })} required className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 uppercase font-bold">{t.trainerInputLabel}</label>
                    <input type="text" placeholder="Alexey Smirnov" value={newWorkout.trainer_name} onChange={(e) => setNewWorkout({ ...newWorkout, trainer_name: e.target.value })} required className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 uppercase font-bold">{t.dateTimeLabel}</label>
                      <input type="datetime-local" value={newWorkout.start_time} onChange={(e) => setNewWorkout({ ...newWorkout, start_time: e.target.value })} required className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 uppercase font-bold">{t.maxSpotsLabel}</label>
                      <input type="number" placeholder="15" value={newWorkout.max_spots} onChange={(e) => setNewWorkout({ ...newWorkout, max_spots: e.target.value })} required className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-purple-500" />
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold py-3.5 rounded-2xl transition shadow-lg shadow-purple-500/20 mt-2">{t.publishWorkoutBtn}</button>
                </form>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 space-y-8 shadow-xl">
                <h3 className="text-xl font-black text-purple-400">{t.manageTitle}</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <div className="text-xs text-slate-400 uppercase font-bold">{t.manageStudios} ({studios.length})</div>
                    {studios.length === 0 && <p className="text-slate-500 text-sm">{t.noItemsYet}</p>}
                    {studios.map((s) => (
                      <div key={s.id} className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-2">
                        {editStudio && editStudio.id === s.id ? (
                          <>
                            <input className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500" value={editStudio.name} onChange={(e) => setEditStudio({ ...editStudio, name: e.target.value })} />
                            <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500" value={editStudio.category} onChange={(e) => setEditStudio({ ...editStudio, category: e.target.value })}>
                              {['Gym', 'Yoga', 'CrossFit', 'Swimming'].map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <input className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500" value={editStudio.address} onChange={(e) => setEditStudio({ ...editStudio, address: e.target.value })} />
                            <div className="flex gap-2">
                              <button type="button" onClick={handleUpdateStudio} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-purple-500 text-slate-950">{t.saveBtn}</button>
                              <button type="button" onClick={() => setEditStudio(null)} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-slate-800 text-slate-300">{t.cancelBtn}</button>
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="font-bold text-sm truncate">{s.name}</div>
                              <div className="text-xs text-slate-400 truncate">{s.category} · {s.address}</div>
                            </div>
                            <div className="flex gap-2 shrink-0">
                              <button type="button" onClick={() => setEditStudio({ ...s })} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-slate-800 text-white">{t.editBtn}</button>
                              <button type="button" onClick={() => handleDeleteStudio(s.id)} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-red-500/20 text-red-300">{t.deleteBtn}</button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <div className="text-xs text-slate-400 uppercase font-bold">{t.manageWorkouts} ({workouts.length})</div>
                    {workouts.length === 0 && <p className="text-slate-500 text-sm">{t.noItemsYet}</p>}
                    {workouts.map((w) => (
                      <div key={w.id} className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-2">
                        {editWorkout && editWorkout.id === w.id ? (
                          <>
                            <input className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500" value={editWorkout.title} onChange={(e) => setEditWorkout({ ...editWorkout, title: e.target.value })} />
                            <input className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500" value={editWorkout.trainer_name || ''} onChange={(e) => setEditWorkout({ ...editWorkout, trainer_name: e.target.value })} />
                            <div className="grid grid-cols-2 gap-2">
                              <input type="datetime-local" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500" value={(editWorkout.start_time || '').slice(0, 16)} onChange={(e) => setEditWorkout({ ...editWorkout, start_time: e.target.value })} />
                              <input type="number" min="1" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500" value={editWorkout.max_spots} onChange={(e) => setEditWorkout({ ...editWorkout, max_spots: e.target.value })} />
                            </div>
                            <div className="flex gap-2">
                              <button type="button" onClick={handleUpdateWorkout} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-purple-500 text-slate-950">{t.saveBtn}</button>
                              <button type="button" onClick={() => setEditWorkout(null)} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-slate-800 text-slate-300">{t.cancelBtn}</button>
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="font-bold text-sm truncate">{w.title}</div>
                              <div className="text-xs text-slate-400 truncate">{(w.start_time || '').replace('T', ' ').slice(0, 16)} · {w.booked_spots}/{w.max_spots}</div>
                            </div>
                            <div className="flex gap-2 shrink-0">
                              <button type="button" onClick={() => setEditWorkout({ ...w })} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-slate-800 text-white">{t.editBtn}</button>
                              <button type="button" onClick={() => handleDeleteWorkout(w.id)} className="text-xs font-bold px-3 py-2 rounded-xl transition bg-red-500/20 text-red-300">{t.deleteBtn}</button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {showCardModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => setShowCardModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white transition">
              <X className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-2xl text-emerald-400">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black">{t.payModalTitle}</h3>
                <p className="text-xs text-slate-400">{t.payModalSub(selectedMonths)}</p>
              </div>
            </div>

            <form onSubmit={handleCardPayment} className="space-y-4 mt-6">
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">{t.cardNumLabel}</label>
                <input
                  type="text"
                  placeholder="4400 4300 0000 0000"
                  maxLength="19"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim())}
                  required
                  className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-white focus:outline-none focus:border-emerald-500 font-mono tracking-widest text-center"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">{t.expiryLabel}</label>
                  <input
                    type="text"
                    placeholder="12/28"
                    maxLength="5"
                    value={cardExpiry}
                    onChange={(e) => { let v = e.target.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); setCardExpiry(v); }}
                    required
                    className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-white focus:outline-none focus:border-emerald-500 text-center font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 uppercase font-bold tracking-wider">CVV / CVC</label>
                  <input
                    type="password"
                    placeholder="123"
                    maxLength="4"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    required
                    className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-white focus:outline-none focus:border-emerald-500 text-center font-mono"
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-emerald-500 text-slate-950 font-bold py-4 rounded-2xl hover:bg-emerald-400 transition shadow-xl shadow-emerald-500/20 mt-4">
                {t.payBtn(formatKzt(PLAN_PRICES[selectedMonths]))}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

