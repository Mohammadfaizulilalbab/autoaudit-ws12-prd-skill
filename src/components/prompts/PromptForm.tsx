import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CircleAlert, History, Save } from 'lucide-react';
import type { SavedPrompt } from '../../types';
import { MAX_PROMPT_CONTENT, MAX_PROMPT_NAME, validatePromptForm } from '../../utils/validation';
import { Button } from '../common/Button';
import { useSingleSubmit } from '../common/useSingleSubmit';

interface PromptFormProps {
  prompt: SavedPrompt;
  /** Kolom kiri (info prompt dan panel pemakaian audit). */
  aside: ReactNode;
  /** Mengembalikan true bila tersimpan (atau tidak ada perubahan), false bila penyimpanan gagal. */
  onSave: (name: string, content: string) => boolean;
  onCancel: () => void;
}

const numberFormat = new Intl.NumberFormat('id-ID');

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error">
      <CircleAlert size={16} aria-hidden="true" />
      {message}
    </p>
  );
}

/** Form Edit Saved Prompt dua kolom (ACUAN-TAMPILAN 4.4). */
export function PromptForm({ prompt, aside, onSave, onCancel }: PromptFormProps) {
  const [name, setName] = useState(prompt.name);
  const [content, setContent] = useState(prompt.content);
  // Validasi berjalan saat Simpan ditekan, lalu diperbarui setiap kali field berubah (INTERACTION-SPEC 5.3).
  const [submitted, setSubmitted] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const errors = submitted ? validatePromptForm(name, content) : {};
  const { busy, run } = useSingleSubmit(() => onSave(name, content));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validatePromptForm(name, content);
    if (found.name) return nameRef.current?.focus();
    if (found.content) return contentRef.current?.focus();
    run();
  };

  const describedBy = (...ids: (string | false)[]) => ids.filter(Boolean).join(' ') || undefined;

  return (
    <form className="edit-layout" onSubmit={submit} noValidate>
      <div className="edit-aside">{aside}</div>

      <div className="edit-main">
        <div className="edit-toolbar">
          <div className="field name-field">
            <label className="field-label" htmlFor="prompt-name">
              Nama prompt <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              id="prompt-name"
              ref={nameRef}
              className={`name-input ${errors.name ? 'has-error' : ''}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy(!!errors.name && 'prompt-name-error', 'prompt-name-count')}
            />
            <div className="field-meta">
              <FieldError id="prompt-name-error" message={errors.name} />
              <span id="prompt-name-count" className="char-count">
                {name.length}/{MAX_PROMPT_NAME}
              </span>
            </div>
          </div>
          <div className="edit-buttons">
            <Button variant="danger" onClick={onCancel}>
              Batal
            </Button>
            <Link className="btn btn-secondary" to={`/riwayat/prompt/${prompt.id}`}>
              <History size={16} aria-hidden="true" />
              Riwayat
            </Link>
            <Button variant="dark" type="submit" disabled={busy} icon={<Save size={16} aria-hidden="true" />}>
              Simpan Perubahan
            </Button>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="prompt-content">
            Isi prompt <span className="required" aria-hidden="true">*</span>
          </label>
          <textarea
            id="prompt-content"
            ref={contentRef}
            className={`textarea prompt-textarea ${errors.content ? 'has-error' : ''}`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            aria-invalid={!!errors.content}
            aria-describedby={describedBy(!!errors.content && 'prompt-content-error', 'prompt-content-count')}
          />
          <div className="field-meta">
            <FieldError id="prompt-content-error" message={errors.content} />
            <span id="prompt-content-count" className="char-count">
              {numberFormat.format(content.length)}/{numberFormat.format(MAX_PROMPT_CONTENT)}
            </span>
          </div>
        </div>
      </div>
    </form>
  );
}
