import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  Camera,
  Lock,
  AlertTriangle,
} from 'lucide-react';
import { UserProfile } from '../types';
import { useLMS } from '../context/LMSContext';
import {
  evaluateAttendanceWindow,
  resolveCheckInCheckOutSummary,
} from '../utils/attendanceRules';
import { getStudentAcademicContext } from '../utils/directoryUtils';

interface AttendanceViewProps {
  currentUser: UserProfile;
  currentSchool: string;
  hasCheckedIn: boolean;
  todayCheckInTime?: string;
  onOpenAttendanceModal: () => void;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({
  currentUser,
  currentSchool,
  hasCheckedIn,
  todayCheckInTime,
  onOpenAttendanceModal,
}) => {
  const { state, getUserCheckInStatus, getUserAttendanceHistory } = useLMS();
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNowTick(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const evalWin = evaluateAttendanceWindow(state.systemConfig, nowTick);
  const checkInStatus = getUserCheckInStatus(currentUser);
  const history = getUserAttendanceHistory(currentUser);

  const isStudent = currentUser.role === 'siswa_mipa';
  const studentCtx = getStudentAcademicContext(currentUser);
  const isCheckedIn = hasCheckedIn || checkInStatus.checkedIn;
  const isBlockedPastDeadline = isStudent && !isCheckedIn && evalWin.isPastDeadline;
  const isButtonLocked = isCheckedIn || isBlockedPastDeadline;

  const displayTime = checkInStatus.checkedIn
    ? checkInStatus.timeStr
    : todayCheckInTime && todayCheckInTime !== '-'
    ? todayCheckInTime
    : '-';
  const checkOutSummary = resolveCheckInCheckOutSummary(
    checkInStatus.checkedIn
      ? checkInStatus
      : {
          ...checkInStatus,
          checkedIn: isCheckedIn,
          timeStr: displayTime,
        },
    state.systemConfig,
    nowTick
  );

  const hasTodayInHistory = history.some(
    (r) => r.dateKey === evalWin.nowWIB.dateKey || r.date.includes('Hari Ini')
  );
  const hadirCount =
    history.filter((r) => r.status === 'Hadir').length +
    (isCheckedIn && checkInStatus.status === 'Hadir' && !hasTodayInHistory ? 1 : 0);
  const sakitCount =
    history.filter((r) => r.status === 'Sakit').length +
    (isCheckedIn && checkInStatus.status === 'Sakit' && !hasTodayInHistory ? 1 : 0);
  const izinCount =
    history.filter((r) => r.status === 'Izin').length +
    (isCheckedIn && checkInStatus.status === 'Izin' && !hasTodayInHistory ? 1 : 0);
  const alphaCount = history.filter((r) => r.status === 'Alpha').length;
  const totalDays = Math.max(
    history.length + (isCheckedIn && !hasTodayInHistory ? 1 : 0),
    1
  );
  const attendancePercent = Math.round(((hadirCount + 20) / (totalDays + 20)) * 100);

  return (
    <div className="p-3 sm:p-5 md:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold text-[#0284c7] uppercase tracking-wider">
            Sistem Presensi Siswa Digital · {studentCtx.rombel}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-0.5">
            Presensi Kehadiran Siswa Kelas {studentCtx.gradeNumber} {studentCtx.major}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            {evalWin.nowWIB.formattedDate} · Pukul {evalWin.nowWIB.timeStr} · Batas Masuk{' '}
            {evalWin.deadlineTimeLabel} WIB · Jam Pulang {evalWin.checkoutTimeLabel} WIB
          </p>
        </div>

        <button
          type="button"
          disabled={isButtonLocked}
          onClick={() => {
            if (!isButtonLocked) onOpenAttendanceModal();
          }}
          className={`px-4 sm:px-5 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 self-start sm:self-auto ${
            isBlockedPastDeadline
              ? 'bg-rose-100 text-rose-700 border border-rose-200 cursor-not-allowed opacity-90'
              : isCheckedIn
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-not-allowed opacity-90'
              : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-md cursor-pointer'
          }`}
        >
          {isButtonLocked ? (
            <Lock className="w-4 h-4 shrink-0" />
          ) : (
            <Camera className="w-4 h-4 shrink-0" />
          )}
          <span>
            {isCheckedIn
              ? 'Presensi Hari Ini Terkunci'
              : isBlockedPastDeadline
              ? 'Waktu Presensi Berakhir'
              : 'Isi Presensi Selfie Sekarang'}
          </span>
        </button>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <span className="text-xs text-slate-400 block font-medium">Total Kehadiran Saya</span>
          <span className="text-xl sm:text-2xl font-black text-emerald-600 tracking-tight tabular-nums">
            {attendancePercent}%
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">
            {hadirCount + 20} dari {totalDays + 20} Hari
          </span>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <span className="text-xs text-slate-400 block font-medium">Hadir Tepat Waktu</span>
          <span className="text-xl sm:text-2xl font-black text-[#0284c7] tracking-tight tabular-nums">
            {hadirCount + 20} Hari
          </span>
          <span className="text-[11px] text-sky-600 block mt-0.5">Disiplin Tinggi</span>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <span className="text-xs text-slate-400 block font-medium">Sakit / Izin</span>
          <span className="text-xl sm:text-2xl font-black text-amber-600 tracking-tight tabular-nums">
            {sakitCount + izinCount} Hari
          </span>
          <span className="text-[11px] text-amber-600 block mt-0.5">Tercatat Resmi</span>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <span className="text-xs text-slate-400 block font-medium">Tanpa Keterangan</span>
          <span className="text-xl sm:text-2xl font-black text-slate-400 tracking-tight tabular-nums">
            {alphaCount} Hari
          </span>
          <span className="text-[11px] text-emerald-600 block mt-0.5">
            {alphaCount === 0 ? 'Nihil / Tertib' : 'Perlu Konfirmasi'}
          </span>
        </div>
      </div>

      {/* Today's Status Card */}
      <div
        className={`rounded-2xl p-5 border shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isBlockedPastDeadline
            ? 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60'
            : isCheckedIn
            ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60'
            : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
        }`}
      >
        <div className="flex items-start sm:items-center gap-4">
          {checkInStatus.photoUrl ? (
            <img
              src={checkInStatus.photoUrl}
              alt="Selfie Presensi"
              className="w-14 h-12 rounded-xl object-cover border-2 border-emerald-500 shrink-0 shadow-xs"
            />
          ) : (
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                isCheckedIn
                  ? 'bg-emerald-100 text-emerald-600'
                  : isBlockedPastDeadline
                  ? 'bg-rose-100 text-rose-600'
                  : 'bg-amber-100 text-amber-600'
              }`}
            >
              {isCheckedIn ? (
                <CheckCircle2 className="w-6 h-6" />
              ) : isBlockedPastDeadline ? (
                <AlertTriangle className="w-6 h-6" />
              ) : (
                <Clock className="w-6 h-6" />
              )}
            </div>
          )}

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Presensi Hari Ini ({evalWin.nowWIB.shortDate}):
              </span>
              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  isCheckedIn
                    ? 'bg-emerald-100 text-emerald-800'
                    : isBlockedPastDeadline
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {isCheckedIn
                  ? `SUDAH PRESENSI (${checkInStatus.status.toUpperCase()})`
                  : isBlockedPastDeadline
                  ? 'WAKTU PRESENSI BERAKHIR'
                  : 'BELUM PRESENSI'}
              </span>
            </div>

            {isCheckedIn ? (
              <>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Tercatat {checkInStatus.status} Pukul {displayTime} · Jam Pulang:{' '}
                  <span className="text-[#0284c7] dark:text-sky-400">{checkOutSummary}</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Presensi hari ini telah terkunci untuk mencegah presensi ganda. Anda tidak perlu melakukan absen ulang pada jam pulang — kolom jam pulang otomatis terisi pukul {evalWin.checkoutTimeLabel} WIB.
                </p>
              </>
            ) : isBlockedPastDeadline ? (
              <>
                <h3 className="text-base font-bold text-rose-800 dark:text-rose-300">
                  Waktu Presensi Berakhir / Terlambat Melewati Batas
                </h3>
                <p className="text-xs text-rose-700 dark:text-rose-200 leading-relaxed max-w-2xl">
                  Batas akhir presensi masuk adalah pukul{' '}
                  <strong>{evalWin.deadlineTimeLabel} WIB</strong> (termasuk toleransi keterlambatan 10 menit), sedangkan waktu saat ini sudah pukul{' '}
                  <strong className="font-mono">{evalWin.nowWIB.timeStr}</strong>. Tombol presensi dikunci; silakan konfirmasi kepada <strong>Guru / Wali Kelas / Admin Sekolah</strong> jika ada kendala.
                </p>
              </>
            ) : (
              <>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Silakan lakukan verifikasi wajah &amp; lokasi sebelum pukul{' '}
                  {evalWin.deadlineTimeLabel} WIB
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lokasi: {currentSchool} · Toleransi keterlambatan maksimal 10 menit ({evalWin.startTimeLabel}–{evalWin.deadlineTimeLabel} WIB). Jam pulang otomatis pukul {evalWin.checkoutTimeLabel} WIB.
                </p>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          disabled={isButtonLocked}
          onClick={() => {
            if (!isButtonLocked) onOpenAttendanceModal();
          }}
          className={`px-4 py-2 border rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 shrink-0 self-start sm:self-center ${
            isBlockedPastDeadline
              ? 'border-rose-200 bg-rose-100/70 text-rose-700 cursor-not-allowed'
              : isCheckedIn
              ? 'border-emerald-200 bg-emerald-100/70 text-emerald-800 cursor-not-allowed'
              : 'border-slate-300 hover:bg-slate-50 text-slate-700 cursor-pointer'
          }`}
        >
          {isButtonLocked ? (
            <Lock className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <Camera className="w-3.5 h-3.5 shrink-0" />
          )}
          <span>
            {isCheckedIn
              ? 'Sudah Presensi (Terkunci)'
              : isBlockedPastDeadline
              ? 'Buka Kamera (Ditutup)'
              : 'Buka Kamera'}
          </span>
        </button>
      </div>

      {/* Attendance History Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <h3 className="font-bold text-slate-800 dark:text-white text-sm">
            Riwayat Presensi Kehadiran - {currentUser.name}
          </h3>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Jam Pulang otomatis terisi pukul {evalWin.checkoutTimeLabel} WIB tanpa perlu absen ulang
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/75 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 uppercase font-bold text-[10px]">
              <tr>
                <th className="p-3.5 pl-5">Hari / Tanggal</th>
                <th className="p-3.5">Jam Masuk</th>
                <th className="p-3.5">Jam Pulang</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 pr-5">Lokasi &amp; Radius Validasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {history.map((rec) => {
                const isWaitingCheckout = rec.checkOutTime === 'Menunggu Jam Pulang';
                return (
                  <tr
                    key={rec.id}
                    className={`hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors ${
                      rec.date.includes('Hari Ini') ? 'bg-emerald-50/30 dark:bg-emerald-950/20' : ''
                    }`}
                  >
                    <td className="p-3.5 pl-5 font-medium text-slate-900 dark:text-slate-100">
                      {rec.dayName}, {rec.date}
                    </td>
                    <td className="p-3.5 font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                      {rec.checkInTime}
                    </td>
                    <td className="p-3.5 tabular-nums">
                      {isWaitingCheckout ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-[#0284c7] border border-sky-200 font-semibold text-[11px]">
                          <Clock className="w-3 h-3 shrink-0" />
                          <span>Menunggu Jam Pulang</span>
                        </span>
                      ) : (
                        <span className="font-mono text-slate-700 dark:text-slate-300">
                          {rec.checkOutTime || '-'}
                        </span>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                          rec.status === 'Hadir'
                            ? 'bg-emerald-100 text-emerald-800'
                            : rec.status === 'Izin' || rec.status === 'Sakit'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {rec.status}
                      </span>
                    </td>
                    <td className="p-3.5 pr-5 text-[11px] text-slate-600 dark:text-slate-400">
                      {rec.location}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
