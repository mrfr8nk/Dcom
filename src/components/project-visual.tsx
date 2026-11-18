import { Sparkles, GraduationCap, MessageCircle, Code2, Activity } from 'lucide-react';

export function ProjectVisual({ type, index }: { type: string; index: number }) {
  const captions: Record<string, string> = { ai: 'LEARNING, SUPERCHARGED', school: 'A LEGACY, ONLINE', bot: 'CONNECTED BY CODE', ping: 'ALWAYS IN THE LOOP', maths: 'A NEW WAY TO LEARN' };
  return <div className={`project-visual visual-${type}`} aria-hidden="true">
    <span className="visual-caption">{captions[type]}</span>
    {type === 'ai' ? <div className="ai-graphic"><span className="ai-orb"><Sparkles size={26} /></span><div className="ai-lines"><i /><i /><i /></div><div className="ai-card"><small>AI TUTOR</small><strong>Quiz · Notes · Chat</strong></div></div>
      : type === 'school' ? <div className="school-graphic"><span className="school-badge"><GraduationCap size={26} /></span><div><strong>EST. 1962</strong><small>1,261 STUDENTS · 55 FACULTY</small></div></div>
      : type === 'bot' ? <div className="bot-graphic"><div className="bot-node"><MessageCircle size={29} /></div><div className="bot-connection" /><div className="otp-node"><small>ONE-TIME PASSWORD</small><strong>• • • • • •</strong></div><div className="bot-connection" /><div className="bot-node"><Code2 size={27} /></div></div>
      : type === 'ping' ? <div className="ping-graphic"><div className="ping-top"><span>ZERO / PING</span><Activity size={15} /></div><div className="ping-bars">{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div><div className="ping-bottom"><span>KEEP THINGS RUNNING.</span><span>↗</span></div></div>
        : <div className="math-graphic"><span>ƒ</span><div><strong>Panorama</strong><small>MATHEMATICS, CONNECTED.</small></div></div>}
    <span className="visual-number">0{index + 1} / SELECTED WORK</span>
  </div>;
}

