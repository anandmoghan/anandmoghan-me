'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

interface TerminalCommand {
  command: string;
  output: string[];
}

const COMMANDS: TerminalCommand[] = [
  { command: 'echo "hello world"', output: ['hello world'] },
  {
    command: 'whoami',
    output: [
      'applied scientist, amazon agi',
      'speech-to-speech llms · post-training · incremental learning',
    ],
  },
  {
    command: 'cat about.txt',
    output: [
      'speech-to-speech llms at amazon agi.',
      'post-training speech llms. production asr. federated learning.',
      'multilingual speech recognition, at scale.',
      '',
      '7+ yrs at amazon. masters in ai, iisc bangalore.',
    ],
  },
  {
    command: 'ls projects/',
    output: [
      'speech-to-speech-llms/',
      'post-training-speech-llms/',
      'incremental-learning/',
      'multilingual-asr/',
      'federated-learning/',
    ],
  },
];

const PROMPT = '~ %';
const TYPE_DELAY_MS = 45;
const OUTPUT_DELAY_MS = 420;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

// A typed shell session on the system's surface panel: mono type, accent prompt, blinking cursor.
// Under prefers-reduced-motion the finished session shows at once and the cursor stays still.
export default function TerminalAnimation() {
  const [commandIndex, setCommandIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  const finished = reduceMotion || commandIndex >= COMMANDS.length;

  useEffect(() => {
    if (finished) return;
    const current = COMMANDS[commandIndex];

    if (charIndex < current.command.length) {
      const timer = setTimeout(() => setCharIndex(charIndex + 1), TYPE_DELAY_MS);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      setCommandIndex(commandIndex + 1);
      setCharIndex(0);
    }, OUTPUT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [commandIndex, charIndex, finished]);

  const renderSession = (upTo: number, typed: string | null) => (
    <>
      {COMMANDS.slice(0, upTo).map(entry => (
        <div key={entry.command}>
          <p>
            <span className="term__prompt">{PROMPT}</span> {entry.command}
          </p>
          {entry.output.map((line, i) => (
            <p key={i} className="term__out">
              {line}
            </p>
          ))}
        </div>
      ))}
      <p>
        <span className="term__prompt">{PROMPT}</span> {typed}
        <span className="term__cursor" aria-hidden="true" />
      </p>
    </>
  );

  const typedNow = finished ? '' : COMMANDS[commandIndex].command.slice(0, charIndex);
  const doneCount = finished ? COMMANDS.length : commandIndex;

  return (
    <div className="term" role="group" aria-label="Terminal: about me">
      <div className="term__head">
        <span>zsh · ~/writing</span>
      </div>
      {/* The typed session is decoration; screen readers get the finished transcript below. */}
      <div className="term__body" aria-hidden="true">
        {/* Both copies share one grid cell, so the panel is its final height from the first paint. */}
        <div className="term__stack">
          <div className="term__live">{renderSession(doneCount, typedNow)}</div>
          <div className="term__ghost">{renderSession(COMMANDS.length, '')}</div>
        </div>
      </div>
      <div className="sr-only">
        {COMMANDS.map(entry => (
          <p key={entry.command}>
            {entry.command}: {entry.output.join('; ')}
          </p>
        ))}
      </div>
    </div>
  );
}
