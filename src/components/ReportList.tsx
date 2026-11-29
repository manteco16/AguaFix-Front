import { useEffect, useState } from 'react';

import { getReports } from '../api';
import type { Report, Severity } from '../types';

interface ReportListProps {
  refreshKey: number;
}

const severityLabels: Record<Severity, string> = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
};

export function ReportList({ refreshKey }: ReportListProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadReports() {
    setLoading(true);
    setError('');

    try {
      setReports(await getReports());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudieron cargar los reportes',
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadReports();
  }, [refreshKey]);

  return (
    <section className="panel">
      <div className="panel-heading with-action">
        <div>
          <h2>Reportes de fugas</h2>
          <p>Últimos reportes enviados por la ciudadanía.</p>
        </div>
        <button
          type="button"
          className="secondary"
          onClick={() => void loadReports()}
          disabled={loading}
        >
          Actualizar
        </button>
      </div>

      {loading && (
        <p className="muted" role="status">
          Cargando reportes...
        </p>
      )}
      {error && (
        <p className="alert error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && reports.length === 0 && (
        <p className="muted">
          Todavía no hay reportes. Crea el primero desde “Nuevo reporte”.
        </p>
      )}

      <div className="report-grid">
        {reports.map((report) => (
          <article className="report-card" key={report.id}>
            {report.photoUrl ? (
              <img
                src={report.photoUrl}
                alt={`Fuga reportada en ${report.address}`}
                loading="lazy"
              />
            ) : (
              <div className="no-photo">Sin foto</div>
            )}

            <div className="report-body">
              <div className="report-title">
                <h3>{report.address}</h3>
                <span className={`badge ${report.severity}`}>
                  {severityLabels[report.severity]}
                </span>
              </div>

              <p>{report.description}</p>

              <p className="meta">
                Tel. {report.reporterPhone} ·{' '}
                {new Date(report.createdAt).toLocaleString('es-MX')}
              </p>

              <span
                className={
                  report.isResolved ? 'status resolved' : 'status pending'
                }
              >
                {report.isResolved ? 'Resuelto' : 'Pendiente'}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
