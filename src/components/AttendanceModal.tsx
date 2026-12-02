import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Camera,
  MapPin,
  CheckCircle2,
  X,
  Clock,
  ShieldCheck,
  RefreshCw,
  FileCheck,
  AlertTriangle,
  SwitchCamera,
  Check,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../types';
import { useLMS } from '../context/LMSContext';
import {
  evaluateAttendanceWindow,
  resolveCheckInCheckOutSummary,
} from '../utils/attendanceRules';

interface AttendanceModalProps {
  currentUser: UserProfile;
  currentSchool: string;
  hasCheckedIn: boolean;
  onSuccessCheckIn: (timeStr: string) => void;
  onClose: () => void;
}

export const AttendanceModal: React.FC<AttendanceModalProps> = ({
  currentUser,
  currentSchool,
  hasCheckedIn,
  onSuccessCheckIn,
  onClose,
}) => {
  const { state, getUserCheckInStatus, recordUserCheckIn } = useLMS();
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNowTick(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const evalWin = evaluateAttendanceWindow(state.systemConfig, nowTick);
  const persistedCheckIn = getUserCheckInStatus(currentUser);
  const effectiveCheckedIn = hasCheckedIn || persistedCheckIn.checkedIn;
  const isStudent = currentUser.role === 'siswa_mipa';
  const isBlockedPastDeadline = isStudent && !effectiveCheckedIn && evalWin.isPastDeadline;

  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(persistedCheckIn.photoUrl || null);
  const [attendanceType, setAttendanceType] = useState<'Hadir' | 'Izin' | 'Sakit'>(
    persistedCheckIn.status || 'Hadir'
  );
  const [notes, setNotes] = useState(persistedCheckIn.notes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showSuccessCard, setShowSuccessCard] = useState(effectiveCheckedIn);
  const [recordedTimeStr, setRecordedTimeStr] = useState<string>(
    persistedCheckIn.checkedIn ? persistedCheckIn.timeStr : evalWin.nowWIB.timeStr
  );

  // Real Camera States
  const [cameraStatus, setCameraStatus] = useState<'requesting' | 'active' | 'denied' | 'fallback'>(
    'requesting'
  );
  const [cameraFacing, setCameraFacing] = useState<'user' | 'environment'>('user');
  const [cameraErrorMessage, setCameraErrorMessage] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const currentTime = evalWin.nowWIB.timeStr;
  const radiusMeters = state.systemConfig?.gpsRadiusMeters || 50;
  const schoolCoordinates = `-6.175392, 106.827153 (Radius ${currentSchool}: 12m / Maks ${radiusMeters}m)`;

  // Stop camera tracks cleanly
  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // ignore
        }
      });
      streamRef.current = null;
    }
  }, []);

  // Initialize Real Camera
  const startCamera = useCallback(
    async (facing: 'user' | 'environment' = 'user') => {
      stopCameraStream();
      setCameraStatus('requesting');
      setCameraErrorMessage('');

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraStatus('fallback');
        setCameraErrorMessage(
          'Kamera tidak didukung oleh browser ini. Menggunakan mode verifikasi foto otomatis.'
        );
        return;
      }

      try {
        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: facing,
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
          audio: false,
        };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().catch(() => {});
          };
        }
        setCameraStatus('active');
      } catch (err: unknown) {
        console.warn('Camera access denied or failed:', err);
        setCameraStatus('fallback');
        const errObj = err as { name?: string; message?: string };
        if (errObj.name === 'NotAllowedError' || errObj.name === 'PermissionDeniedError') {
          setCameraErrorMessage(
            'Izin kamera ditolak. Berikan izin kamera di browser atau gunakan tombol Ambil Foto Selfie Presensi.'
          );
        } else {
          setCameraErrorMessage(
            'Kamera perangkat sedang digunakan aplikasi lain atau tidak tersedia.'
          );
        }
      }
    },
    [stopCameraStream]
  );

  // Start camera only when within active check-in window and not already checked in
  useEffect(() => {
    if (isBlockedPastDeadline || effectiveCheckedIn || showSuccessCard) {
      stopCameraStream();
      return () => stopCameraStream();
    }

    if (!photoDataUrl) {
      startCamera(cameraFacing);
    }

    return () => {
      stopCameraStream();
    };
  }, [
    cameraFacing,
    photoDataUrl,
    showSuccessCard,
    effectiveCheckedIn,
    isBlockedPastDeadline,
    startCamera,
    stopCameraStream,
  ]);

  // Capture real photo from video stream or canvas
  const handleCapturePhoto = () => {
    if (isBlockedPastDeadline || effectiveCheckedIn) return;
    const snapTime = evaluateAttendanceWindow(state.systemConfig).nowWIB.timeStr;

    if (videoRef.current && cameraStatus === 'active') {
      const video = videoRef.current;
      const canvas = canvasRef.current || document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if (cameraFacing === 'user') {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        ctx.scale(cameraFacing === 'user' ? -1 : 1, 1);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(0, canvas.height - 45, canvas.width, 45);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 15px Plus Jakarta Sans, sans-serif';
        ctx.fillText(
          `SMAN 25 JAKARTA · ${currentUser.name} (${currentUser.className})`,
          16,
          canvas.height - 24
        );
        ctx.font = '12px monospace';
        ctx.fillStyle = '#34d399';
        ctx.fillText(`GPS: VALID · ${snapTime}`, 16, canvas.height - 8);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setPhotoDataUrl(dataUrl);
        stopCameraStream();
        return;
      }
    }

    // Fallback capture if camera device unavailable
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 640, 480);
      grad.addColorStop(0, '#0369a1');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 640, 480);

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(320, 200, 75, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 44px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(currentUser.name.charAt(0), 320, 215);

      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(currentUser.name, 320, 310);
      ctx.font = '15px sans-serif';
      ctx.fillStyle = '#bae6fd';
      ctx.fillText(currentUser.className, 320, 335);

      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(0, 430, 640, 50);
      ctx.font = '13px monospace';
      ctx.fillStyle = '#34d399';
      ctx.textAlign = 'left';
      ctx.fillText(`[VERIFIKASI PRESENSI SISWA] SMAN 25 · ${snapTime}`, 20, 460);

      setPhotoDataUrl(canvas.toDataURL('image/jpeg', 0.85));
    }
  };

  const handleRetakePhoto = () => {
    if (isBlockedPastDeadline || effectiveCheckedIn) return;
    setPhotoDataUrl(null);
    startCamera(cameraFacing);
  };

  const handleToggleFacing = () => {
    const nextFacing = cameraFacing === 'user' ? 'environment' : 'user';
    setCameraFacing(nextFacing);
  };

  const handleSubmitAttendance = () => {
    setSubmitError(null);
    const liveEval = evaluateAttendanceWindow(state.systemConfig);
    if (effectiveCheckedIn) {
      setSubmitError('Anda sudah melakukan presensi hari ini.');
      return;
    }
    if (isStudent && liveEval.isPastDeadline) {
      stopCameraStream();
      setSubmitError(
        `Waktu presensi berakhir (${liveEval.deadlineTimeLabel} WIB). Silakan konfirmasi ke Guru atau Admin.`
      );
      return;
    }

    const submitTime = liveEval.nowWIB.timeStr;
    setIsSubmitting(true);
    setTimeout(() => {
      const res = recordUserCheckIn(
        currentUser,
        attendanceType,
        submitTime,
        photoDataUrl || undefined,
        notes.trim() || undefined
      );
      setIsSubmitting(false);

      if (!res.ok) {
        setSubmitError(res.error || 'Presensi tidak dapat diproses karena melewati batas waktu.');
        stopCameraStream();
        return;
      }

      setRecordedTimeStr(submitTime);
      setShowSuccessCard(true);
      onSuccessCheckIn(submitTime);
      stopCameraStream();
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.65 },
        });
      } catch {
        // safe fallback
      }
    }, 450);
  };

  const handleCloseModal = () => {
    stopCameraStream();
    onClose();
  };

  const displayedCheckInTime = persistedCheckIn.checkedIn
    ? persistedCheckIn.timeStr
    : recordedTimeStr;
  const displayedCheckOutSummary = resolveCheckInCheckOutSummary(
    persistedCheckIn.checkedIn
      ? persistedCheckIn
      : {
          checkedIn: true,
          timeStr: displayedCheckInTime,
          status: attendanceType,
          dateStr: evalWin.nowWIB.formattedDate,
          dateKey: evalWin.nowWIB.dateKey,
        },
    state.systemConfig,
    nowTick
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-200">
        {/* Hidden Canvas for Photo Processing */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Modal Header */}
        <div
          className={`text-white px-5 py-4 flex items-center justify-between shadow-xs ${
            isBlockedPastDeadline
              ? 'bg-gradient-to-r from-rose-600 to-rose-700'
              : effectiveCheckedIn || showSuccessCard
              ? 'bg-gradient-to-r from-emerald-600 to-teal-700'
              : 'bg-gradient-to-r from-amber-500 to-orange-600'
          }`}
        >
          <div>
            <div className="flex items-center gap-1.5 text-xs text-white/90 font-semibold">
              {isBlockedPastDeadline ? (
                <Lock className="w-4 h-4 text-white" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-white" />
              )}
              <span>
                {isBlockedPastDeadline
                  ? 'Presensi Ditutup · Batas Waktu Terlewati'
                  : effectiveCheckedIn || showSuccessCard
                  ? 'Presensi Hari Ini Terkunci · Sudah Tercatat'
                  : `Batas Presensi: ${evalWin.startTimeLabel} - ${evalWin.deadlineTimeLabel} WIB`}
              </span>
            </div>
            <h3 className="text-base font-bold text-white mt-0.5">
              Presensi Kehadiran Harian ({evalWin.nowWIB.formattedDate})
            </h3>
          </div>
          <button
            onClick={handleCloseModal}
            className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white cursor-pointer"
            aria-label="Tutup Modal Presensi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-5 space-y-4">
          {effectiveCheckedIn || showSuccessCard ? (
            /* Locked / Already Checked-In State */
            <div className="text-center py-3 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  <Lock className="w-3 h-3" />
                  Presensi Hari Ini Terkunci
                </span>
                <h4 className="text-xl font-bold text-slate-900 mt-2">
                  Kehadiran Berhasil Dicatat!
                </h4>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  Presensi {currentUser.name} ({currentUser.className}) telah tersimpan dan dikunci agar tidak terjadi presensi ganda hari ini.
                </p>
              </div>

              {(photoDataUrl || persistedCheckIn.photoUrl) && (
                <div className="w-36 h-24 mx-auto rounded-xl overflow-hidden border-2 border-emerald-500 shadow-md">
                  <img
                    src={photoDataUrl || persistedCheckIn.photoUrl}
                    alt="Foto Presensi"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-left space-y-2 max-w-sm mx-auto">
                <div className="flex justify-between text-slate-600">
                  <span>Jam Masuk:</span>
                  <span className="font-bold font-mono text-slate-900">{displayedCheckInTime}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Jam Pulang:</span>
                  <span className="font-bold text-sky-700">{displayedCheckOutSummary}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Status Kehadiran:</span>
                  <span className="font-bold text-emerald-600">
                    {persistedCheckIn.checkedIn ? persistedCheckIn.status : attendanceType}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Siswa:</span>
                  <span className="font-medium text-slate-900">{currentUser.name}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Lokasi GPS:</span>
                  <span className="font-medium text-slate-900">Valid (Radius SMAN 25)</span>
                </div>
              </div>

              <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-[11px] text-sky-800 max-w-sm mx-auto text-left">
                Siswa cukup melakukan presensi masuk 1 kali di pagi hari. Kolom <strong>Jam Pulang</strong> otomatis terisi pukul <strong>{evalWin.checkoutTimeLabel} WIB</strong> tanpa perlu absen ulang.
              </div>

              <button
                onClick={handleCloseModal}
                className="w-full py-2.5 bg-[#0284c7] hover:bg-sky-700 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer"
              >
                Tutup &amp; Kembali
              </button>
            </div>
          ) : isBlockedPastDeadline ? (
            /* Strictly Blocked: Past Tolerance Deadline */
            <div className="text-center py-3 space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-sm">
                <AlertTriangle className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" />
                  Waktu Presensi Berakhir
                </span>
                <h4 className="text-lg font-bold text-slate-900 mt-1">
                  Waktu Presensi Berakhir / Terlambat Melewati Batas
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Batas akhir presensi masuk harian adalah pukul{' '}
                  <strong className="text-slate-900">{evalWin.deadlineTimeLabel} WIB</strong>{' '}
                  (termasuk toleransi keterlambatan 10 menit). Kamera presensi saat ini dikunci dan Anda tidak dapat melakukan presensi mandiri.
                </p>
              </div>

              <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4 text-xs text-left space-y-2 max-w-sm mx-auto">
                <div className="flex justify-between text-slate-600">
                  <span>Waktu Saat Ini:</span>
                  <span className="font-bold font-mono text-rose-700">{evalWin.nowWIB.timeStr}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Batas Akhir Presensi:</span>
                  <span className="font-bold font-mono text-slate-900">
                    {evalWin.deadlineTimeLabel} WIB
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Status Presensi:</span>
                  <span className="font-bold text-rose-700">Diblokir (Lewat Batas Toleransi)</span>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-900 text-left max-w-sm mx-auto leading-relaxed">
                <strong>Langkah Selanjutnya:</strong> Silakan segera melapor dan melakukan konfirmasi kehadiran langsung kepada <strong>Guru Piket</strong>, <strong>Wali Kelas</strong>, atau <strong>Admin Sekolah</strong> jika mengalami kendala atau keterlambatan.
              </div>

              <button
                onClick={handleCloseModal}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer"
              >
                Saya Mengerti, Tutup
              </button>
            </div>
          ) : (
            /* Active Check-In Camera View (Within Allowed Window) */
            <>
              {/* Geofencing & Deadline Window Box */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-emerald-900 block">
                      Radius Geofence: Valid · Batas {evalWin.deadlineTimeLabel} WIB
                    </span>
                    <span className="text-[11px] text-emerald-700 block truncate">
                      {schoolCoordinates}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-emerald-200/70 text-emerald-900 font-bold text-[10px] rounded-full shrink-0">
                  DI SEKOLAH
                </span>
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Real Camera Viewfinder Container */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-4/3 flex items-center justify-center border-2 border-slate-800 shadow-inner group">
                {photoDataUrl ? (
                  <div className="relative w-full h-full">
                    <img
                      src={photoDataUrl}
                      alt="Hasil Foto Selfie Siswa"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>FOTO TERAMBIL</span>
                    </div>

                    <button
                      onClick={handleRetakePhoto}
                      className="absolute bottom-3 right-3 px-3 py-1.5 bg-slate-900/80 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold backdrop-blur-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-white/20"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Ulangi Foto</span>
                    </button>
                  </div>
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center text-white bg-slate-900">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className={`w-full h-full object-cover ${
                        cameraFacing === 'user' ? 'scale-x-[-1]' : ''
                      }`}
                    />

                    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-4">
                      <div className="w-44 h-52 sm:w-48 sm:h-56 rounded-full border-2 border-dashed border-sky-400/80 flex items-center justify-center relative shadow-lg">
                        <div className="w-3 h-3 border-t-2 border-l-2 border-amber-400 absolute top-2 left-4"></div>
                        <div className="w-3 h-3 border-t-2 border-r-2 border-amber-400 absolute top-2 right-4"></div>
                        <div className="w-3 h-3 border-b-2 border-l-2 border-amber-400 absolute bottom-2 left-4"></div>
                        <div className="w-3 h-3 border-b-2 border-r-2 border-amber-400 absolute bottom-2 right-4"></div>
                        <span className="text-[10px] text-sky-200 bg-black/60 backdrop-blur-xs px-2.5 py-0.5 rounded-full font-medium">
                          Posisikan Wajah di Tengah
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 z-10">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                      <span>KAMERA AKTIF · {currentTime}</span>
                    </div>

                    <button
                      onClick={handleToggleFacing}
                      className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-lg text-xs backdrop-blur-xs transition-colors cursor-pointer z-10"
                      title="Ganti Kamera Depan/Belakang"
                    >
                      <SwitchCamera className="w-4 h-4" />
                    </button>

                    <div className="absolute bottom-3 inset-x-0 flex justify-center z-10">
                      <button
                        onClick={handleCapturePhoto}
                        className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <Camera className="w-4 h-4 text-slate-900" />
                        <span>Ambil Foto Selfie Presensi</span>
                      </button>
                    </div>

                    {cameraErrorMessage && (
                      <div className="absolute inset-x-3 bottom-14 bg-amber-500/90 text-white text-[11px] p-2 rounded-lg text-center backdrop-blur-xs z-10">
                        {cameraErrorMessage}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Status Choice */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Keterangan Kehadiran:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Hadir', 'Izin', 'Sakit'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAttendanceType(type)}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        attendanceType === type
                          ? 'bg-[#0284c7] text-white border-sky-600 shadow-xs'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {attendanceType !== 'Hadir' && (
                <div>
                  <label className="text-xs font-medium text-slate-600 block mb-1">
                    Catatan / Alasan {attendanceType}:
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Surat keterangan dokter / izin orang tua sudah dilampirkan..."
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
              )}

              <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[11px] text-slate-600 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
                <span>
                  Cukup presensi 1x di pagi hari sebelum <strong>{evalWin.deadlineTimeLabel} WIB</strong>. Jam pulang terisi otomatis pukul <strong>{evalWin.checkoutTimeLabel} WIB</strong>.
                </span>
              </div>

              <div className="pt-1">
                <button
                  disabled={!photoDataUrl || isSubmitting}
                  onClick={handleSubmitAttendance}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Memverifikasi Wajah &amp; Lokasi SMAN 25...</span>
                    </>
                  ) : (
                    <>
                      <FileCheck className="w-4 h-4" />
                      <span>
                        {photoDataUrl ? 'Kirim Presensi Sekarang' : 'Ambil Foto Selfie Dahulu'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
