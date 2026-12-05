import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import { auditsForPrompt, clientName } from '../store/selectors';
import { savePrompt } from '../store/actions';
import { useToast } from '../components/common/Toast';
import { StatusBadge } from '../components/common/StatusBadge';
import { Page } from '../components/layout/Page';
import { PromptForm } from '../components/prompts/PromptForm';
import { UsagePanel } from '../components/prompts/UsagePanel';
import { formatDateTime } from '../utils/format';
import { NO_CHANGE_MESSAGE, promptSavedMessage } from '../utils/messages';
import { NotFound } from './NotFound';

/** PAGE-04 Edit Saved Prompt. */
export function PromptEditPage() {
  const { promptId } = useParams();
  const { data, commit } = useStore();
  const toast = useToast();
  const navigate = useNavigate();

  const prompt = data.prompts.find((p) => p.id === promptId);
  if (!prompt) return <NotFound section="Saved Prompt" listPath="/prompts" />;
  const audits = auditsForPrompt(data, prompt.id);

  const save = (name: string, content: string): boolean => {
    const next = savePrompt(data, prompt.id, { name, content }, new Date().toISOString());
    if (!next) {
      toast('info', NO_CHANGE_MESSAGE);
      return true;
    }
    if (!commit(next)) return false;
    toast('success', promptSavedMessage(audits));
    return true;
  };

  const info = (
    <>
      <dl className="info-list">
        <div>
          <dt>ID prompt</dt>
          <dd className="mono">{prompt.id}</dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{clientName(data, prompt.clientId)}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <StatusBadge status="Active" />
          </dd>
        </div>
      </dl>
      <p className="text-meta">
        Terakhir diubah {formatDateTime(prompt.updatedAt)} oleh {prompt.updatedBy}
      </p>
      <UsagePanel audits={audits} />
    </>
  );

  return (
    <Page title="Edit Saved Prompt" crumbs={[{ label: 'Saved Prompt', to: '/prompts' }, { label: `${prompt.id} ${prompt.name}` }]}>
      {/* key: form diisi ulang dari data tersimpan setelah simpan atau pengembalian berhasil */}
      <PromptForm key={`${prompt.id}-${prompt.updatedAt}`} prompt={prompt} aside={info} onSave={save} onCancel={() => navigate('/prompts')} />
    </Page>
  );
}
