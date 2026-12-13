import { useEffect, useState } from 'react';
import type {
  BootstrapData,
  CacheStats,
  FollowUpPromptPreset,
  FollowUpPromptScope,
  ModelListResult,
  ProviderProbe,
  Settings,
  SavedView,
  SyncStatus,
} from '../../shared/types.js';
import { rpc } from '../api.js';
import { splitFilter, filterQuery, userViews, writeLocal } from './reading-state.js';
import { defaultFollowUpPrompts } from './follow-up-defaults.js';
import { setSidebarEntries } from '../sidebar-prefs.js';
import { formatBytes, type Translate } from '../i18n.js';
import { DisclosureTitle, Dialog, Icon, message } from './ui.js';
import type { Mailbox } from './mailbox.js';

interface Props {
  boot: BootstrapData;
  knownLists?: string[];
  box: Mailbox;
  t: Translate;
  close: () => void;
}
export function Preferences({
  boot,
  knownLists = boot.knownLists,
  box,
  t,
  close,
}: Props) {
  const [draft, setDraft] = useState(box.settings);
  const [tab, setTab] = useState<'archives' | 'interface' | 'reading' | 'prompts' | 'network' | 'storage'>('archives');
  const [name, setName] = useState('');
  const [chosenArchive, setChosenArchive] = useState('');
  const candidates = knownLists.filter((id) => !draft.watchedLists.includes(id) &&
    id.toLowerCase().includes(name.trim().toLowerCase()));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [probe, setProbe] = useState('');
  const [probing, setProbing] = useState(false);
  const [models, setModels] = useState<ModelListResult>();
  const [cache, setCache] = useState<CacheStats>();
  const [clearing, setClearing] = useState<'ai' | 'mails' | 'all'>();
  const [openingDir, setOpeningDir] = useState(false);
  const [prompts, setPrompts] = useState<FollowUpPromptPreset[]>(() =>
    (box.settings.followUpPrompts ?? defaultFollowUpPrompts(t)).map((prompt) => ({ ...prompt })),
  );
  const [newPromptScope, setNewPromptScope] = useState<FollowUpPromptScope>('mail');
  const [newPromptText, setNewPromptText] = useState('');
  const scopeLabels: Record<FollowUpPromptScope, [string, string]> = {
    mail: ['通用邮件', 'Mail'],
    patch: ['补丁邮件', 'Patch'],
    discuss: ['讨论邮件', 'Discussion'],
    series: ['补丁系列', 'Patch series'],
    thread: ['讨论串', 'Thread'],
    file: ['代码文件', 'File'],
  };
  const scopeOrder: FollowUpPromptScope[] = ['mail', 'patch', 'discuss', 'series', 'thread', 'file'];
  const modelSelect = (
    provider: string,
    model: string,
    onChange: (provider: string, model: string) => void,
  ) => {
    const grouped: Array<{ provider: string; providerName: string; items: NonNullable<typeof models>['models'] }> = [];
    for (const item of models?.models ?? []) {
      let group = grouped.find((entry) => entry.provider === item.provider);
      if (group === undefined) {
        group = { provider: item.provider, providerName: item.providerName, items: [] };
        grouped.push(group);
      }
      group.items.push(item);
    }
    return (
      <select
        value={JSON.stringify([provider, model])}
        onChange={(e) => {
          const [nextProvider, nextModel] = JSON.parse(e.target.value);
          onChange(nextProvider, nextModel);
        }}
      >
        <option value={'["",""]'}>
          {t('DSH 默认模型', 'DSH default') +
            (models?.defaultSelection ? ' · ' + models.defaultSelection.model : '')}
        </option>
        {model && !models?.models.some((item) => item.provider === provider && item.id === model) && (
          <option value={JSON.stringify([provider, model])}>{model}</option>
        )}
        {grouped.length === 0
          ? (models?.models ?? []).map((item) => (
              <option key={item.provider + '/' + item.id} value={JSON.stringify([item.provider, item.id])}>
                {item.name}
              </option>
            ))
          : grouped.map((group) => (
              <optgroup key={group.provider} label={group.providerName || group.provider}>
                {group.items.map((item) => (
                  <option key={item.provider + '/' + item.id} value={JSON.stringify([item.provider, item.id])}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            ))}
      </select>
    );
  };
  useEffect(() => {
    if (tab !== 'reading') return;
    const controller = new AbortController();
    rpc<ModelListResult>('models.list', {}, controller.signal)
      .then((v) => {
        if (!controller.signal.aborted) setModels(v);
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(message(e, t));
      });
    return () => controller.abort();
  }, [tab]);
  useEffect(() => {
    if (tab !== 'storage') return;
    const controller = new AbortController();
    rpc<CacheStats>('cache.stats', {}, controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) setCache(value);
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(message(e, t));
      });
    return () => controller.abort();
  }, [tab]);
  const update = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setDraft((prev) => ({ ...prev, [key]: value }));
  function addNewPrompt() {
    const text = newPromptText.trim();
    if (text === '') return;
    const id = 'custom-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
    setPrompts((prev) => [...prev, { id, scope: newPromptScope, text, visible: true }]);
    setNewPromptText('');
  }
  function add(value: string) {
    const id = value.trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9._+-]*$/.test(id)) {
      setError(t('请填写归档短名，例如 linux-pm。', 'Use an archive name such as linux-pm.'));
      return;
    }
    if (!draft.watchedLists.includes(id)) {
      if (draft.watchedLists.length >= 20) {
        setError(t('最多订阅 20 个归档。', 'Up to 20 subscriptions.'));
        return;
      }
      update('watchedLists', [...draft.watchedLists, id]);
    }
    setName('');
    setChosenArchive('');
    setError('');
  }
  async function save() {
    setBusy(true);
    setError('');
    try {
      const followUpPrompts = prompts
        .map((prompt) => ({ ...prompt, text: prompt.text.trim() }))
        .filter((prompt) => prompt.text !== '');
      const r = await rpc<{ settings: Settings }>('settings.update', {
        settings: { ...draft, followUpPrompts },
      });
      box.applySettings(r.settings);
      setSidebarEntries(r.settings);
      close();
    } catch (e) {
      setError(message(e, t));
    } finally {
      setBusy(false);
    }
  }
  async function testSource(providerId: string) {
    setProbing(true);
    setProbe('');
    try {
      const result = await rpc<{ probe: ProviderProbe }>('providers.probe', { providerId, config: draft });
      setProbe(result.probe.message);
    } catch (e) {
      setProbe(message(e, t));
    } finally {
      setProbing(false);
    }
  }
  async function clearStorage(scope: 'ai' | 'mails' | 'all') {
    const confirmText = scope === 'ai'
      ? t('确定清理 AI 缓存吗？', 'Clear the AI cache?')
      : scope === 'mails'
        ? t('确定清理邮件缓存吗？订阅、收藏、已读状态和保存的视图会保留。', 'Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept.')
        : t('确定清理全部邮件缓存和 AI 缓存吗？订阅、收藏、已读状态和保存的视图会保留。', 'Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.');
    if (!window.confirm(confirmText)) return;
    setClearing(scope);
    setError('');
    try {
      const result = await rpc<{ scope: string; cache: CacheStats; sync: SyncStatus }>('cache.clear', { scope });
      setCache(result.cache);
      if (scope !== 'ai') box.cacheCleared(result.sync);
    } catch (e) {
      setError(message(e, t));
    } finally {
      setClearing(undefined);
    }
  }
  async function openDataDirectory() {
    setOpeningDir(true);
    setError('');
    try {
      await rpc('data.open');
    } catch (e) {
      setError(message(e, t));
    } finally {
      setOpeningDir(false);
    }
  }
  return (
    <Dialog
      title={t('订阅与设置', 'Subscriptions and settings')}
      closeLabel={t('关闭', 'Close')}
      close={close}
    >
      <nav className="kp-dialog-tabs">
        {(
          [
            ['archives', t('订阅', 'Subscriptions')],
            ['interface', t('界面', 'Interface')],
            ['reading', t('阅读', 'Reading')],
            ['prompts', t('追问预设', 'Suggestions')],
            ['network', t('连接', 'Connection')],
            ['storage', t('数据', 'Data')],
          ] as const
        ).map(([id, label]) => (
          <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </nav>
      <div className="kp-form">
        {tab === 'archives' && (
          <>
            <div className="kp-archive-picker">
              <label>
                {t('添加邮件列表', 'Add mailing list')}
                <input
                  value={name}
                  aria-label={t('搜索或输入归档短名', 'Search or enter an archive ID')}
                  placeholder={t('搜索名称，或输入归档短名', 'Search by name or enter an archive ID')}
                  onChange={(event) => { setName(event.target.value); setChosenArchive(''); }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.nativeEvent.isComposing && name.trim()) {
                      event.preventDefault();
                      add(name);
                    }
                  }}
                />
              </label>
              <div className="kp-input-pair">
                <select
                  aria-label={t('可订阅的归档', 'Available archives')}
                  value={chosenArchive}
                  disabled={!candidates.length}
                  onChange={(event) => setChosenArchive(event.target.value)}
                >
                  <option value="" disabled>
                    {candidates.length
                      ? t('选择要添加的归档…', 'Choose an archive to add…')
                      : t('没有匹配的归档', 'No matching archives')}
                  </option>
                  {candidates.map((id) => <option key={id} value={id}>{id}</option>)}
                </select>
                <button onClick={() => add(chosenArchive || name)} disabled={!chosenArchive && !name.trim()}>
                  {t('添加', 'Add')}
                </button>
              </div>
            </div>
            {!draft.watchedLists.length && (
              <p role="alert">{t('至少选择一个归档后可以保存。', 'Select at least one archive to save.')}</p>
            )}
            <ul className="kp-subscriptions">
              {draft.watchedLists.map((list) => (
                <li key={list}>
                  <Icon name="inbox" />
                  <span>{list}</span>
                  <button
                    data-tooltip={t('移除订阅 ', 'Remove ') + list}
                    aria-label={t('移除订阅 ', 'Remove ') + list}
                    onClick={() =>
                      update(
                        'watchedLists',
                        draft.watchedLists.filter((n) => n !== list),
                      )
                    }
                  >
                    <Icon name="close" size={14} />
                  </button>
                </li>
              ))}
            </ul>
            <label>
              {t('自动同步间隔（分钟）', 'Sync interval (minutes)')}
              <input
                type="number"
                min="1"
                max="1440"
                value={draft.syncIntervalMinutes}
                onChange={(e) => update('syncIntervalMinutes', Number(e.target.value))}
              />
            </label>
            <label className="kp-check">
              <input
                type="checkbox"
                checked={draft.autoSync}
                onChange={(e) => update('autoSync', e.target.checked)}
              />
              {t('自动同步订阅归档', 'Sync subscriptions automatically')}
            </label>
          </>
        )}
        {tab === 'reading' && (
          <>
            <div className="kp-settings-group">
              <h4>{t('AI 解读', 'AI analysis')}</h4>
              <label>
                {t('解读模型', 'Analysis model')}
                {modelSelect(draft.aiProvider, draft.aiModel, (aiProvider, aiModel) =>
                  setDraft((v) => ({ ...v, aiProvider, aiModel })),
                )}
              </label>
              <label>
                {t('解读思考强度', 'Analysis reasoning effort')}
                <select
                  value={draft.aiReasoningEffort}
                  onChange={(e) => update('aiReasoningEffort', e.target.value as Settings['aiReasoningEffort'])}
                >
                  <option value="low">{t('低（默认，更快）', 'Low (default, faster)')}</option>
                  <option value="medium">{t('中', 'Medium')}</option>
                  <option value="high">{t('高', 'High')}</option>
                </select>
              </label>
              <label>
                {t('AI 上下文预算', 'AI context budget')}
                <select
                  value={String(draft.aiContextBudget)}
                  onChange={(e) => update('aiContextBudget', Number(e.target.value))}
                >
                  {![8000, 16000, 24000, 48000, 80000, 120000].includes(draft.aiContextBudget) && (
                    <option value={String(draft.aiContextBudget)}>
                      {Math.round(draft.aiContextBudget / 1000)}k tokens
                    </option>
                  )}
                  <option value="8000">8k tokens</option>
                  <option value="16000">16k tokens</option>
                  <option value="24000">24k tokens</option>
                  <option value="48000">48k tokens</option>
                  <option value="80000">80k tokens</option>
                  <option value="120000">120k tokens</option>
                </select>
              </label>
            </div>
            <div className="kp-settings-group">
              <h4>{t('正文与讨论翻译', 'Translation')}</h4>
              <label>
                {t('翻译模型', 'Translation model')}
                {modelSelect(draft.translationProvider, draft.translationModel, (translationProvider, translationModel) =>
                  setDraft((v) => ({ ...v, translationProvider, translationModel })),
                )}
              </label>
              <label>
                {t('翻译思考强度', 'Translation reasoning effort')}
                <select
                  value={draft.translationReasoningEffort}
                  onChange={(e) =>
                    update(
                      'translationReasoningEffort',
                      e.target.value as Settings['translationReasoningEffort'],
                    )
                  }
                >
                  <option value="low">{t('低（默认，更快）', 'Low (default, faster)')}</option>
                  <option value="medium">{t('中', 'Medium')}</option>
                  <option value="high">{t('高', 'High')}</option>
                </select>
              </label>
            </div>
            <div className="kp-settings-group">
              <h4>{t('阅读习惯', 'Reading habits')}</h4>
              <label>
                {t('默认列表显示', 'Default list view')}
                <select
                  value={draft.listMode}
                  onChange={(e) => update('listMode', e.target.value as Settings['listMode'])}
                >
                  <option value="topic">{t('按讨论主题', 'Discussion topic')}</option>
                  <option value="mail">{t('逐封邮件', 'Individual messages')}</option>
                  <option value="patch">{t('只看补丁', 'Patches only')}</option>
                </select>
              </label>
              <label>
                {t('默认代码差异布局', 'Default diff layout')}
                <select
                  value={draft.diffMode}
                  onChange={(e) => update('diffMode', e.target.value as Settings['diffMode'])}
                >
                  <option value="unified">{t('单列差异', 'Unified diff')}</option>
                  <option value="split">{t('双列对照', 'Side-by-side diff')}</option>
                </select>
              </label>
              <label>
                {t('每次加载邮件数', 'Messages per page')}
                <input
                  type="number"
                  min="20"
                  max="200"
                  value={draft.pageSize}
                  onChange={(e) => update('pageSize', Number(e.target.value))}
                />
              </label>
              <label className="kp-check">
                <input
                  type="checkbox"
                  checked={draft.markReadOnOpen}
                  onChange={(e) => update('markReadOnOpen', e.target.checked)}
                />
                {t('打开邮件后自动标记已读', 'Mark messages as read when opened')}
              </label>
            </div>
            <label className="kp-check">
              <input
                type="checkbox"
                checked={draft.hideBots}
                onChange={(e) => update('hideBots', e.target.checked)}
              />
              {t('隐藏自动测试邮件', 'Hide automated reports')}
            </label>
            <label className="kp-check">
              <input
                type="checkbox"
                checked={draft.loadRemoteImages}
                onChange={(e) => update('loadRemoteImages', e.target.checked)}
              />
              {t('显示邮件里的远程图片', 'Load remote images in mail')}
            </label>
            <div className="kp-settings-group">
              <h4>{t('自动翻译与解读', 'Auto translate and analysis')}</h4>
              <label className="kp-check">
                <input
                  type="checkbox"
                  checked={draft.autoTranslate}
                  onChange={(e) => update('autoTranslate', e.target.checked)}
                />
                {t('允许开启自动翻译', 'Enable automatic translation')}
              </label>
              {draft.autoTranslate && (
                <>
                  <label className="kp-check">
                    <input
                      type="checkbox"
                      checked={draft.autoTranslateLetter}
                      onChange={(e) => update('autoTranslateLetter', e.target.checked)}
                    />
                    {t('邮件正文页自动翻译', 'Translate the letter page automatically')}
                  </label>
                  <label className="kp-check">
                    <input
                      type="checkbox"
                      checked={draft.autoTranslateThread}
                      onChange={(e) => update('autoTranslateThread', e.target.checked)}
                    />
                    {t('讨论页自动翻译', 'Translate the discussion page automatically')}
                  </label>
                </>
              )}
              <label className="kp-check">
                <input
                  type="checkbox"
                  checked={draft.autoAiAnalysis}
                  onChange={(e) => update('autoAiAnalysis', e.target.checked)}
                />
                {t('自动 AI 解读（面板常驻并自动生成）', 'Automatic AI analysis (panel stays open and runs automatically)')}
              </label>
              <p className="kp-muted">
                {t(
                  '两项默认关闭；只有勾选的页面会自动触发翻译。',
                  'Both are off by default; only selected pages trigger translation automatically.',
                )}
              </p>
            </div>
          </>
        )}
        {tab === 'interface' && (
          <>
            <label>
              {t('界面语言', 'Interface language')}
              <select
                value={draft.locale}
                onChange={(e) => update('locale', e.target.value as Settings['locale'])}
              >
                <option value="auto">{t('跟随 DSH', 'Follow DSH')}</option>
                <option value="zh">简体中文</option>
                <option value="en">English</option>
              </select>
            </label>
            <label>
              {t('译文与解读语言', 'Translation and explanation language')}
              <select
                value={draft.aiLanguage}
                onChange={(e) => update('aiLanguage', e.target.value as Settings['aiLanguage'])}
              >
                <option value="auto">{t('跟随界面', 'Match interface')}</option>
                <option value="zh">简体中文</option>
                <option value="en">English</option>
              </select>
            </label>
            <div className="kp-settings-group">
              <h4>{t('侧边栏入口', 'Sidebar entries')}</h4>
              <label className="kp-check">
                <input
                  type="checkbox"
                  checked={draft.showLeftEntry}
                  disabled={draft.showLeftEntry && !draft.showRightEntry}
                  onChange={(e) => update('showLeftEntry', e.target.checked)}
                />
                {t('显示左侧栏入口', 'Show left sidebar entry')}
              </label>
              <label className="kp-check">
                <input
                  type="checkbox"
                  checked={draft.showRightEntry}
                  disabled={draft.showRightEntry && !draft.showLeftEntry}
                  onChange={(e) => update('showRightEntry', e.target.checked)}
                />
                {t('显示右侧栏入口', 'Show right sidebar entry')}
              </label>
              <p className="kp-muted">
                {t(
                  '至少保留一个侧边栏入口，避免隐藏后无法打开插件界面。',
                  'Keep at least one sidebar entry so the plugin UI stays reachable.',
                )}
              </p>
            </div>
          </>
        )}
        {tab === 'network' && (
          <>
            <ul className="kp-source-status">
              {box.settings.watchedLists.map((list) => {
                const cursor = box.status.cursors[list];
                return (
                  <li key={list}>
                    <b>{list}</b> <span>{cursor?.providerId ?? t('尚未同步', 'Not synced')}</span>
                    <small>
                      {box.scopeErrors[list] ||
                        (cursor?.updatedAt
                          ? t('最近成功 ', 'Last success ') + new Date(cursor.updatedAt).toLocaleString()
                          : t('暂无成功记录', 'No successful sync'))}
                    </small>
                  </li>
                );
              })}
            </ul>
            <details>
              <DisclosureTitle>{t('高级连接参数', 'Advanced connection settings')}</DisclosureTitle>
              <div className="kp-form">
                <label>
                  {t('主要来源', 'Primary source')}
                  <select
                    value={draft.primarySource}
                    onChange={(e) => update('primarySource', e.target.value as Settings['primarySource'])}
                  >
                    <option value="auto">{t('自动选择', 'Automatic')}</option>
                    <option value="lore-http">Lore HTTP</option>
                    <option value="lore-nntp">Lore NNTP</option>
                  </select>
                </label>
                <label>
                  {t('备用来源', 'Fallback source')}
                  <select
                    value={draft.fallbackSource}
                    onChange={(e) => update('fallbackSource', e.target.value as Settings['fallbackSource'])}
                  >
                    <option value="none">{t('无', 'None')}</option>
                    <option value="lore-http">Lore HTTP</option>
                    <option value="lore-nntp">Lore NNTP</option>
                  </select>
                </label>
                <label>
                  HTTP URL
                  <input
                    type="url"
                    value={draft.http.baseUrl}
                    onChange={(e) => update('http', { ...draft.http, baseUrl: e.target.value })}
                  />
                </label>
                <label>
                  NNTP
                  <input
                    value={draft.nntp.host}
                    onChange={(e) => update('nntp', { ...draft.nntp, host: e.target.value })}
                  />
                </label>
                <label>
                  {t('端口', 'Port')}
                  <input
                    type="number"
                    min="1"
                    max="65535"
                    value={draft.nntp.port}
                    onChange={(e) => update('nntp', { ...draft.nntp, port: Number(e.target.value) })}
                  />
                </label>
                <label className="kp-check">
                  <input
                    type="checkbox"
                    checked={draft.nntp.tls}
                    onChange={(e) => update('nntp', { ...draft.nntp, tls: e.target.checked })}
                  />
                  TLS
                </label>
                <div className="kp-tools">
                  {['http', 'nntp'].map((protocol) => (
                    <button key={protocol} disabled={probing} onClick={() => testSource('lore-' + protocol)}>
                      {t('测试 ', 'Test ')}
                      {protocol.toUpperCase()}
                    </button>
                  ))}
                </div>
                {probe && <p role="status">{probe}</p>}
              </div>
            </details>
          </>
        )}
        {tab === 'prompts' && (
          <>
            <label className="kp-check">
              <input
                type="checkbox"
                checked={draft.showFollowUpSuggestions}
                onChange={(e) => update('showFollowUpSuggestions', e.target.checked)}
              />
              {t('在 AI 面板显示推荐追问', 'Show suggested follow-ups in the AI panel')}
            </label>
            <p className="kp-muted">
              {t(
                '关闭后仍可手动输入追问，只是不再显示推荐追问胶囊和联想列表。',
                'When off, you can still type follow-ups manually; suggestion chips and autocomplete are hidden.',
              )}
            </p>
            <div className="kp-prompt-add">
              <select
                aria-label={t('追问分类', 'Prompt category')}
                value={newPromptScope}
                onChange={(e) => setNewPromptScope(e.target.value as FollowUpPromptScope)}
              >
                {scopeOrder.map((scope) => (
                  <option key={scope} value={scope}>{t(...scopeLabels[scope])}</option>
                ))}
              </select>
              <input
                value={newPromptText}
                maxLength={240}
                aria-label={t('新的追问内容', 'New prompt text')}
                placeholder={t('输入新的追问…', 'Enter a new follow-up question…')}
                onChange={(e) => setNewPromptText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.nativeEvent.isComposing && newPromptText.trim()) {
                    e.preventDefault();
                    addNewPrompt();
                  }
                }}
              />
              <button type="button" disabled={!newPromptText.trim()} onClick={addNewPrompt}>
                {t('添加', 'Add')}
              </button>
            </div>
            <div className="kp-prompt-groups">
              {scopeOrder.map((scope) => {
                const group = prompts.filter((prompt) => prompt.scope === scope);
                return (
                  <section className="kp-prompt-group" key={scope}>
                    <h4>
                      {t(...scopeLabels[scope])}
                      <small>{group.filter((prompt) => prompt.visible).length}/{group.length}</small>
                    </h4>
                    {group.length === 0 && (
                      <p className="kp-muted">{t('暂无预设', 'No prompts')}</p>
                    )}
                    {group.map((prompt) => (
                      <div className="kp-prompt-row" key={prompt.id}>
                        <input
                          type="checkbox"
                          checked={prompt.visible}
                          aria-label={t('显示该追问', 'Show this prompt')}
                          onChange={(e) =>
                            setPrompts((prev) =>
                              prev.map((item) =>
                                item.id === prompt.id ? { ...item, visible: e.target.checked } : item,
                              ),
                            )
                          }
                        />
                        <input
                          value={prompt.text}
                          maxLength={240}
                          aria-label={t('追问内容', 'Prompt text')}
                          onChange={(e) =>
                            setPrompts((prev) =>
                              prev.map((item) =>
                                item.id === prompt.id ? { ...item, text: e.target.value } : item,
                              ),
                            )
                          }
                        />
                        <button
                          type="button"
                          className="kp-prompt-remove"
                          data-tooltip={t('删除追问', 'Delete prompt')}
                          data-tooltip-align="end"
                          aria-label={t('删除追问：', 'Delete prompt: ') + prompt.text}
                          onClick={() =>
                            setPrompts((prev) => prev.filter((item) => item.id !== prompt.id))
                          }
                        >
                          <Icon name="trash" size={14} />
                        </button>
                      </div>
                    ))}
                  </section>
                );
              })}
            </div>
            <div className="kp-prompt-actions">
              <span className="kp-muted">
                {t('未勾选的追问会保留，但不会出现在继续追问中。', 'Unchecked prompts stay saved but hidden from follow-ups.')}
              </span>
              <button type="button" onClick={() => setPrompts(defaultFollowUpPrompts(t))}>
                {t('恢复默认预设', 'Restore defaults')}
              </button>
            </div>
          </>
        )}
        {tab === 'storage' && (
          <>
            {cache ? (
              <>
                <button
                  type="button"
                  className="kp-cache-dir"
                  disabled={openingDir}
                  aria-label={
                    t('在文件管理器中打开 ', 'Open in file manager: ') + cache.dataDir
                  }
                  onClick={() => void openDataDirectory()}
                >
                  <Icon name="files" size={14} />
                  <span>{cache.dataDir}</span>
                </button>
                <dl className="kp-cache-stats">
                  <div>
                    <dt>{t('邮件索引', 'Indexed mail')}</dt>
                    <dd>{cache.mailCount}</dd>
                  </div>
                  <div>
                    <dt>{t('原始邮件', 'Raw mail')}</dt>
                    <dd>{cache.rawCount} · {formatBytes(cache.rawBytes)}</dd>
                  </div>
                  <div>
                    <dt>{t('解析缓存', 'Parsed cache')}</dt>
                    <dd>{formatBytes(cache.parsedBytes)}</dd>
                  </div>
                  <div>
                    <dt>{t('AI 缓存', 'AI cache')}</dt>
                    <dd>{cache.aiCount} · {formatBytes(cache.aiBytes)}</dd>
                  </div>
                  <div>
                    <dt>{t('收藏', 'Favorites')}</dt>
                    <dd>{cache.favorites}</dd>
                  </div>
                  <div>
                    <dt>{t('合计', 'Total')}</dt>
                    <dd>{formatBytes(cache.totalBytes)}</dd>
                  </div>
                </dl>
                <div className="kp-cache-actions">
                  <button type="button" disabled={!!clearing} onClick={() => void clearStorage('ai')}>
                    {clearing === 'ai' ? t('正在清理…', 'Clearing…') : t('清理 AI 缓存', 'Clear AI cache')}
                  </button>
                  <button type="button" disabled={!!clearing} onClick={() => void clearStorage('mails')}>
                    {clearing === 'mails' ? t('正在清理…', 'Clearing…') : t('清理邮件缓存', 'Clear mail cache')}
                  </button>
                  <button type="button" className="kp-danger" disabled={!!clearing} onClick={() => void clearStorage('all')}>
                    {clearing === 'all' ? t('正在清理…', 'Clearing…') : t('清理全部缓存', 'Clear all cache')}
                  </button>
                </div>
                <p className="kp-muted">
                  {t(
                    '清理邮件缓存会保留订阅、收藏、已读状态和保存的视图。',
                    'Clearing mail cache keeps subscriptions, favorites, read state, and saved views.',
                  )}
                </p>
              </>
            ) : (
              <p className="kp-muted">{t('正在读取缓存信息…', 'Reading cache info…')}</p>
            )}
          </>
        )}
      </div>
      {error && (
        <p className="kp-notice" role="alert">
          {error}
        </p>
      )}
      <footer>
        <button onClick={close}>{t('取消', 'Cancel')}</button>
        <button
          className="kp-primary"
          onClick={save}
          disabled={
            busy ||
            !draft.watchedLists.length ||
            draft.syncIntervalMinutes < 1 ||
            draft.syncIntervalMinutes > 1440
          }
        >
          {t('保存设置', 'Save settings')}
        </button>
      </footer>
    </Dialog>
  );
}

export function Filters({ box, t, close }: Props) {
  // Keep arbitrary advanced queries intact. Structured conditions can be added independently.
  const fields = splitFilter(box.draft);
  const [query, setQuery] = useState(fields.text);
  const [author, setAuthor] = useState(fields.author);
  const [type, setType] = useState(fields.type);
  const [since, setSince] = useState(fields.since);
  const [scope, setScope] = useState(box.scope),
    [filter, setFilter] = useState(box.filter);
  const [mode, setMode] = useState(box.mode);
  const { views, setViews } = box;
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const compiled = filterQuery({ text: query, author, type, since });
  function apply() {
    box.setMode(mode);
    box.applyQuery(compiled);
    box.setScope(scope);
    box.setFilter(filter);
    close();
  }
  async function saveView() {
    try {
      const res = await rpc<{ view: SavedView; views: SavedView[] }>('views.save', {
        name,
        query: compiled || 'since:1970-01-01',
        mode,
        scope,
        readFilter: filter,
      });
      // Older linked hosts retain only the query and mode. Keep their extra view fields locally.
      writeLocal('view/' + res.view.id, { scope, readFilter: filter, query: compiled });
      setViews(userViews(res.views));
      setName('');
    } catch (e) {
      setError(message(e, t));
    }
  }
  return (
    <Dialog title={t('筛选与视图', 'Filters and views')} closeLabel={t('关闭', 'Close')} close={close}>
      <div className="kp-form">
        <label>
          {t('显示方式', 'Group by')}
          <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
            <option value="topic">{t('按讨论主题', 'Discussion topic')}</option>
            <option value="mail">{t('逐封邮件', 'Individual messages')}</option>
            <option value="patch">{t('只看补丁', 'Patches only')}</option>
          </select>
        </label>
        <details open={!!query}>
          <DisclosureTitle>{t('关键词与高级表达式', 'Keywords and advanced expression')}</DisclosureTitle>
          <label>
            {t('搜索条件', 'Search terms')}
            <input value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </details>
        <label>
          {t('作者或邮箱', 'Author or email')}
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </label>
        <div className="kp-two">
          <label>
            {t('类型', 'Type')}
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">{t('全部', 'All')}</option>
              <option value="patch">Patch</option>
              <option value="rfc">RFC</option>
              <option value="pull">Pull request</option>
              <option value="discuss">{t('讨论', 'Discussion')}</option>
            </select>
          </label>
          <label>
            {t('时间范围', 'Date range')}
            <select value={since} onChange={(e) => setSince(e.target.value)}>
              <option value="">{t('全部时间', 'Any time')}</option>
              {[1, 7, 30].map((n) => (
                <option key={n} value={n + 'd'}>
                  {t('过去 ' + n + ' 天', 'Last ' + n + ' days')}
                </option>
              ))}
            </select>
          </label>
        </div>
        <details>
          <DisclosureTitle>
            {t('保存的视图', 'Saved views')} · {views.length}
          </DisclosureTitle>
          {!views.length && <p className="kp-muted">{t('尚未保存视图', 'No saved views yet')}</p>}
          <ul className="kp-subscriptions">
            {views.map((v) => (
              <li key={v.id}>
                <button
                  onClick={() => {
                    const f = splitFilter(v.query);
                    setQuery(f.text);
                    setAuthor(f.author);
                    setType(f.type);
                    setSince(f.since);
                    setScope(v.scope ?? '');
                    setFilter(v.readFilter ?? 'all');
                    if (v.mode) setMode(v.mode);
                  }}
                >
                  {v.name}
                </button>
                <button
                  data-tooltip={t('删除视图', 'Delete view')}
                  aria-label={t('删除视图 ', 'Delete view ') + v.name}
                  onClick={async () => {
                    try {
                      const r = await rpc<{ views: SavedView[] }>('views.remove', { id: v.id });
                      setViews(userViews(r.views));
                      writeLocal('view/' + v.id, {});
                    } catch (e) {
                      setError(message(e, t));
                    }
                  }}
                >
                  <Icon name="trash" size={14} />
                </button>
              </li>
            ))}
          </ul>
          <label>
            {t('保存当前条件', 'Save these filters')}
            <span className="kp-input-pair">
              <input
                value={name}
                placeholder={t('视图名称', 'View name')}
                onChange={(e) => setName(e.target.value)}
              />
              <button onClick={saveView} disabled={!name.trim()}>
                {t('保存', 'Save')}
              </button>
            </span>
          </label>
        </details>
        {error && <p className="kp-notice">{error}</p>}
      </div>
      <footer>
        <button
          onClick={() => {
            setQuery('');
            setAuthor('');
            setType('');
            setSince('');
            setMode('topic');
            setScope('');
            setFilter('all');
          }}
        >
          {t('重置', 'Reset')}
        </button>
        <button className="kp-primary" onClick={apply}>
          {t('应用筛选', 'Apply filters')}
        </button>
      </footer>
    </Dialog>
  );
}
