import { Icon } from './Icons.jsx'

// Original centrepiece. To use your own photo or reel, replace the contents of .screen.
function Glass({ pos, icon, tone, title, text }) {
  return (
    <div className={`glass ${pos}`}>
      <span className={`chip ${tone}`}><Icon name={icon} /></span>
      <span><b>{title}</b><small>{text}</small></span>
    </div>
  )
}

export default function HeroScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="slab s1" /><div className="slab s2" /><div className="slab s3" /><div className="slab s4" />
      <div className="phone">
        <div className="screen">
          <div className="lens"><i /></div>
          <div className="rec">00:24</div>
          <div className="caption">Your story, edited well</div>
          <div className="timeline">
            <div className="track">{Array.from({ length: 6 }, (_, i) => <span key={i} />)}</div>
            <div className="wave">{Array.from({ length: 34 }, (_, i) => <span key={i} style={{ height: 4 + ((i * 7) % 17) }} />)}</div>
            <em />
          </div>
        </div>
      </div>
      <Glass pos="g1" icon="cut" tone="lime" title="Edit" text="Cuts, captions, sound." />
      <Glass pos="g2" icon="pen" tone="lilac" title="Design" text="Thumbnails and posts." />
      <Glass pos="g3" icon="send" tone="peach" title="Publish" text="On a planned schedule." />
    </div>
  )
}
