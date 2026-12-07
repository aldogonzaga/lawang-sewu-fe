import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, User, X } from 'lucide-react';
import loginHeroBackground from '../assets/login-hero-bg.png';
import museumLogo from '../assets/museum-logo.png';
import { TopRightCloudOrnament, LoginCloudCornerWeb } from '../Ornaments';
import { BottomMegamendungOrnament } from '../components/VisitorVisuals';

export default function AuthPage({
  mode,
  onSwitchMode,
  onBackToWelcome,
  onOpenAdmin,
  loginData,
  setLoginData,
  registerData,
  setRegisterData,
  onLoginSubmit,
  onGoogleLogin,
  onRegisterSubmit,
  errorMessage,
  setErrorMessage,
  successToast,
  isLoading,
  showForgotModal,
  setShowForgotModal,
  forgotEmail,
  setForgotEmail,
  forgotMessage,
  setForgotMessage,
  onForgotSubmit,
}) {
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isRegister = mode === 'register';

  return (
    <div className="min-h-screen w-full bg-[#F6EFE0] text-[#18211C] relative overflow-x-hidden">
      {successToast && (
        <div className="fixed top-4 right-4 z-50 bg-[#1B3B2B] text-[#FAF4E8] px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium">
          {successToast}
        </div>
      )}

      <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div
          className="relative hidden md:flex flex-col items-center bg-[#F8F0E7] overflow-hidden md:col-span-5 xl:col-span-4 md:h-screen md:min-h-[600px] md:sticky md:top-0"
          role="img"
          aria-label="Ilustrasi Museum Lawang Sewu"
        >
          <img
            src={loginHeroBackground}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-bottom md:object-center"
          />
          <div className="absolute inset-x-0 top-0 z-10 flex justify-center pt-6 md:pt-8">
            <img
              src={museumLogo}
              alt="Museum Lawang Sewu — Ticket Reservation"
              className="w-[62%] max-w-[260px] h-auto object-contain drop-shadow-sm"
            />
          </div>
        </div>

        <div className="md:col-span-7 xl:col-span-8 flex flex-col justify-between bg-[#FAF4E8] md:bg-[#FFF5DC] relative overflow-hidden min-h-screen">
          <div className="flex items-center justify-between px-5 pt-5 md:hidden z-20">
            <button
              type="button"
              onClick={() => {
                setErrorMessage('');
                if (isRegister) onSwitchMode('login');
                else onBackToWelcome();
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18211C] hover:text-[#1B3B2B] cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span />
          </div>

          <div className="hidden md:flex justify-end px-8 pt-6 z-20">
            <button
              type="button"
              onClick={() => {
                setErrorMessage('');
                if (isRegister) onSwitchMode('login');
                else onBackToWelcome();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18211C] hover:text-[#1B3B2B] px-3 py-1.5 rounded-lg hover:bg-[#EFE4CE]/60 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>
          </div>

          <TopRightCloudOrnament className="absolute -top-2 -right-4 z-10" />

          <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-10 lg:px-16 py-8 md:py-10 relative z-20">
            <div className="w-full max-w-[360px] md:max-w-[460px] lg:max-w-[500px]">
              <div className="text-center md:text-left mb-6 md:mb-8">
                <h1
                  className="text-[32px] sm:text-[36px] md:text-[38px] lg:text-[44px] font-bold text-[#1B3B2B] leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {isRegister ? 'Daftar Akun' : 'Selamat Datang!'}
                </h1>
                <p className="mt-1.5 text-[12.5px] md:text-sm text-[#4B524E] leading-relaxed">
                  {isRegister
                    ? 'Buat akun baru untuk menikmati kemudahan pemesanan tiket.'
                    : 'Masuk ke akun Anda untuk melanjutkan pemesanan tiket.'}
                </p>
              </div>

              {errorMessage && (
                <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                  {errorMessage}
                </div>
              )}

              {!isRegister ? (
                <form onSubmit={onLoginSubmit} className="space-y-3.5">
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Email atau Username"
                      value={loginData.identifier}
                      onChange={(e) => setLoginData({ ...loginData, identifier: e.target.value })}
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                    />
                  </div>

                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      placeholder="Password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label="Tampilkan atau sembunyikan password"
                      className="text-[#6C736F] hover:text-[#18211C] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <label className="inline-flex items-center gap-2 text-[#4B524E] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={loginData.remember}
                        onChange={(e) => setLoginData({ ...loginData, remember: e.target.checked })}
                        className="w-3.5 h-3.5 rounded border-[#C8BFA9] accent-[#1B3B2B]"
                      />
                      <span>Ingat saya</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotEmail('');
                        setForgotMessage('');
                        setShowForgotModal(true);
                      }}
                      className="text-[#1B3B2B] font-medium hover:underline cursor-pointer"
                    >
                      Lupa password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                  >
                    <span>{isLoading ? 'Memproses...' : 'Masuk'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center text-xs text-[#6C736F] py-0.5">atau</div>

                  <button
                    type="button"
                    onClick={onGoogleLogin}
                    disabled={isLoading}
                    className="w-full h-11 rounded-xl bg-white hover:bg-[#FCF9F2] active:scale-[0.99] border border-[#DED4C2] text-[#18211C] font-medium text-xs sm:text-sm inline-flex items-center justify-center gap-2.5 shadow-2xs transition-all cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
                      <path
                        fill="#4285F4"
                        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.76-2.4 3.6v3h3.88c2.27-2.09 3.54-5.17 3.54-8.84z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.31 7.31 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.61H1.26C.46 8.2 0 10.04 0 12s.46 3.8 1.26 5.39l4.02-3.1z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.69 1.26 6.61l4.02 3.1c.95-2.85 3.6-4.96 6.72-4.96z"
                      />
                    </svg>
                    <span>Masuk dengan Google</span>
                  </button>

                  <p className="text-center text-xs text-[#4B524E] pt-2">
                    Belum punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage('');
                        onSwitchMode('register');
                      }}
                      className="font-bold text-[#1B3B2B] hover:underline cursor-pointer"
                    >
                      Daftar di sini
                    </button>
                  </p>
                  <p className="text-center text-[11px] text-[#6C736F]">
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="hover:text-[#1B3B2B] hover:underline cursor-pointer"
                    >
                      admin
                    </button>
                  </p>
                </form>
              ) : (
                <form onSubmit={onRegisterSubmit} className="space-y-3">
                  <div className="relative">
                    <User className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Nama Lengkap"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="Email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                    />
                  </div>

                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showRegisterPassword ? 'text' : 'password'}
                      placeholder="Password"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegisterPassword((prev) => !prev)}
                      aria-label="Tampilkan atau sembunyikan password"
                      className="text-[#6C736F] hover:text-[#18211C] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showRegisterPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Konfirmasi Password"
                      value={registerData.confirmPassword}
                      onChange={(e) =>
                        setRegisterData({ ...registerData, confirmPassword: e.target.value })
                      }
                      className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label="Tampilkan atau sembunyikan konfirmasi password"
                      className="text-[#6C736F] hover:text-[#18211C] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-1 disabled:opacity-60"
                  >
                    <span>{isLoading ? 'Mendaftarkan...' : 'Daftar'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-xs text-[#4B524E] pt-2">
                    Sudah punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage('');
                        onSwitchMode('login');
                      }}
                      className="font-bold text-[#1B3B2B] hover:underline cursor-pointer"
                    >
                      Masuk di sini
                    </button>
                  </p>
                </form>
              )}
            </div>
          </div>

          <BottomMegamendungOrnament className="md:hidden w-full h-28 sm:h-32 z-10 block align-bottom" />
          <LoginCloudCornerWeb className="hidden md:block pointer-events-none w-[48%] lg:w-[44%] max-w-[460px] ml-auto h-auto z-10 align-bottom" />
        </div>
      </div>

      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#FAF4E8] border border-[#DFD0B3] p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h3
                className="text-xl font-bold text-[#1B3B2B]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Lupa Password
              </h3>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="p-1 rounded-lg hover:bg-[#EFE4CE] text-[#18211C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#4B524E] mb-3 leading-relaxed">
              Masukkan alamat email yang terdaftar untuk menerima instruksi reset password.
            </p>
            <form onSubmit={onForgotSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="nama@email.com"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm focus:outline-none focus:border-[#1B3B2B]"
              />
              {forgotMessage && (
                <p className="text-xs text-[#1B3B2B] bg-[#E8F3EC] border border-[#B7D8C2] rounded-xl px-3 py-2">
                  {forgotMessage}
                </p>
              )}
              <button
                type="submit"
                className="w-full h-10 rounded-xl bg-[#1B3B2B] text-[#FAF4E8] text-xs font-semibold hover:bg-[#132B1F] cursor-pointer"
              >
                Kirim Instruksi Reset
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
