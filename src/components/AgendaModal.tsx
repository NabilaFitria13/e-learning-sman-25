import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar as CalendarIcon,
  MapPin,
  Clock,
  Plus,
  Trash2,
  Edit3,
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { AgendaItem, UserProfile } from '../types';
import { useLMS } from '../context/LMSContext';
import {
  formatAgendaDateIndonesian,
  getAgendaLiveStatus,
  getWeekDaysForDateWIB,
  parseAgendaDateKey,
} from '../utils/agendaUtils';

interface AgendaModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  shortClassLabel: string;
  initialDayFilter?: string | 'all';
  onSelectAgendaAction: (item: AgendaItem) => void;
}

const CATEGORIES: Array<AgendaItem['category']> = [
  'Ujian',
  'Praktikum',
  'Hari Nasional',
  'Kegiatan',
  'Rapat',
];

export const getAgendaCategoryColor = (category: AgendaItem['category']): string => {
  switch (category) {
    case 'Ujian':
      return 'text-rose-700 dark:text-rose-400';
    case 'Praktikum':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'Hari Nasional':
      return 'text-[#0284c7] dark:text-sky-400';
    case 'Rapat':
      return 'text-indigo-700 dark:text-indigo-400';
    default:
      return 'text-amber-700 dark:text-amber-400';
  }
};

function extractStartEndTokens(timeStr?: string): { start: string; end: string } {
  const cleaned = (timeStr || '').replace(/WIB/gi, '').trim();
  const matches = cleaned.match(/(\d{1,2}[.:]\d{2})/g);
  if (!matches || matches.length === 0) return { start: '15.15', end: '16.30' };
  const start = matches[0].replace(':', '.').padStart(5, '0');
  const end = (matches[1] || matches[0]).replace(':', '.').padStart(5, '0');
  return { start, end };
}

export const AgendaModal: React.FC<AgendaModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  shortClassLabel,
  initialDayFilter = 'all',
  onSelectAgendaAction,
}) => {
  const { getAgendasForUser, addAgendaItem, updateAgendaItem, deleteAgendaItem } = useLMS();

  const [nowTick, setNowTick] = useState<Date>(() => new Date());
  useEffect(() => {
    if (!isOpen) return;
    setNowTick(new Date());
    const timer = setInterval(() => setNowTick(new Date()), 15000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const weekInfo = getWeekDaysForDateWIB(nowTick);
  const [dayFilter, setDayFilter] = useState<string | 'all'>(initialDayFilter);
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | AgendaItem['category']>('Semua');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAgendaId, setEditingAgendaId] = useState<string | null>(null);

  // Form state for adding or editing a special class agenda
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<AgendaItem['category']>('Kegiatan');
  const [dateKey, setDateKey] = useState<string>(weekInfo.todayDateKey);
  const [startTime, setStartTime] = useState('15.15');
  const [endTime, setEndTime] = useState('16.30');
  const [location, setLocation] = useState(`Ruang Kelas ${shortClassLabel}`);
  const [targetClass, setTargetClass] = useState(
    currentUser.role === 'guru' ? 'XI MIPA 1 & XI MIPA 2' : shortClassLabel
  );
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const currentWeek = getWeekDaysForDateWIB(new Date());
      setDayFilter(initialDayFilter);
      setDateKey(
        initialDayFilter !== 'all' && initialDayFilter
          ? initialDayFilter
          : currentWeek.todayDateKey
      );
      setTargetClass(currentUser.role === 'guru' ? 'XI MIPA 1 & XI MIPA 2' : shortClassLabel);
      setLocation(`Ruang Kelas ${shortClassLabel}`);
      setEditingAgendaId(null);
      setShowAddForm(false);
      setFormError(null);
      setFormSuccess(null);
    }
  }, [isOpen, initialDayFilter, currentUser.role, shortClassLabel]);

  if (!isOpen) return null;

  const canManageAll = currentUser.role === 'admin' || currentUser.role === 'guru';
  const allAgendas = getAgendasForUser(currentUser);
  const filteredAgendas = allAgendas.filter((item) => {
    const itemKey = item.dateKey || parseAgendaDateKey(item.date, nowTick);
    const matchesDay = dayFilter === 'all' || itemKey === dayFilter;
    const matchesCat = categoryFilter === 'Semua' || item.category === categoryFilter;
    return matchesDay && matchesCat;
  });

  const resetFormFields = () => {
    setEditingAgendaId(null);
    setTitle('');
    setCategory('Kegiatan');
    setDateKey(dayFilter !== 'all' ? dayFilter : weekInfo.todayDateKey);
    setStartTime('15.15');
    setEndTime('16.30');
    setLocation(`Ruang Kelas ${shortClassLabel}`);
    setTargetClass(currentUser.role === 'guru' ? 'XI MIPA 1 & XI MIPA 2' : shortClassLabel);
    setDescription('');
  };

  const handleStartEdit = (item: AgendaItem) => {
    const tokens = extractStartEndTokens(item.time);
    setEditingAgendaId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setDateKey(item.dateKey || parseAgendaDateKey(item.date, nowTick) || weekInfo.todayDateKey);
    setStartTime(tokens.start);
    setEndTime(tokens.end);
    setLocation(item.location);
    setTargetClass(item.targetClass || shortClassLabel);
    setDescription(item.description || '');
    setFormError(null);
    setFormSuccess(null);
    setShowAddForm(true);
  };

  const handleSubmitAgenda = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!title.trim()) {
      setFormError('Judul agenda kegiatan wajib diisi.');
      return;
    }
    if (!dateKey) {
      setFormError('Tanggal agenda wajib dipilih.');
      return;
    }
    if (!startTime.trim() || !endTime.trim()) {
      setFormError('Rentang jam mulai dan selesai wajib diisi.');
      return;
    }

    const payload = {
      title: title.trim(),
      category,
      date: formatAgendaDateIndonesian(dateKey),
      dateKey,
      time: `${startTime.trim()} - ${endTime.trim()}`,
      location: location.trim() || 'Lingkungan SMAN 25 Jakarta',
      targetClass: targetClass.trim() || shortClassLabel,
      description: description.trim() || undefined,
    };

    const res = editingAgendaId
      ? updateAgendaItem(editingAgendaId, payload)
      : addAgendaItem(payload, currentUser);

    if (!res.ok) {
      setFormError(res.error || 'Terjadi bentrok jadwal dengan agenda lain.');
      return;
    }

    const savedKey = dateKey;
    resetFormFields();
    setFormSuccess(
      editingAgendaId
        ? 'Perubahan agenda berhasil disimpan dan disinkronkan secara real-time.'
        : 'Agenda khusus berhasil disimpan dan disinkronkan ke kelas.'
    );
    setShowAddForm(false);
    if (weekInfo.days.some((d) => d.dateKey === savedKey)) {
      setDayFilter(savedKey);
    } else {
      setDayFilter('all');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800 flex items-center justify-center text-amber-600 shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-slate-900 dark:text-white text-base truncate">
                Semua Agenda &amp; Kegiatan Khusus
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {shortClassLabel} · Pekan aktif ({weekInfo.weekRangeLabel}) ·{' '}
                <span className="tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                  {allAgendas.length} agenda terjadwal
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setFormSuccess(null);
                if (showAddForm) {
                  resetFormFields();
                  setShowAddForm(false);
                } else {
                  resetFormFields();
                  setShowAddForm(true);
                }
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#0284c7] hover:bg-sky-700 text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {showAddForm ? 'Tutup Form' : 'Tambah Agenda'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal agenda"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {formSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{formSuccess}</span>
            </div>
          )}

          {/* Add / Edit Agenda Form */}
          {showAddForm && (
            <form
              onSubmit={handleSubmitAgenda}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                  {editingAgendaId
                    ? 'Edit Agenda Khusus'
                    : 'Tambah Agenda Khusus / Pengumuman Kelas'}
                </h4>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Otomatis cek bentrok jam
                </span>
              </div>

              {formError && (
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Judul Agenda / Kegiatan
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: Gladi Bersih Presentasi P5 atau Praktikum Tambahan"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0284c7]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Tanggal Pelaksanaan
                  </label>
                  <input
                    type="date"
                    value={dateKey}
                    onChange={(e) => setDateKey(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0284c7]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Kategori
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as AgendaItem['category'])}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0284c7]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Jam Mulai
                    </label>
                    <input
                      type="text"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      placeholder="15.15"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white tabular-nums focus:outline-none focus:border-[#0284c7]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Jam Selesai
                    </label>
                    <input
                      type="text"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      placeholder="16.30"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white tabular-nums focus:outline-none focus:border-[#0284c7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Lokasi
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Aula / Laboratorium / Ruang Kelas"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0284c7]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Sasaran Kelas / Rombel
                  </label>
                  <select
                    value={targetClass}
                    onChange={(e) => setTargetClass(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0284c7]"
                  >
                    <option value={shortClassLabel}>{shortClassLabel} (Kelas Aktif)</option>
                    <option value="XI MIPA 1 & XI MIPA 2">XI MIPA 1 &amp; XI MIPA 2</option>
                    <option value="XI MIPA 2">XI MIPA 2</option>
                    <option value="Semua Kelas XI">Semua Kelas XI (MIPA)</option>
                    <option value="Semua Kelas">Semua Kelas SMAN 25</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Catatan Singkat (Opsional)
                  </label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Perlengkapan / instruksi singkat"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0284c7]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    resetFormFields();
                    setShowAddForm(false);
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#0284c7] hover:bg-sky-700 text-white cursor-pointer"
                >
                  {editingAgendaId ? 'Simpan Perubahan' : 'Simpan Agenda'}
                </button>
              </div>
            </form>
          )}

          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setDayFilter('all')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  dayFilter === 'all'
                    ? 'bg-[#0284c7] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Semua Hari
              </button>
              {weekInfo.days.map((d) => (
                <button
                  key={d.dateKey}
                  type="button"
                  onClick={() => setDayFilter(d.dateKey)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap tabular-nums transition-colors cursor-pointer ${
                    dayFilter === d.dateKey
                      ? 'bg-[#0284c7] text-white'
                      : d.isToday
                      ? 'bg-sky-50 dark:bg-sky-950/50 text-[#0284c7] dark:text-sky-300 ring-1 ring-[#0284c7]/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {d.shortDay} {d.dateNum}
                </button>
              ))}
            </div>

            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as 'Semua' | AgendaItem['category'])
              }
              aria-label="Filter kategori agenda"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer shrink-0"
            >
              <option value="Semua">Semua Kategori</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Full Chronological Agenda List */}
          {filteredAgendas.length === 0 ? (
            <div className="p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Tidak ada agenda khusus pada filter yang dipilih.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Jadwal pelajaran reguler tersedia pada menu Jadwal Pelajaran.
              </p>
              {dayFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    setDayFilter('all');
                    setCategoryFilter('Semua');
                  }}
                  className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#0284c7] hover:underline cursor-pointer"
                >
                  Tampilkan seluruh agenda terjadwal
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredAgendas.map((item) => {
                const liveStatus = getAgendaLiveStatus(item, nowTick);
                const timeLabel = item.time.toUpperCase().includes('WIB')
                  ? item.time
                  : `${item.time} WIB`;
                const canEditOrDelete = canManageAll || Boolean(item.isCustom);

                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800/40 hover:border-sky-300 dark:hover:border-sky-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold tabular-nums">
                        <span
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold border ${liveStatus.badgeClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${liveStatus.dotClass}`} />
                          {liveStatus.label}
                        </span>
                        <span className={getAgendaCategoryColor(item.category)}>
                          {item.category}
                        </span>
                        <span className="text-slate-300 dark:text-slate-600">·</span>
                        <span className="text-slate-700 dark:text-slate-300">{item.date}</span>
                        <span className="text-slate-300 dark:text-slate-600">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                          <Clock className="w-3 h-3" />
                          {timeLabel}
                        </span>
                        {item.targetClass && (
                          <>
                            <span className="text-slate-300 dark:text-slate-600">·</span>
                            <span className="text-[#0284c7] dark:text-sky-400">
                              {item.targetClass}
                            </span>
                          </>
                        )}
                      </div>

                      <h5 className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.title}
                      </h5>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          {item.location}
                        </span>
                        {item.description && <span>{item.description}</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                      {(item.category === 'Ujian' ||
                        item.category === 'Praktikum' ||
                        Boolean(item.subject)) && (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectAgendaAction(item);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 hover:bg-sky-100 text-[#0284c7] dark:bg-sky-950/50 dark:hover:bg-sky-900/60 dark:text-sky-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          {item.category === 'Ujian'
                            ? 'Buka CBT'
                            : item.category === 'Praktikum'
                            ? 'Buka Lab'
                            : 'Buka Materi'}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {canEditOrDelete && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(item)}
                            title="Edit agenda"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#0284c7] hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteAgendaItem(item.id)}
                            title="Hapus agenda"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
