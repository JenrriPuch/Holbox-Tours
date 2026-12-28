'use client';

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Server,
} from 'lucide-react';

const HEALTH_URL = 'http://localhost:3001/api/health';

interface HealthResponse {
  status: string;
  message: string;
}

type ConnectionState =
  | { status: 'loading' }
  | { status: 'success'; data: HealthResponse }
  | { status: 'error'; error: string };

export function HealthCheckCard() {
  const [connection, setConnection] = useState<ConnectionState>({
    status: 'loading',
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function checkBackend() {
      try {
        const response = await fetch(HEALTH_URL, {
          cache: 'no-store',
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`El servidor respondió con estado ${response.status}`);
        }

        const data: HealthResponse = await response.json();
        setConnection({ status: 'success', data });
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'No se pudo establecer conexión con el backend.';
        setConnection({ status: 'error', error: message });
      }
    }

    void checkBackend();

    return () => {
      controller.abort();
    };
  }, [attempt]);

  const handleRetry = () => {
    setConnection({ status: 'loading' });
    setAttempt((prev) => prev + 1);
  };

  const isLoading = connection.status === 'loading';
  const isSuccess = connection.status === 'success';
  const isError = connection.status === 'error';

  return (
    <section
      aria-live="polite"
      className={`rounded-2xl border p-6 shadow-sm transition-colors sm:p-8 ${
        isSuccess
          ? 'border-emerald-200 bg-emerald-50/70'
          : isError
            ? 'border-rose-200 bg-rose-50/70'
            : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
              isSuccess
                ? 'bg-emerald-100 text-emerald-700'
                : isError
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            {isLoading && <Loader2 className="h-6 w-6 animate-spin" />}
            {isSuccess && <CheckCircle2 className="h-6 w-6" />}
            {isError && <AlertCircle className="h-6 w-6" />}
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <Server className="h-4 w-4" />
                Estado de conexión con NestJS
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isSuccess
                    ? 'bg-emerald-600 text-white'
                    : isError
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                }`}
              >
                {isLoading && 'Verificando...'}
                {isSuccess && 'Conectado'}
                {isError && 'Sin conexión'}
              </span>
            </div>

            {isLoading && (
              <p className="text-sm text-slate-600">
                Consultando <code className="font-mono text-xs">{HEALTH_URL}</code>...
              </p>
            )}

            {isSuccess && (
              <div className="space-y-2">
                <p className="text-base font-semibold text-emerald-900">
                  {connection.data.message}
                </p>
                <p className="text-xs text-emerald-800/80">
                  Respuesta de{' '}
                  <code className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono">
                    GET {HEALTH_URL}
                  </code>
                  : <code className="font-mono">status: &quot;{connection.data.status}&quot;</code>
                </p>
              </div>
            )}

            {isError && (
              <div className="space-y-1.5">
                <p className="text-base font-semibold text-rose-900">
                  No fue posible conectar con el backend en el puerto 3001
                </p>
                <p className="text-sm text-rose-800/90">
                  Detalle: <code className="font-mono text-xs">{connection.error}</code>
                </p>
                <p className="text-xs text-rose-800/80">
                  Verifica que NestJS esté ejecutándose en{' '}
                  <code className="rounded bg-rose-100 px-1.5 py-0.5 font-mono">
                    {HEALTH_URL}
                  </code>{' '}
                  con CORS habilitado para <code className="font-mono">http://localhost:3000</code>.
                </p>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleRetry}
          disabled={isLoading}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Reintentar
        </button>
      </div>
    </section>
  );
}
