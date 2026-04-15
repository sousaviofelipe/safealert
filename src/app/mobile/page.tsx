"use client";

import { useState } from "react";

type AlertStatus = "safe" | "moderate" | "critical";

export default function MobilePage() {
  const [status, setStatus] = useState<AlertStatus>("safe");

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0A0F1E" }}
    >
      {/* Barra de simulação — apenas para demonstração */}
      <div className="flex gap-2 p-4 justify-center">
        <button
          onClick={() => setStatus("safe")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            status === "safe"
              ? "bg-[#00C48C] text-white"
              : "bg-white/10 text-white/50"
          }`}
        >
          Seguro
        </button>
        <button
          onClick={() => setStatus("moderate")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            status === "moderate"
              ? "bg-[#FFB800] text-black"
              : "bg-white/10 text-white/50"
          }`}
        >
          Moderado
        </button>
        <button
          onClick={() => setStatus("critical")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            status === "critical"
              ? "bg-[#FF3B30] text-white"
              : "bg-white/10 text-white/50"
          }`}
        >
          Crítico
        </button>
      </div>

      {/* Conteúdo da tela */}
      <div className="flex-1 flex items-center justify-center px-6">
        {status === "safe" && <SafeScreen />}
        {status === "moderate" && <ModerateAlert />}
        {status === "critical" && <CriticalAlert />}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────
   TELA SEGURA
─────────────────────────────────────────── */
function SafeScreen() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div
        className="w-32 h-32 rounded-full flex items-center justify-center"
        style={{ backgroundColor: "#00C48C22" }}
      >
        <span className="text-6xl">🛡️</span>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-[#00C48C]">Você está segura</h1>
        <p className="text-white/50 text-sm mt-2">Nenhuma ameaça detectada</p>
        <p className="text-white/30 text-xs mt-1">
          Última atualização: agora mesmo
        </p>
      </div>

      <PanicButton />
    </div>
  );
}

/* ───────────────────────────────────────────
   TELA ALERTA MODERADO
─────────────────────────────────────────── */
function ModerateAlert() {
  return (
    <div className="flex flex-col items-center gap-6 text-center w-full max-w-sm">
      <div
        className="w-32 h-32 rounded-full flex items-center justify-center"
        style={{ backgroundColor: "#FFB80022" }}
      >
        <span className="text-6xl">⚠️</span>
      </div>

      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB800]">
          Nível de risco
        </span>
        <h1 className="text-3xl font-bold text-[#FFB800] mt-1">Moderado</h1>
      </div>

      <div
        className="w-full rounded-2xl p-4 flex flex-col gap-3"
        style={{ backgroundColor: "#ffffff0D" }}
      >
        <InfoRow label="Distância" value="320 metros" />
        <InfoRow label="Direção" value="Nordeste" />
        <InfoRow label="Deslocando-se" value="Em sua direção" />
      </div>

      <div
        className="w-full rounded-2xl p-4"
        style={{ backgroundColor: "#FFB80022" }}
      >
        <p className="text-sm text-[#FFB800] font-medium">📍 Instrução</p>
        <p className="text-white text-sm mt-1">
          Mova-se para a direção <strong>Sul</strong>. Procure um local
          movimentado ou entre em contato com a polícia.
        </p>
      </div>

      <PanicButton />
    </div>
  );
}

/* ───────────────────────────────────────────
   TELA ALERTA CRÍTICO
─────────────────────────────────────────── */
function CriticalAlert() {
  return (
    <div className="flex flex-col items-center gap-6 text-center w-full max-w-sm">
      <div
        className="w-32 h-32 rounded-full flex items-center justify-center animate-pulse"
        style={{ backgroundColor: "#FF3B3022" }}
      >
        <span className="text-6xl">🚨</span>
      </div>

      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#FF3B30]">
          Nível de risco
        </span>
        <h1 className="text-3xl font-bold text-[#FF3B30] mt-1">Crítico</h1>
      </div>

      <div
        className="w-full rounded-2xl p-4 flex flex-col gap-3"
        style={{ backgroundColor: "#ffffff0D" }}
      >
        <InfoRow label="Distância" value="80 metros" highlight />
        <InfoRow label="Direção" value="Norte" highlight />
        <InfoRow
          label="Deslocando-se"
          value="Rapidamente em sua direção"
          highlight
        />
      </div>

      <div
        className="w-full rounded-2xl p-4"
        style={{ backgroundColor: "#FF3B3022" }}
      >
        <p className="text-sm text-[#FF3B30] font-bold">🚨 ATENÇÃO</p>
        <p className="text-white text-sm mt-1">
          Afaste-se imediatamente para o <strong>Sul</strong>. Ligue para o{" "}
          <strong>190</strong> agora.
        </p>
      </div>

      <PanicButton critical />
    </div>
  );
}

/* ───────────────────────────────────────────
   COMPONENTES REUTILIZÁVEIS
─────────────────────────────────────────── */
function InfoRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-white/50 text-sm">{label}</span>
      <span
        className={`text-sm font-semibold ${highlight ? "text-[#FF3B30]" : "text-white"}`}
      >
        {value}
      </span>
    </div>
  );
}

function PanicButton({ critical = false }: { critical?: boolean }) {
  return (
    <button
      className={`w-full py-4 rounded-2xl font-bold text-white text-lg transition-all active:scale-95 ${
        critical
          ? "bg-[#FF3B30] shadow-lg shadow-red-900"
          : "bg-white/10 border border-white/20"
      }`}
    >
      🆘 Botão de Pânico
    </button>
  );
}
