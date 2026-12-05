import { useState } from 'react';
import { PageHeader } from '../components/Ui';
import { KNOWLEDGE_BASE } from '../bot/knowledgeBase';
import { previewReply } from '../bot/rag';

function Sources({ sources }) {
  if (!sources.length) return <p className="text-xs text-stone-600">No stand notes matched (fallback).</p>;
  return <details className="mt-3 border-t border-stone-200 pt-2">
    <summary className="cursor-pointer text-sm font-bold text-emerald-900">Matched notes ({sources.length})</summary>
    {sources.map(source => <details key={source.id} className="mt-2 rounded-lg bg-stone-100 p-2">
      <summary className="cursor-pointer text-sm font-semibold">{source.title} (score {source.score})</summary>
      <p className="mt-2 text-sm">{source.content}</p>
    </details>)}
  </details>;
}
export default function BotPreview() {
  const [question,setQuestion]=useState('');
  const [messages,setMessages]=useState([]);
  const submit=event=>{
    event.preventDefault();
    const text=question.trim();
    if(!text)return;
    const reply=previewReply(text);
    setMessages(previous=>[...previous,{id:crypto.randomUUID(),role:'user',text},{id:crypto.randomUUID(),...reply}]);
    setQuestion('');
  };
  return <>
    <PageHeader eyebrow="Knowledge testing" title="ST Veggie Bot" description="Test retrieval against owner-provided notes before connecting customer messaging." />
    <p className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">Read-only retrieval preview. Replies quote matched notes, not an AI model. Scores measure keyword relevance, not confidence. No live stock, orders, payments or Messenger connection. Do not enter customer personal information.</p>
    <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
      <section className="panel min-w-0">
        <div className="space-y-3" aria-live="polite">
          {messages.map(msg=><div key={msg.id} className={'rounded-xl p-3 '+(msg.role==='user'?'bg-emerald-50':'border border-stone-200')}>
            <p className="text-xs font-bold">{msg.role==='user'?'Test question':'Stand notes preview'}</p>
            <p className="mt-1 whitespace-pre-wrap break-words text-sm">{msg.text}</p>
            {msg.role==='assistant'&&<Sources sources={msg.sources}/>}
          </div>)}
        </div>
        <form className="mt-4 space-y-2" onSubmit={submit}>
          <label htmlFor="bot-question" className="block text-sm font-bold">Test a customer question</label>
          <input id="bot-question" className="field w-full" maxLength={500} value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Do you take food stamps?" />
          <div className="flex flex-wrap gap-2"><button className="button-primary" disabled={!question.trim()} type="submit">Test retrieval</button><button type="button" className="rounded-lg border px-3 py-2" onClick={()=>setMessages([])}>Clear test history</button></div>
        </form>
        <h2 className="mt-4 font-bold">Unmatched test questions</h2>
        <ul className="mt-1 list-disc pl-5 text-sm">{messages.filter((m,i)=>m.role==='user'&&messages[i+1]?.sources?.length===0).map(m=><li key={m.id}>{m.text}</li>)}</ul>
        <p className="text-xs text-stone-600">Test history is temporary and clears on navigation or reload.</p>
      </section>
      <section className="panel min-w-0"><h2 className="font-bold">Stand knowledge ({KNOWLEDGE_BASE.length})</h2>
        {KNOWLEDGE_BASE.map(note=><details key={note.id} className="mt-2 border-b border-stone-200 pb-2"><summary className="cursor-pointer text-sm font-semibold">{note.title}</summary><p className="mt-2 text-sm">{note.content}</p></details>)}
      </section>
    </div>
  </>;
}
