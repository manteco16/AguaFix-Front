import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  useState,
} from 'react';

import { createReport } from '../api';
import type { Severity } from '../types';

const MAX_PHOTO_SIZE_BYTES = 8 * 1024 * 1024;

interface ReportFormProps {
  onCreated: () => void;
}

export function ReportForm({ onCreated }: ReportFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<Severity>('medium');
  const [reporterPhone, setReporterPhone] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    setError('');

    if (file && !file.type.startsWith('image/')) {
      event.target.value = '';
      setPhoto(null);
      setPreview('');
      setError('Selecciona un archivo de imagen válido.');
      return;
    }

    if (file && file.size > MAX_PHOTO_SIZE_BYTES) {
      event.target.value = '';
      setPhoto(null);
      setPreview('');
      setError('La foto debe pesar menos de 8 MB.');
      return;
    }

    setPhoto(file);
    setPreview(file ? URL.createObjectURL(file) : '');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!photo) {
      setError('Selecciona una foto de la fuga.');
      return;
    }

    const formData = new FormData();
    formData.append('address', address);
    formData.append('description', description);
    formData.append('severity', severity);
    formData.append('reporterPhone', reporterPhone);
    formData.append('photo', photo);

    setLoading(true);

    try {
      await createReport(formData);
      setSuccess('Reporte creado correctamente. ¡Gracias!');
      formRef.current?.reset();
      setAddress('');
      setDescription('');
      setSeverity('medium');
      setReporterPhone('');
      setPhoto(null);
      setPreview('');

      window.setTimeout(onCreated, 700);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo crear el reporte',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Nuevo reporte de fuga</h2>
        <p>La foto se sube a AWS S3 y se envía un correo de notificación.</p>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="form report-form"
        aria-busy={loading}
      >
        <label>
          Dirección
          <input
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Calle, número y colonia"
            required
          />
        </label>

        <label>
          Descripción
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe la fuga y cualquier detalle útil"
            rows={4}
            required
          />
        </label>

        <div className="form-row">
          <label>
            Severidad
            <select
              value={severity}
              onChange={(event) =>
                setSeverity(event.target.value as Severity)
              }
            >
              <option value="low">Baja</option>
              <option value="medium">Media</option>
              <option value="high">Alta</option>
            </select>
          </label>

          <label>
            Teléfono de contacto
            <input
              type="tel"
              value={reporterPhone}
              onChange={(event) => setReporterPhone(event.target.value)}
              placeholder="5551234567"
              required
            />
          </label>
        </div>

        <label>
          Foto de la fuga (máximo 8 MB)
          <input
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            required
          />
        </label>

        {preview && (
          <img
            src={preview}
            alt="Vista previa de la fuga"
            className="preview"
          />
        )}

        {error && (
          <p className="alert error" role="alert">
            {error}
          </p>
        )}
        {success && (
          <p className="alert success" role="status">
            {success}
          </p>
        )}

        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Enviando reporte...' : 'Enviar reporte'}
        </button>
      </form>
    </section>
  );
}
