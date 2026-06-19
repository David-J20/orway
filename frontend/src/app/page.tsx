import { HealthBadge } from "@/components/HealthBadge";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 px-6">
      <div className="text-center space-y-4">
        <p className="uppercase tracking-[0.4em] text-xs text-orway-accent">
          Jiménez Chacón
        </p>
        <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight">
          ORWAY <span className="text-orway-accent">LAB</span>
        </h1>
        <p className="max-w-xl text-sm sm:text-base text-orway-glow/70">
          Iluminando el camino de la identidad visual mediante tecnología,
          inteligencia artificial y producción bajo demanda.
        </p>
      </div>

      <HealthBadge />
    </main>
  );
}
