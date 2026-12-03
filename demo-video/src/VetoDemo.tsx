import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import timeline from './timeline.json';

const RED = '#D94A3A';
const GREEN = '#7FB58A';
const CREAM = '#F3F1EC';
const MUTED = '#B8B2A8';
const DIM = '#8A857D';
const BLACK = '#0B0D10';
const BORDER = 'rgba(243,241,236,0.14)';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Clip = {
  file: string;
  trimStart: number;
  trimEnd: number;
  playbackRate: number;
  cropLeft?: number;
};

type SceneConfig = {
  id: string;
  title: string;
  startFrame: number;
  durationInFrames: number;
  voiceDelayFrames: number;
  caption: string;
  clips: Clip[];
  zoomStart: number;
  zoomEnd: number;
};

const sourceSize = (file: string) => file.startsWith('footage/01-') ? {width: 2012, height: 1080} : {width: 1344, height: 720};

const Capture: React.FC<{clip: Clip; rate: number; zoomStart: number; zoomEnd: number; duration: number}> = ({clip, rate, zoomStart, zoomEnd, duration}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const source = sourceSize(clip.file);
  const cropLeft = clip.cropLeft ?? 0;
  const scale = Math.max(width / (source.width - cropLeft), height / source.height);
  const zoom = interpolate(frame, [0, duration], [zoomStart, zoomEnd], {easing: Easing.inOut(Easing.cubic), ...clamp});
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: BLACK}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`}}>
        <OffthreadVideo
          src={staticFile(clip.file)}
          trimBefore={Math.round(clip.trimStart * fps)}
          trimAfter={Math.round(clip.trimEnd * fps)}
          playbackRate={rate}
          muted
          style={{
            position: 'absolute',
            width: source.width * scale,
            height: source.height * scale,
            maxWidth: 'none',
            left: -cropLeft * scale + (width - source.width * scale) / 2,
            top: (height - source.height * scale) / 2,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const CaptureSequence: React.FC<{scene: SceneConfig}> = ({scene}) => {
  const {fps} = useVideoConfig();
  const rawDurations = scene.clips.map((clip) => (clip.trimEnd - clip.trimStart) / clip.playbackRate);
  const rawTotal = rawDurations.reduce((sum, value) => sum + value, 0);
  let allocated = 0;
  let rawBefore = 0;
  return (
    <>
      {scene.clips.map((clip, index) => {
        const frames = index === scene.clips.length - 1
          ? scene.durationInFrames - allocated
          : Math.round((rawDurations[index] / rawTotal) * scene.durationInFrames);
        const from = allocated;
        allocated += frames;
        rawBefore += rawDurations[index];
        const rate = rawDurations[index] / (frames / fps);
        return (
          <Sequence key={`${clip.file}-${clip.trimStart}`} from={from} durationInFrames={frames}>
            <Capture clip={clip} rate={rate} zoomStart={scene.zoomStart} zoomEnd={scene.zoomEnd} duration={frames} />
          </Sequence>
        );
      })}
    </>
  );
};

const TopRail: React.FC<{section: string; index: string}> = ({section, index}) => (
  <div style={{position: 'absolute', inset: '0 0 auto 0', padding: '38px 70px 70px', background: 'linear-gradient(rgba(11,13,16,.88), transparent)'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', color: DIM, fontFamily: 'DejaVu Sans Mono, monospace', fontSize: 14, letterSpacing: '.18em', textTransform: 'uppercase'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={{width: 7, height: 7, borderRadius: 99, backgroundColor: RED}} /><span>Veto · Contract review</span></div>
      <span>{index} / {section}</span>
    </div>
  </div>
);

const Caption: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 19, stiffness: 145, mass: .8}});
  return (
    <div style={{position: 'absolute', left: 70, bottom: 62, maxWidth: 920, transform: `translateY(${(1-enter)*22}px)`, opacity: enter, backgroundColor: 'rgba(11,13,16,.91)', border: `1px solid ${BORDER}`, borderRadius: 13, padding: '15px 21px', color: CREAM, fontFamily: 'DejaVu Sans, sans-serif', fontSize: 25, lineHeight: 1.35, boxShadow: '0 16px 50px rgba(0,0,0,.34)', backdropFilter: 'blur(12px)'}}>
      {children}
    </div>
  );
};

const Stamp: React.FC<{label: string; tone?: 'red' | 'green'}> = ({label, tone = 'green'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 11, stiffness: 205, mass: .55}});
  const color = tone === 'green' ? GREEN : RED;
  return (
    <div style={{position: 'absolute', top: 112, right: 74, border: `3px solid ${color}`, color, backgroundColor: 'rgba(11,13,16,.88)', borderRadius: 8, padding: '10px 17px', fontFamily: 'DejaVu Sans Mono, monospace', fontWeight: 700, fontSize: 19, letterSpacing: '.13em', textTransform: 'uppercase', transform: `rotate(-4deg) scale(${.75 + enter*.25})`, opacity: enter}}>
      {label}
    </div>
  );
};

const GrainAndVignette: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(circle at 50% 43%, transparent 48%, rgba(0,0,0,.24) 100%)'}} />
      <AbsoluteFill style={{pointerEvents: 'none', opacity: .026, mixBlendMode: 'screen', backgroundImage: `url(${staticFile('grain.png')})`, backgroundSize: '256px 256px', backgroundPosition: `${(frame*13)%256}px ${(frame*23)%256}px`}} />
    </>
  );
};

const Hook: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 20, stiffness: 120, mass: 1}});
  const rule = interpolate(frame, [20, 55], [0, 1], clamp);
  const strike = interpolate(frame, [62, 88], [0, 100], clamp);
  const replacement = spring({frame: Math.max(0, frame - 90), fps, config: {damping: 17, stiffness: 130}});
  const exit = interpolate(frame, [duration - 20, duration], [1, 0], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: BLACK, opacity: exit}}>
      <div style={{position: 'absolute', left: 76, top: 84, fontFamily: 'DejaVu Sans Mono, monospace', color: RED, fontSize: 17, letterSpacing: '.24em'}}>CONTRACTS, FROM BOTH SIDES</div>
      <div style={{position: 'absolute', left: 76, top: 210, width: 1020, transform: `translateY(${(1-enter)*30}px)`, opacity: enter}}>
        <div style={{fontFamily: 'DejaVu Serif, Georgia, serif', color: CREAM, fontSize: 102, lineHeight: .98, letterSpacing: '-.04em'}}>A summary is not<br/><span style={{color: RED}}>a stress test.</span></div>
        <div style={{width: 610*rule, height: 3, backgroundColor: RED, marginTop: 42}} />
        <div style={{fontFamily: 'DejaVu Sans, sans-serif', color: MUTED, fontSize: 27, lineHeight: 1.45, marginTop: 28}}>See the risk, the counterargument<br/>and the language you could use instead.</div>
      </div>
      <div style={{position: 'absolute', right: 76, top: 270, width: 580, padding: '34px 36px', backgroundColor: '#12161C', border: `1px solid ${BORDER}`, borderRadius: 18, boxShadow: '0 30px 100px rgba(0,0,0,.35)', transform: `translateX(${(1-enter)*35}px)`, opacity: enter}}>
        <div style={{fontFamily: 'DejaVu Sans Mono, monospace', fontSize: 15, letterSpacing: '.18em', color: DIM}}>CLAUSE 4 / RESIDUALS</div>
        <div style={{position: 'relative', fontFamily: 'DejaVu Serif, Georgia, serif', color: MUTED, fontSize: 31, lineHeight: 1.35, marginTop: 42}}>
          “for any purpose without restriction or payment”
          <div style={{position: 'absolute', left: -8, top: '52%', height: 3, width: `${strike}%`, backgroundColor: RED, transform: 'rotate(-4deg)'}} />
        </div>
        <div style={{height: 1, backgroundColor: BORDER, margin: '32px 0'}} />
        <div style={{fontFamily: 'DejaVu Serif, Georgia, serif', color: CREAM, fontSize: 31, lineHeight: 1.35, opacity: replacement, transform: `translateY(${(1-replacement)*20}px)`}}>“only for <span style={{color: RED}}>non-competitive</span> purposes”</div>
        <div style={{fontFamily: 'DejaVu Sans Mono, monospace', color: GREEN, fontSize: 14, letterSpacing: '.18em', marginTop: 35, opacity: replacement}}>REVIEW THE CHANGE</div>
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 120, mass: 1}});
  const details = spring({frame: Math.max(0, frame - 42), fps, config: {damping: 20, stiffness: 130}});
  const credit = interpolate(frame, [100, 135], [0, 1], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: BLACK, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', transform: `scale(${.95+enter*.05})`, opacity: enter}}>
        <div style={{fontFamily: 'DejaVu Serif, Georgia, serif', fontSize: 132, color: CREAM, letterSpacing: '-.04em'}}>Veto</div>
        <div style={{width: 440*enter, height: 3, backgroundColor: RED, margin: '20px auto 24px'}} />
        <div style={{fontFamily: 'DejaVu Sans Mono, monospace', fontSize: 19, color: RED, letterSpacing: '.22em'}}>REVIEW BEFORE YOU SIGN</div>
        <div style={{fontFamily: 'DejaVu Sans, sans-serif', fontSize: 25, color: MUTED, marginTop: 36, opacity: details}}>veto-tan.vercel.app</div>
        <div style={{display: 'flex', gap: 12, justifyContent: 'center', marginTop: 30, opacity: details}}>
          {['NOT LEGAL ADVICE', 'REDACTION AVAILABLE', 'HUMAN REVIEW'].map((label) => <span key={label} style={{fontFamily: 'DejaVu Sans Mono, monospace', fontSize: 12, color: DIM, letterSpacing: '.12em', border: `1px solid ${BORDER}`, borderRadius: 99, padding: '9px 13px'}}>{label}</span>)}
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 42, left: 70, right: 70, textAlign: 'center', fontFamily: 'DejaVu Sans, sans-serif', fontSize: 14, color: DIM, opacity: credit}}>
        Music: “Beauty Flow” — Kevin MacLeod (incompetech.com) · CC BY 4.0 · Trimmed and mixed for this film
      </div>
    </AbsoluteFill>
  );
};

const GlobalProgress: React.FC = () => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', left: 70, right: 70, bottom: 20, height: 2, backgroundColor: 'rgba(243,241,236,.08)'}}><div style={{height: '100%', width: `${Math.min(100, frame/timeline.durationInFrames*100)}%`, backgroundColor: RED}} /></div>;
};

export const VetoDemo: React.FC = () => {
  const scenes = timeline.scenes as SceneConfig[];
  return (
    <AbsoluteFill style={{backgroundColor: BLACK}}>
      {scenes.map((scene, index) => {
        const section = scene.id === 'hook' || scene.id === 'close' ? '' : index < 6 ? 'WEB REVIEW' : 'BROWSER EXTENSION';
        const stamp = scene.id === 'export' ? {label: 'Accepted', tone: 'green' as const, at: 500} : scene.id === 'handoff' ? {label: 'Handoff live', tone: 'red' as const, at: 315} : null;
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationInFrames}>
            {scene.id === 'hook' ? <Hook duration={scene.durationInFrames} /> : scene.id === 'close' ? <EndCard /> : <CaptureSequence scene={scene} />}
            {section ? <TopRail section={section} index={String(index).padStart(2, '0')} /> : null}
            {scene.id !== 'hook' && scene.id !== 'close' ? <Caption>{scene.caption}</Caption> : null}
            {stamp ? <Sequence from={stamp.at}><Stamp label={stamp.label} tone={stamp.tone} /></Sequence> : null}
            <GrainAndVignette />
          </Sequence>
        );
      })}
      <Audio src={staticFile('audio/final-mix.wav')} />
      <GlobalProgress />
    </AbsoluteFill>
  );
};
