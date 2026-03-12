'use client';

import { ArrowUpRight, Wallet, TrendingUp, Activity, Play, Square, Clock, Filter, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#242424] p-5 rounded-2xl border border-slate-200 dark:border-[#FF6B00]/20 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Precio BTC/USDT</p>
            <TrendingUp className="text-[#FF6B00] size-5" />
          </div>
          <p className="text-2xl font-bold">$88,967.10</p>
          <p className="text-[#28A745] text-sm font-medium flex items-center gap-1 mt-1">
            <ArrowUpRight className="size-4" /> +1.24%
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-[#242424] p-5 rounded-2xl border border-slate-200 dark:border-[#FF6B00]/20 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Balance Total</p>
            <Wallet className="text-slate-400 size-5" />
          </div>
          <p className="text-2xl font-bold">12,450.00 U</p>
          <p className="text-slate-400 text-sm font-medium mt-1">USDT Disponible</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-[#242424] p-5 rounded-2xl border border-slate-200 dark:border-[#FF6B00]/20 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">PNL Diario</p>
            <Activity className="text-slate-400 size-5" />
          </div>
          <p className="text-2xl font-bold text-[#28A745]">+340.50 U</p>
          <p className="text-slate-400 text-sm font-medium mt-1">+2.8% hoy</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-[#242424] p-5 rounded-2xl border border-slate-200 dark:border-[#FF6B00]/20 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Estado del Bot</p>
            <div className="size-2 rounded-full bg-[#28A745] animate-pulse" />
          </div>
          <p className="text-2xl font-bold">Activo</p>
          <p className="text-[#FF6B00] text-sm font-medium mt-1">Win Rate: 68%</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Filters Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-[#242424] p-6 rounded-2xl border border-slate-200 dark:border-[#FF6B00]/20 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Filter className="text-[#FF6B00] size-5" />
                Filtros Supertrend
              </h2>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Estado Actual</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#28A745]/10 border border-[#28A745]/20">
                <div className="flex items-center gap-3">
                  <Clock className="text-[#28A745] size-5" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Supertrend 15min</p>
                    <p className="text-base font-bold text-[#28A745] dark:text-[#28A745]">ALCISTA</p>
                  </div>
                </div>
                <ArrowUpRight className="text-[#28A745] size-5" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[#28A745]/10 border border-[#28A745]/20">
                <div className="flex items-center gap-3">
                  <Activity className="text-[#28A745] size-5" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Supertrend 60min</p>
                    <p className="text-base font-bold text-[#28A745] dark:text-[#28A745]">ALCISTA</p>
                  </div>
                </div>
                <ArrowUpRight className="text-[#28A745] size-5" />
              </div>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="bg-white dark:bg-[#242424] p-4 rounded-2xl border border-slate-200 dark:border-[#FF6B00]/20 shadow-sm h-64 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#1A1A1A] dark:to-[#242424] opacity-50" />
            <div className="relative z-10 flex flex-col items-center gap-2 text-slate-400">
              <Activity className="size-8" />
              <p className="text-sm font-medium">Visualización de Gráfico Integrada</p>
            </div>
          </div>
        </div>

        {/* Execution Controls */}
        <div className="bg-white dark:bg-[#242424] p-6 rounded-2xl border border-slate-200 dark:border-[#FF6B00]/20 shadow-sm flex flex-col gap-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Play className="text-[#FF6B00] size-5" />
            Ejecución
          </h2>
          
          <div className="space-y-3">
            <button className="w-full py-4 bg-[#FF6B00] text-white font-bold rounded-xl shadow-lg shadow-[#FF6B00]/30 hover:bg-[#FF6B00]/90 transition-all flex items-center justify-center gap-2">
              <Play className="size-5" fill="currentColor" />
              INICIAR ESTRATEGIA
            </button>
            <button className="w-full py-4 bg-slate-100 dark:bg-[#333333] text-slate-700 dark:text-slate-100 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-[#553c2e] transition-all flex items-center justify-center gap-2 border border-slate-200 dark:border-[#FF6B00]/20">
              <Square className="size-5" fill="currentColor" />
              DETENER BOT
            </button>
          </div>

          <div className="flex-1 flex flex-col gap-4 mt-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-[#333333] pb-2">
              <span>Parámetros</span>
              <Settings className="size-4" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500 dark:text-slate-400">Par:</span>
                <span className="text-sm font-semibold">BTC/USDT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500 dark:text-slate-400">Apalancamiento:</span>
                <span className="text-sm font-semibold">10x</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500 dark:text-slate-400">Orden Inicial:</span>
                <span className="text-sm font-semibold">500.00 U</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500 dark:text-slate-400">Stop Loss:</span>
                <span className="text-sm font-semibold text-[#DC3545]">2.5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
