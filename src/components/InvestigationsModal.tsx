import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FileText, Paperclip, Plus, Trash2, X } from 'lucide-react';
import { documentUrl, useInvestigations } from '../hooks/useInvestigations';
import { Finding, Investigation } from '../types/investigation';
import { dossierDates, inTimeOrder, newId } from '../utils/investigations';
import { countOf } from './LineRow';

interface InvestigationsModalProps {
  store: ReturnType<typeof useInvestigations>;
  openId: string | null;
  onOpen: (id: string | null) => void;
  onShow: (investigation: Investigation) => void;
  onClose: () => void;
}

const field =
  'w-full px-3 py-2 rounded-md bg-white/[0.05] border border-white/10 text-[13px] text-[#f4efe4] placeholder:text-slate-500 focus:border-[#d4a359]/60 focus:outline-none';
const day = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

/** A text box that grows with its text. */
const Area: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [props.value]);
  return (
    <textarea
      ref={ref}
      rows={2}
      {...props}
      className={`${field} resize-none leading-relaxed`}
    />
  );
};

const Section: React.FC<{
  title: string;
  empty: string;
  count: number;
  actions: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, empty, count, actions, children }) => (
  <section className="pt-6">
    <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
      <h3 className="font-display text-xl font-semibold text-[#f7f2e8]">{title}</h3>
      <div className="flex flex-wrap gap-2">{actions}</div>
    </div>
    {count === 0 ? <p className="text-[13px] text-slate-400">{empty}</p> : children}
  </section>
);

const Action: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({
  onClick,
  children,
}) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/12 text-xs text-slate-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
  >
    {children}
  </button>
);

const Remove: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button
    onClick={onClick}
    aria-label={label}
    title={label}
    className="p-2 shrink-0 self-start rounded-md text-slate-500 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
  >
    <Trash2 className="w-3.5 h-3.5" />
  </button>
);

/** The finding as it stood when the investigation was opened. */
const FindingText: React.FC<{ finding: Finding }> = ({ finding: f }) => {
  const shuffled = (c: { moveKm: number; seed: number }) =>
    ` Places moved by about ${c.moveKm} km, seed ${c.seed}.`;
  if (f.kind === 'pair') {
    return (
      <p>
        {f.a.name} and {f.b.name} are {f.deg.toFixed(4)}° apart, seen from the centre of
        the Earth. Found while looking for {f.targetDeg}°.
      </p>
    );
  }
  if (f.kind === 'angle') {
    return (
      <p>
        {f.pairs.toLocaleString()} pairs of places sit within {f.within}° of {f.deg}°.
        {f.control &&
          ` Shuffled atlases average ${f.control.expected.toFixed(1)}. ${
            f.pairs >= f.control.expected
              ? `${countOf(f.control.asMany, f.control.atlases)} have as many.`
              : `${countOf(f.control.asFew, f.control.atlases)} have as few.`
          }${shuffled(f.control)}`}
      </p>
    );
  }
  return (
    <>
      <p>
        {f.places.length} places within {f.widthKm} km of one great circle:{' '}
        {f.places.map((p) => p.name).join(', ')}.
      </p>
      {f.control && (
        <p className="mt-2">
          A line facing this way usually passes {f.control.expected.toFixed(1)}.{' '}
          {countOf(f.control.asGood, f.control.atlases)} have a line standing this far
          above its geography.{shuffled(f.control)}
        </p>
      )}
    </>
  );
};

const Editor: React.FC<{
  item: Investigation;
  store: ReturnType<typeof useInvestigations>;
  onShow: () => void;
  onDeleted: () => void;
}> = ({ item, store, onShow, onDeleted }) => {
  const files = useRef<HTMLInputElement>(null);
  const [asking, setAsking] = useState(false);
  const [attaching, setAttaching] = useState(false);
  const change = (part: Partial<Investigation>) => store.change(item.id, () => part);

  type List = 'sources' | 'dates' | 'explanations';
  const set = <K extends List>(
    list: K,
    id: string,
    part: Partial<Investigation[K][number]>
  ) =>
    store.change(
      item.id,
      (now) =>
        ({
          [list]: now[list].map((x) => (x.id === id ? { ...x, ...part } : x)),
        }) as Partial<Investigation>
    );
  const drop = (list: List, id: string) =>
    store.change(
      item.id,
      (now) =>
        ({
          [list]: (now[list] as Array<{ id: string }>).filter((x) => x.id !== id),
        }) as Partial<Investigation>
    );

  const fromDossiers = useMemo(() => dossierDates(item.finding), [item.finding]);
  const fresh = fromDossiers.filter(
    (d) => !item.dates.some((have) => have.what === d.what && have.when === d.when)
  );

  const attach = async (picked: FileList | null) => {
    setAttaching(true);
    for (const file of Array.from(picked ?? [])) {
      const stored = await store.attach(item.id, file);
      if (!stored) break;
      // This may finish after you have typed more, or moved on: add to the newest copy.
      store.change(item.id, (now) => ({
        sources: [
          ...now.sources,
          { id: newId(), title: file.name, url: '', note: '', file: stored },
        ],
      }));
    }
    setAttaching(false);
    if (files.current) files.current.value = '';
  };

  return (
    <div className="px-5 sm:px-7 py-5 pb-10">
      <input
        value={item.title}
        onChange={(e) => change({ title: e.target.value })}
        aria-label="Title"
        placeholder="Name this investigation"
        className="w-full bg-transparent font-display text-3xl font-semibold leading-tight text-[#f7f2e8] placeholder:text-slate-500 focus:outline-none"
      />
      <p className="mt-1 text-xs text-slate-400">Opened {day(item.createdAt)}</p>

      <div className="mt-4 text-[13px] leading-relaxed text-slate-300 max-w-[70ch]">
        <FindingText finding={item.finding} />
      </div>
      <button
        onClick={onShow}
        className="mt-3 px-3.5 py-2 rounded-md bg-[#d4a359] text-[#090d14] text-xs font-semibold hover:bg-[#e5b86e] transition-colors cursor-pointer"
      >
        Show on the globe
      </button>

      <section className="pt-6">
        <h3 className="pb-2 font-display text-xl font-semibold text-[#f7f2e8]">Notes</h3>
        <Area
          value={item.notes}
          onChange={(e) => change({ notes: e.target.value })}
          aria-label="Notes"
          placeholder="What caught your eye, and what to pull next"
        />
      </section>

      <Section
        title="Source documents"
        count={item.sources.length}
        empty="Add a link, or attach a scan, a paper or a map. Files are copied into this investigation."
        actions={
          <>
            <Action
              onClick={() =>
                change({
                  sources: [
                    ...item.sources,
                    { id: newId(), title: '', url: '', note: '' },
                  ],
                })
              }
            >
              <Plus className="w-3.5 h-3.5" /> Add a link
            </Action>
            <Action onClick={() => files.current?.click()}>
              <Paperclip className="w-3.5 h-3.5" />
              {attaching ? 'Attaching…' : 'Attach files'}
            </Action>
            <input
              ref={files}
              type="file"
              multiple
              hidden
              onChange={(e) => void attach(e.target.files)}
            />
          </>
        }
      >
        <ul className="space-y-4">
          {item.sources.map((s) => (
            <li key={s.id} className="flex gap-1">
              <div className="flex-1 min-w-0 space-y-1.5">
                <input
                  value={s.title}
                  onChange={(e) => set('sources', s.id, { title: e.target.value })}
                  aria-label="Document title"
                  placeholder="Title, author, page"
                  className={field}
                />
                {s.file ? (
                  <a
                    href={documentUrl(item.id, s.file.stored)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#e8b959] hover:text-white"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Open {s.file.name} (
                    {Math.max(1, Math.round(s.file.size / 1024)).toLocaleString()} KB)
                  </a>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      value={s.url}
                      onChange={(e) => set('sources', s.id, { url: e.target.value })}
                      aria-label="Link"
                      placeholder="https://"
                      className={field}
                    />
                    {/^https?:\/\//i.test(s.url) && (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 text-xs text-[#e8b959] hover:text-white"
                      >
                        Open
                      </a>
                    )}
                  </div>
                )}
                <Area
                  value={s.note}
                  onChange={(e) => set('sources', s.id, { note: e.target.value })}
                  aria-label="What it says"
                  placeholder="What it says that matters here"
                />
              </div>
              <Remove
                label="Remove this document"
                onClick={() => drop('sources', s.id)}
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Historical dates"
        count={item.dates.length}
        empty="Dates sort themselves into order, from BCE to now."
        actions={
          <>
            {fresh.length > 0 && (
              <Action
                onClick={() => change({ dates: inTimeOrder([...item.dates, ...fresh]) })}
              >
                Bring in {fresh.length} from the dossiers
              </Action>
            )}
            <Action
              onClick={() =>
                change({
                  dates: [...item.dates, { id: newId(), when: '', what: '', from: '' }],
                })
              }
            >
              <Plus className="w-3.5 h-3.5" /> Add a date
            </Action>
          </>
        }
      >
        <ul className="space-y-3 sm:space-y-1.5">
          {item.dates.map((d) => (
            <li key={d.id} className="flex gap-1">
              <div className="flex-1 min-w-0 grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.2fr)]">
                <input
                  value={d.when}
                  onChange={(e) => set('dates', d.id, { when: e.target.value })}
                  onBlur={() =>
                    store.change(item.id, (now) => ({ dates: inTimeOrder(now.dates) }))
                  }
                  aria-label="When"
                  placeholder="1586, or 2560 BCE"
                  className={field}
                />
                <input
                  value={d.what}
                  onChange={(e) => set('dates', d.id, { what: e.target.value })}
                  aria-label="What happened"
                  placeholder="What happened"
                  className={field}
                />
                <input
                  value={d.from}
                  onChange={(e) => set('dates', d.id, { from: e.target.value })}
                  aria-label="Where the date comes from"
                  placeholder="Source"
                  className={field}
                />
              </div>
              <Remove label="Remove this date" onClick={() => drop('dates', d.id)} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Competing explanations"
        count={item.explanations.length}
        empty="Set the ideas side by side, each with what speaks for it and against it."
        actions={
          <Action
            onClick={() =>
              change({
                explanations: [
                  ...item.explanations,
                  { id: newId(), idea: '', supports: '', against: '' },
                ],
              })
            }
          >
            <Plus className="w-3.5 h-3.5" /> Add an explanation
          </Action>
        }
      >
        <ul className="space-y-5">
          {item.explanations.map((x) => (
            <li key={x.id} className="flex gap-1">
              <div className="flex-1 min-w-0 space-y-1.5">
                <input
                  value={x.idea}
                  onChange={(e) => set('explanations', x.id, { idea: e.target.value })}
                  aria-label="Explanation"
                  placeholder="The idea"
                  className={`${field} font-medium`}
                />
                <div className="grid gap-1.5 sm:grid-cols-2">
                  <Area
                    value={x.supports}
                    onChange={(e) =>
                      set('explanations', x.id, { supports: e.target.value })
                    }
                    aria-label="Speaks for it"
                    placeholder="Speaks for it"
                  />
                  <Area
                    value={x.against}
                    onChange={(e) =>
                      set('explanations', x.id, { against: e.target.value })
                    }
                    aria-label="Speaks against it"
                    placeholder="Speaks against it"
                  />
                </div>
              </div>
              <Remove
                label="Remove this explanation"
                onClick={() => drop('explanations', x.id)}
              />
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-10 pt-4 border-t border-white/10 text-xs text-slate-400">
        {asking ? (
          <div className="flex flex-wrap items-center gap-3">
            <span>
              Delete this investigation? Its folder moves to investigations/deleted.
            </span>
            <button
              onClick={async () => {
                await store.remove(item.id);
                onDeleted();
              }}
              className="px-2.5 py-1.5 rounded-md bg-[#e07a5f] text-[#090d14] font-semibold cursor-pointer"
            >
              Delete
            </button>
            <button
              onClick={() => setAsking(false)}
              className="hover:text-white cursor-pointer"
            >
              Keep it
            </button>
          </div>
        ) : (
          <button
            onClick={() => setAsking(true)}
            className="hover:text-white cursor-pointer"
          >
            Delete this investigation
          </button>
        )}
      </div>
    </div>
  );
};

export const InvestigationsModal: React.FC<InvestigationsModalProps> = ({
  store,
  openId,
  onOpen,
  onShow,
  onClose,
}) => {
  const { items, status, error, retry, reload } = store;
  const item = items.find((i) => i.id === openId) ?? null;
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    dialog.current?.focus();
    // Another window may have added to them since this page loaded.
    void reload();
  }, [reload]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060b]/82 p-3 sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Investigations"
        tabIndex={-1}
        className="outline-none w-full max-w-5xl h-[88vh] flex flex-col rounded-xl border border-white/15 bg-[#0a0f1a] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10">
          <h2 className="font-display text-2xl font-semibold text-[#f7f2e8]">
            Investigations
          </h2>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            {status === 'error' ? (
              <span role="alert" className="text-[#f0a58f]">
                {error}{' '}
                <button
                  onClick={() => void retry().then(reload)}
                  className="underline cursor-pointer"
                >
                  Try again
                </button>
              </span>
            ) : (
              <span role="status">
                {status === 'loading'
                  ? 'Loading…'
                  : status === 'saving'
                    ? 'Saving…'
                    : item && 'Saved'}
              </span>
            )}
            <button
              onClick={onClose}
              aria-label="Close investigations"
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {items.length === 0 && status !== 'saved' ? (
          <div className="flex-1" />
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-2xl text-[#f7f2e8]">
              Nothing under investigation yet
            </p>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-slate-400">
              Open a line, a pair or an angle in Lodestone and choose “Investigate this”.
              It is kept here with your sources, dates and explanations.
            </p>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col sm:flex-row">
            <ul className="shrink-0 sm:w-64 max-h-32 sm:max-h-none overflow-y-auto atlas-scroll border-b sm:border-b-0 sm:border-r border-white/10">
              {items.map((i) => (
                <li key={i.id}>
                  <button
                    onClick={() => onOpen(i.id)}
                    aria-current={i.id === openId}
                    className={`w-full px-5 py-3 text-left transition-colors cursor-pointer ${
                      i.id === openId ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className="block text-[13px] font-medium leading-snug text-[#f4efe4]">
                      {i.title || 'Untitled'}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-400">
                      {day(i.updatedAt)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex-1 min-w-0 min-h-0 overflow-y-auto atlas-scroll">
              {item ? (
                <Editor
                  key={item.id}
                  item={item}
                  store={store}
                  onShow={() => onShow(item)}
                  onDeleted={() => onOpen(null)}
                />
              ) : (
                <p className="p-7 text-[13px] text-slate-400">
                  Choose an investigation to open it.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
