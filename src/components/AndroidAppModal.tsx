/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Smartphone, Download, CheckCircle2, ShieldCheck, Zap, WifiOff, Globe, X, Share2, PlusSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AndroidAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: 'fr' | 'en';
}

export const AndroidAppModal: React.FC<AndroidAppModalProps> = ({ isOpen, onClose, language = 'fr' }) => {
  const isFr = language === 'fr';
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert(isFr 
        ? "Pour installer sur Android : Ouvrez le menu de Chrome (3 points en haut à droite) et sélectionnez 'Ajouter à l'écran d'accueil' ou 'Installer l'application'."
        : "To install on Android: Open Chrome menu (3 dots top right) and select 'Add to Home screen' or 'Install app'.");
      return;
    }

    setInstalling(true);
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
    setInstalling(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg overflow-hidden bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  {isFr ? "Convertir en Application Android" : "Android App Conversion & PWA"}
                </h3>
                <p className="text-xs text-slate-400">
                  {isFr ? "Installez l'application nativement sur votre appareil Android" : "Install natively on your Android phone or tablet"}
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Status card */}
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${isInstalled ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                <div>
                  <div className="text-sm font-medium">
                    {isInstalled 
                      ? (isFr ? "Application Android Installée" : "Android App Installed")
                      : (isFr ? "Prêt pour l'installation PWA / Android" : "Ready for Android / PWA Install")}
                  </div>
                  <div className="text-xs text-slate-400">
                    {isInstalled 
                      ? (isFr ? "Fonctionne en mode application autonome" : "Running in standalone app mode")
                      : (isFr ? "Expérience plein écran hors ligne sans barre de navigateur" : "Fullscreen offline-capable native experience")}
                  </div>
                </div>
              </div>
              {isInstalled && (
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              )}
            </div>

            {/* Features list */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-800/30 rounded-xl border border-slate-800 flex items-start space-x-3">
                <WifiOff className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-200">
                    {isFr ? "Mode Hors-Ligne" : "Offline Ready"}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {isFr ? "Cache intelligent Service Worker" : "Service Worker cache"}
                  </div>
                </div>
              </div>
              <div className="p-3 bg-slate-800/30 rounded-xl border border-slate-800 flex items-start space-x-3">
                <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-200">
                    {isFr ? "Performance Native" : "Native Speed"}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {isFr ? "Accélération GPU & React 19" : "GPU accelerated UI"}
                  </div>
                </div>
              </div>
            </div>

            {/* Installation Instructions */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {isFr ? "Instructions d'installation Android" : "Android Installation Steps"}
              </h4>
              <ol className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start space-x-2">
                  <span className="flex items-center justify-center w-5 h-5 bg-sky-500/20 text-sky-400 rounded-full font-bold text-[10px] shrink-0">1</span>
                  <span>{isFr ? "Ouvrez cette application dans le navigateur Google Chrome sur votre appareil Android." : "Open this web app in Google Chrome on your Android device."}</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex items-center justify-center w-5 h-5 bg-sky-500/20 text-sky-400 rounded-full font-bold text-[10px] shrink-0">2</span>
                  <span>{isFr ? "Appuyez sur le menu (les 3 points verticaux ⁝ en haut à droite de Chrome)." : "Tap the Chrome menu (3 vertical dots ⁝ in the top right corner)."}</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex items-center justify-center w-5 h-5 bg-sky-500/20 text-sky-400 rounded-full font-bold text-[10px] shrink-0">3</span>
                  <span>{isFr ? "Sélectionnez 'Ajouter à l'écran d'accueil' ou 'Installer l'application'." : "Select 'Add to Home screen' or 'Install app'."}</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end px-6 py-4 bg-slate-900/80 border-t border-slate-800 space-x-3">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white transition"
            >
              {isFr ? "Fermer" : "Close"}
            </button>
            <button 
              onClick={handleInstallClick}
              disabled={installing}
              className="flex items-center space-x-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-xl shadow-lg shadow-emerald-600/20 transition disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>
                {isInstalled 
                  ? (isFr ? "Réinstaller l'application" : "Reinstall App") 
                  : (isFr ? "Installer sur Android" : "Install Android App")}
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
