'use client';

import { useMemo, useState, useTransition } from 'react';
import { parseResearchPacket, RESEARCH_PACKET_LIMIT } from '@/lib/os/agents';
import { importAgentPacket } from './actions';

type Props = {
  preview: boolean;
  onImported: (data: Awaited<ReturnType<typeof importAgentPacket>>['data']) => void;
};

export default function ResearchImport({ preview, onImported }: Props) {
  const [raw, setRaw] = useState('');
  const [notice, setNotice] = useState('');
  const [reading, setReading] = useState(false);
  const [busy, start] = useTransition();
  const validation = useMemo(() => {
    if (!raw.trim()) return { packet: null, error: '' };
    try { return { packet: parseResearchPacket(raw), error: '' }; }
    catch (error) { return { packet: null, error: error instanceof Error ? error.message : 'Invalid research packet.' }; }
  }, [raw]);
  const disabled = preview || busy || reading;

  return <article className="os-card">
    <div className="os-card-head"><h2>Import Codex research</h2></div>
    <p className="os-note">Upload a research JSON file or paste its contents. Review the batch before importing through the signed-in server. Existing prospects are preserved.</p>
    <label>Research JSON file
      <input type="file" accept=".json,application/json" disabled={disabled} onChange={async event => {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = '';
        if (!file) return;
        setNotice('');
        setRaw('');
        setReading(true);
        try {
          if (file.size > RESEARCH_PACKET_LIMIT) throw new Error('Research file exceeds 350 KB.');
          setRaw(await file.text());
        } catch (error) {
          setNotice(error instanceof Error ? error.message : 'Could not read the research file.');
        } finally { setReading(false); }
      }} />
    </label>
    <label>Or paste research JSON
      <textarea value={raw} onChange={e => { setRaw(e.target.value); setNotice(''); }} rows={5} style={{resize:'vertical',fontFamily:'monospace'}} placeholder="Paste research JSON" disabled={disabled} />
    </label>
    {validation.error && <p role="alert" className="os-note">{validation.error}</p>}
    {validation.packet && <div className="os-calculation">
      <b>{validation.packet.candidates.length} candidates ready for review</b>
      <p>{validation.packet.summary}</p>
      <div><span>Openings</span><b>{validation.packet.candidates.filter(c => c.kind === 'opening').length}</b></div>
      <div><span>Partners</span><b>{validation.packet.candidates.filter(c => c.kind === 'partner').length}</b></div>
      <small>{validation.packet.candidates.map(c => `${c.name} (${c.city})`).join(' · ')}</small>
    </div>}
    <button className="os-btn" disabled={disabled || !validation.packet} onClick={() => start(async () => {
      try {
        const result = await importAgentPacket(raw);
        onImported(result.data);
        setRaw('');
        setNotice(`Run recorded: ${result.run.inserted} added, ${result.run.duplicates} duplicates. Reimporting the same run does not create more records.`);
      } catch { setNotice('Import failed. Confirm that the session is signed in and the database is available. Your packet remains loaded for retry.'); }
    })}>{busy ? 'Importing...' : reading ? 'Reading file...' : 'Import research'}</button>
    {preview && <p className="os-note">Available in the signed-in workspace only.</p>}
    {notice && <p role="status" className="os-note">{notice}</p>}
  </article>;
}
