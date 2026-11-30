import { useEffect, useId, useRef, useState } from 'react';
import { motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const SPRING = { type: 'spring', stiffness: 210, damping: 22 };
const RESULT_LOOP = { duration: 5, repeat: Infinity, ease: 'easeInOut' };
// Soft, uneven eye movements keep the happy expression relaxed.
const SAFE_EYE_TIMES = [0, 0.07, 0.23, 0.36, 0.44, 0.59, 0.72, 0.8, 1];
const SAFE_EYES = {
  ...RESULT_LOOP,
  times: SAFE_EYE_TIMES,
  ease: [0.37, 0, 0.35, 1],
};
const BLINK_TIMES = [0, 0.64, 0.67, 0.7, 1];
const SAFE_BLINK_TIMES = [0, 0.8, 0.825, 0.86, 1];
// Identical path commands let Motion interpolate the eyes instead of swapping images.
const EYES = {
  idle: 'M 164 225 C 164 204 190 204 190 225 C 190 236 190 248 190 256 C 190 274 164 274 164 256 C 164 246 164 236 164 225 Z',
  happy: 'M 149 246 C 152 204 202 204 207 246 C 209 257 196 258 194 247 C 188 225 168 225 162 247 C 160 258 147 257 149 246 Z',
  thinking: 'M 165 213 C 165 198 190 198 190 213 C 190 221 190 230 190 237 C 190 251 165 251 165 237 C 165 230 165 221 165 213 Z',
  scanning: 'M 164 226 C 164 211 190 211 190 226 C 190 236 190 248 190 255 C 190 270 164 270 164 255 C 164 247 164 236 164 226 Z',
  worried: 'M 164 236 C 164 217 190 217 190 236 C 190 245 190 254 190 261 C 190 280 164 280 164 261 C 164 252 164 244 164 236 Z',
  sleeping: 'M 153 253 C 163 260 187 260 198 253 C 202 250 204 257 200 260 C 187 271 164 271 151 260 C 147 257 149 250 153 253 Z',
};

export default function MiraMascot({ emotion = 'idle', badge = null, bounceSignal = 0, size = 86 }) {
  const reduced = useReducedMotion();
  const rootRef = useRef(null);
  const id = useId().replace(/:/g, '');
  const bounce = useAnimationControls();
  const shake = useAnimationControls();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const lookX = useSpring(pointerX, SPRING);
  const lookY = useSpring(pointerY, SPRING);
  const [blinking, setBlinking] = useState(false);
  const sleeping = emotion === 'sleeping';
  const alert = emotion === 'alert';
  const worried = alert || emotion === 'worried';
  const happy = ['happy', 'greeting', 'talking'].includes(emotion);
  const searching = ['thinking', 'scanning'].includes(emotion);
  const eyeShape = sleeping ? 'sleeping' : happy ? 'happy' : worried ? 'worried' : searching ? emotion : 'idle';
  const safe = emotion === 'happy';
  const resultLoop = safe || worried;
  const floating = !reduced && !sleeping && !resultLoop;
  const transition = reduced ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

  useEffect(() => {
    if (reduced || sleeping || resultLoop) return;
    let closeTimer;
    let openTimer;
    const schedule = () => {
      closeTimer = window.setTimeout(() => {
        setBlinking(true);
        openTimer = window.setTimeout(() => { setBlinking(false); schedule(); }, 140);
      }, 2600 + Math.random() * 2600);
    };
    schedule();
    return () => { window.clearTimeout(closeTimer); window.clearTimeout(openTimer); setBlinking(false); };
  }, [reduced, sleeping, resultLoop]);

  useEffect(() => {
    if (reduced || sleeping) { pointerX.set(0); pointerY.set(0); return; }
    const follow = (event) => {
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect) return;
      const dx = event.clientX - (rect.left + rect.width * 0.5);
      const dy = event.clientY - (rect.top + rect.height * 0.38);
      pointerX.set(Math.max(-6, Math.min(6, dx / 26)));
      pointerY.set(Math.max(-4.5, Math.min(4.5, dy / 34)));
    };
    const rest = () => { pointerX.set(0); pointerY.set(0); };
    window.addEventListener('pointermove', follow, { passive: true });
    window.addEventListener('blur', rest);
    return () => {
      window.removeEventListener('pointermove', follow);
      window.removeEventListener('blur', rest);
    };
  }, [reduced, sleeping, pointerX, pointerY]);

  useEffect(() => {
    if (reduced || resultLoop) { bounce.stop(); bounce.set({ y: 0, scale: 1 }); return; }
    if (bounceSignal) bounce.start({ y: [0, -12, 0], scale: [1, 0.96, 1.04, 1], transition: { duration: 0.45 } });
  }, [bounceSignal, bounce, reduced, resultLoop]);

  useEffect(() => {
    // Warning reactions are eye-only: no entrance shake or residual movement.
    shake.stop();
    shake.set({ x: 0 });
  }, [alert, reduced, shake]);

  return (
    <div ref={rootRef} aria-hidden="true" data-mira-emotion={emotion} data-mira-renderer="svg-motion" data-mira-loop={safe ? 'safe-eyes' : worried ? 'warning-eyes' : 'ambient'}
      style={{ width: size, height: size, flexShrink: 0, position: 'relative' }}>
      <motion.div style={{ position: 'absolute', left: '29%', bottom: 0, width: '42%', height: '7%', borderRadius: '50%', background: 'rgba(17,20,38,0.2)', filter: 'blur(2px)' }}
        animate={floating ? { scaleX: [1, 0.78, 1], opacity: [0.25, 0.12, 0.25] } : { scaleX: 1, opacity: 0.15 }}
        transition={{ duration: reduced || resultLoop ? 0 : 3.6, repeat: floating ? Infinity : 0, ease: 'easeInOut' }} />
      <motion.div animate={floating ? { y: [0, happy ? -9 : worried ? -3 : -6, 0] } : { y: sleeping && !reduced ? 3 : 0 }}
        transition={{ duration: reduced || resultLoop ? 0 : 3.6, repeat: floating ? Infinity : 0, ease: 'easeInOut' }}>
        <motion.div animate={shake}>
          <motion.div animate={bounce}>
            <motion.svg width={size} height={size} viewBox="0 0 426.667 426"
              animate={reduced || resultLoop ? { rotate: 0, scaleY: 1 } : {
                rotate: searching ? [-3, 3, -3] : 0,
                scaleY: sleeping ? [1, 1.012, 1] : [1, 1.025, 1],
              }}
              transition={{ rotate: { duration: reduced || resultLoop ? 0 : 2.8, repeat: searching && !reduced ? Infinity : 0, ease: 'easeInOut' }, scaleY: { duration: reduced || resultLoop ? 0 : sleeping ? 5 : 4.2, repeat: reduced || resultLoop ? 0 : Infinity, ease: 'easeInOut' } }}
              style={{ display: 'block', overflow: 'visible', transformOrigin: 'center bottom' }}>
              <defs>
                <radialGradient id={`${id}-screen`} cx="0.15" cy="0" r="1.1">
                  <stop offset="0" stopColor="#30313f" />
                  <stop offset="0.45" stopColor="#10131d" />
                  <stop offset="1" stopColor="#080b12" />
                </radialGradient>
                <clipPath id={`${id}-face`}>
                  <path d="M105 210 C107 156 130 142 207 142 C285 142 312 155 318 200 C323 234 324 274 313 305 C304 326 270 333 213 333 C155 333 120 327 109 309 C100 288 100 242 105 210Z" />
                </clipPath>
              </defs>
              {/* Safe mode breathes gently in place, without nodding or bobbing. */}
              <motion.g data-mira-head
                animate={{ scale: safe && !reduced ? [1, 1.012, 1] : 1 }}
                transition={safe && !reduced ? { duration: 4.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
                style={{ transformOrigin: '50% 100%' }}>
              <svg width="426.667" height="426" viewBox="0 0 426.667 426" overflow="hidden">
                <image href="/mira-expressions-transparent.png" width="1280" height="426" preserveAspectRatio="none" />
              </svg>
              <g clipPath={`url(#${id}-face)`}>
                <path d="M105 210 C107 156 130 142 207 142 C285 142 312 155 318 200 C323 234 324 274 313 305 C304 326 270 333 213 333 C155 333 120 327 109 309 C100 288 100 242 105 210Z" fill={`url(#${id}-screen)`} />
                <motion.g style={sleeping || reduced ? { x: 0, y: 0 } : { x: lookX, y: lookY }}>
                  <motion.g data-mira-eyes animate={worried && !reduced ? {
                    x: [0, 0, 0, -17, 17, 0, 0],
                    y: [0, 16, 16, 16, 16, 0, 0],
                  } : safe && !reduced ? {
                    x: 0,
                    y: [0, 0, 2, 0.4, 0, 1, 0.2, 0, 0],
                  } : { x: searching && !reduced ? [-4, 5, -4] : 0, y: 0 }}
                    transition={worried && !reduced ? { ...RESULT_LOOP, times: [0, 0.18, 0.3, 0.42, 0.56, 0.76, 1] } : safe && !reduced ? SAFE_EYES : { duration: reduced ? 0 : 2.2, repeat: searching && !reduced ? Infinity : 0 }}>
                    {[0, 74].map((offset) => (
                      <g key={offset} transform={`translate(${offset} 0)`}>
                        <motion.g data-mira-blink animate={{ scaleY: resultLoop && !reduced ? [1, 1, 0.08, 1, 1] : blinking && !sleeping && !reduced ? 0.08 : 1 }} transition={resultLoop && !reduced ? { ...RESULT_LOOP, times: safe ? SAFE_BLINK_TIMES : BLINK_TIMES } : { duration: reduced ? 0 : 0.12 }} style={{ transformOrigin: '178px 241px' }}>
                          <motion.path fill="#fff" animate={{ d: EYES[eyeShape] || EYES.idle }} initial={false} transition={transition} style={{ filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.3))' }} />
                        </motion.g>
                      </g>
                    ))}
                  </motion.g>
                  <path d="M145 231 Q173 222 186 207" fill="none" stroke="#030407" strokeWidth="11" strokeLinecap="round" opacity={worried ? 1 : 0} />
                  <path d="M248 207 Q261 222 289 231" fill="none" stroke="#030407" strokeWidth="11" strokeLinecap="round" opacity={worried ? 1 : 0} />
                </motion.g>
                <motion.rect x="100" width="225" height="12" fill="#b8d4ff" animate={{ y: emotion === 'scanning' && !reduced ? [160, 320, 160] : 160, opacity: emotion === 'scanning' ? 0.12 : 0 }} transition={{ duration: reduced ? 0 : 1.8, repeat: emotion === 'scanning' && !reduced ? Infinity : 0 }} />
              </g>
              <g opacity={badge || worried ? 1 : 0}>
                <circle cx="327" cy="172" r="38" fill="#ff882c" stroke="#ffb563" strokeWidth="2" />
                <rect x="321" y="149" width="12" height="30" rx="6" fill="white" />
                <circle cx="327" cy="191" r="6" fill="white" />
              </g>
              </motion.g>
            </motion.svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
