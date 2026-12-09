import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Generates a low, slow ambient drone with the Web Audio API.
 * No audio file is required, and nothing plays until the visitor opts in.
 */
export function useAmbientSound() {
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(true);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);

  const buildGraph = useCallback(() => {
    const AudioContextCtor =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;

    const context = new AudioContextCtor();
    const master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);

    const lowpass = context.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 220;
    lowpass.Q.value = 0.6;
    lowpass.connect(master);

    const voices: Array<{ freq: number; type: OscillatorType; gain: number; detune: number }> = [
      { freq: 55, type: 'sine', gain: 0.5, detune: -4 },
      { freq: 82.41, type: 'sine', gain: 0.28, detune: 6 },
      { freq: 110, type: 'triangle', gain: 0.1, detune: -9 },
      { freq: 164.81, type: 'sine', gain: 0.05, detune: 3 },
    ];

    const oscillators = voices.map((voice) => {
      const osc = context.createOscillator();
      osc.type = voice.type;
      osc.frequency.value = voice.freq;
      osc.detune.value = voice.detune;
      const gain = context.createGain();
      gain.gain.value = voice.gain;
      osc.connect(gain);
      gain.connect(lowpass);
      osc.start();
      return osc;
    });

    // Slow breathing on the master gain so the drone never sits completely still.
    const lfo = context.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.07;
    const lfoGain = context.createGain();
    lfoGain.gain.value = 0.035;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);
    lfo.start();

    contextRef.current = context;
    masterRef.current = master;

    return { context, master, oscillators, lfo };
  }, []);

  const toggle = useCallback(() => {
    setEnabled((previous) => {
      const next = !previous;

      if (next) {
        let context = contextRef.current;
        let master = masterRef.current;
        if (!context || !master) {
          const graph = buildGraph();
          if (!graph) {
            setSupported(false);
            return false;
          }
          context = graph.context;
          master = graph.master;
        }
        if (context.state === 'suspended') void context.resume();
        master.gain.cancelScheduledValues(context.currentTime);
        master.gain.setTargetAtTime(0.16, context.currentTime, 1.4);
      } else if (contextRef.current && masterRef.current) {
        const context = contextRef.current;
        masterRef.current.gain.cancelScheduledValues(context.currentTime);
        masterRef.current.gain.setTargetAtTime(0, context.currentTime, 0.5);
      }

      return next;
    });
  }, [buildGraph]);

  useEffect(() => {
    return () => {
      const context = contextRef.current;
      if (context && context.state !== 'closed') void context.close();
      contextRef.current = null;
      masterRef.current = null;
    };
  }, []);

  return { enabled, supported, toggle };
}
