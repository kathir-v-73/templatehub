export interface StudioAnimation {
  id: string;
  name: string;
  cat: 'entrance' | 'hover' | 'ambient' | 'attention' | '3d';
  mode?: 'hover';
  iter?: string;
  kf: string;
}

export interface StudioArchetype {
  id: string;
  name: string;
  description: string;
  defaultRadius: number;
  defaultBlur: number;
}

export interface StudioPattern {
  id: string;
  name: string;
}

export const STUDIO_ARCHETYPES: StudioArchetype[] = [
  { id: 'standard', name: 'Standard Clean', description: 'Balanced modern cards & shadows', defaultRadius: 12, defaultBlur: 0 },
  { id: 'polymorphism', name: 'Polymorphism UI', description: 'Adaptive multi-shape asymmetric cards', defaultRadius: 20, defaultBlur: 0 },
  { id: 'isomorphism', name: 'Isomorphism UI', description: 'Geometric 1:1 parity & offset depth', defaultRadius: 6, defaultBlur: 0 },
  { id: 'glass', name: 'Glassmorphism', description: 'Frosted blur & translucent panels', defaultRadius: 16, defaultBlur: 16 },
  { id: 'neumorphism', name: 'Neumorphism', description: 'Soft extruded dual light/dark shadows', defaultRadius: 18, defaultBlur: 0 },
  { id: 'clay', name: 'Claymorphism', description: 'Puffy 3D rounded clay cards', defaultRadius: 24, defaultBlur: 0 },
  { id: 'brutal', name: 'Neo-Brutalism', description: 'Thick 2.5px ink borders & hard offset shadows', defaultRadius: 4, defaultBlur: 0 },
  { id: 'neon', name: 'Neon / Cyberpunk', description: 'Glowing accent borders & luminous rims', defaultRadius: 8, defaultBlur: 0 },
  { id: 'skeuo', name: 'Skeuomorphism', description: 'Tactile bevelled depth & physical sheen', defaultRadius: 10, defaultBlur: 0 },
  { id: 'bento', name: 'Bento Grid', description: 'Modular rounded tile rhythm', defaultRadius: 22, defaultBlur: 0 },
  { id: 'swiss', name: 'Swiss Editorial', description: 'Zero radius & bold top accent rules', defaultRadius: 0, defaultBlur: 0 },
  { id: 'dense', name: 'Dense ERP', description: 'Compact tabular precision', defaultRadius: 4, defaultBlur: 0 },
];

export const STUDIO_PATTERNS: StudioPattern[] = [
  { id: 'pat-none', name: 'No Pattern' },
  { id: 'pat-brushed', name: 'Brushed Metal' },
  { id: 'pat-hexgrid', name: 'Hex Grid' },
  { id: 'pat-topo', name: 'Topo Contours' },
  { id: 'pat-iso', name: 'Isometric Cubes' },
  { id: 'pat-artdeco', name: 'Art-Deco Arcs' },
  { id: 'pat-halftone', name: 'Halftone Dots' },
  { id: 'pat-ribbon', name: 'Diagonal Ribbon' },
  { id: 'pat-crosshatch', name: 'Micro-Crosshatch' },
  { id: 'pat-dualorb', name: 'Dual-Orb Glow' },
  { id: 'pat-hairline', name: 'Hairline Grid' },
];

export const ANIM_CATEGORIES = [
  { id: 'all', label: 'All (100)' },
  { id: 'entrance', label: 'Entrance (20)' },
  { id: 'hover', label: 'Hover (20)' },
  { id: 'ambient', label: 'Loop (20)' },
  { id: 'attention', label: 'Attention (20)' },
  { id: '3d', label: '3D & Morph (20)' },
] as const;

export const STUDIO_ANIMATIONS: StudioAnimation[] = [
  // ENTRANCE (1–20)
  { id: 'fade-in', name: '01. Fade In', cat: 'entrance', iter: '1', kf: '0%{opacity:0} 100%{opacity:1}' },
  { id: 'fade-up', name: '02. Fade Up', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateY(22px)} 100%{opacity:1;transform:translateY(0)}' },
  { id: 'fade-down', name: '03. Fade Down', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateY(-22px)} 100%{opacity:1;transform:translateY(0)}' },
  { id: 'fade-left', name: '04. Fade Left', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateX(28px)} 100%{opacity:1;transform:translateX(0)}' },
  { id: 'fade-right', name: '05. Fade Right', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateX(-28px)} 100%{opacity:1;transform:translateX(0)}' },
  { id: 'zoom-in', name: '06. Zoom In', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:scale(0.84)} 100%{opacity:1;transform:scale(1)}' },
  { id: 'zoom-out-in', name: '07. Zoom Settle', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:scale(1.12)} 100%{opacity:1;transform:scale(1)}' },
  { id: 'pop-spring', name: '08. Pop Spring', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:scale(0.65)} 70%{opacity:1;transform:scale(1.04)} 100%{transform:scale(1)}' },
  { id: 'slide-up-bounce', name: '09. Slide Up Bounce', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateY(34px)} 65%{opacity:1;transform:translateY(-6px)} 100%{transform:translateY(0)}' },
  { id: 'blur-reveal', name: '10. Blur Reveal', cat: 'entrance', iter: '1', kf: '0%{opacity:0;filter:blur(10px);transform:scale(0.96)} 100%{opacity:1;filter:blur(0);transform:scale(1)}' },
  { id: 'clip-wipe-down', name: '11. Curtain Wipe Down', cat: 'entrance', iter: '1', kf: '0%{clip-path:inset(0 0 100% 0)} 100%{clip-path:inset(0 0 0 0)}' },
  { id: 'clip-wipe-right', name: '12. Curtain Wipe Right', cat: 'entrance', iter: '1', kf: '0%{clip-path:inset(0 100% 0 0)} 100%{clip-path:inset(0 0 0 0)}' },
  { id: 'clip-circle', name: '13. Iris Circle Open', cat: 'entrance', iter: '1', kf: '0%{clip-path:circle(0% at 50% 50%)} 100%{clip-path:circle(100% at 50% 50%)}' },
  { id: 'skew-slide', name: '14. Kinetic Skew In', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateX(-24px) skewX(-8deg)} 100%{opacity:1;transform:translateX(0) skewX(0)}' },
  { id: 'drop-in', name: '15. Heavy Drop In', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateY(-40px) scale(0.95)} 75%{opacity:1;transform:translateY(4px)} 100%{transform:translateY(0)}' },
  { id: 'rise-expand', name: '16. Rise & Expand', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateY(24px) scaleX(0.9)} 100%{opacity:1;transform:translateY(0) scaleX(1)}' },
  { id: 'unfold-x', name: '17. Unfold Horizontal', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:scaleX(0.2)} 100%{opacity:1;transform:scaleX(1)}' },
  { id: 'unfold-y', name: '18. Unfold Vertical', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:scaleY(0.2)} 100%{opacity:1;transform:scaleY(1)}' },
  { id: 'roll-in-soft', name: '19. Soft Roll In', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translateX(-25px) rotate(-4deg)} 100%{opacity:1;transform:translateX(0) rotate(0)}' },
  { id: 'glide-diagonal', name: '20. Diagonal Glide', cat: 'entrance', iter: '1', kf: '0%{opacity:0;transform:translate(-20px, 20px)} 100%{opacity:1;transform:translate(0,0)}' },

  // HOVER (21–40)
  { id: 'hover-lift', name: '21. Hover Lift', cat: 'hover', mode: 'hover', kf: 'transform:translateY(-6px);box-shadow:0 16px 30px rgba(0,0,0,0.16);' },
  { id: 'hover-scale', name: '22. Hover Scale Up', cat: 'hover', mode: 'hover', kf: 'transform:scale(1.035);' },
  { id: 'hover-tilt-r', name: '23. Hover Tilt Right', cat: 'hover', mode: 'hover', kf: 'transform:rotate(1.5deg) translateY(-4px);' },
  { id: 'hover-tilt-l', name: '24. Hover Tilt Left', cat: 'hover', mode: 'hover', kf: 'transform:rotate(-1.5deg) translateY(-4px);' },
  { id: 'hover-glow', name: '25. Hover Primary Glow', cat: 'hover', mode: 'hover', kf: 'box-shadow:0 0 22px color-mix(in srgb, var(--th-primary) 55%, transparent);border-color:var(--th-primary);' },
  { id: 'hover-sec-glow', name: '26. Hover Accent Glow', cat: 'hover', mode: 'hover', kf: 'box-shadow:0 0 22px color-mix(in srgb, var(--th-accent) 55%, transparent);border-color:var(--th-accent);' },
  { id: 'hover-press', name: '27. Tactile Press Down', cat: 'hover', mode: 'hover', kf: 'transform:translateY(3px) scale(0.985);' },
  { id: 'hover-slide-r', name: '28. Hover Nudge Right', cat: 'hover', mode: 'hover', kf: 'transform:translateX(6px);' },
  { id: 'hover-slide-l', name: '29. Hover Nudge Left', cat: 'hover', mode: 'hover', kf: 'transform:translateX(-6px);' },
  { id: 'hover-skew', name: '30. Hover Skew Pop', cat: 'hover', mode: 'hover', kf: 'transform:skewX(-3deg) translateY(-3px);' },
  { id: 'hover-border-pop', name: '31. Hard Shadow Pop', cat: 'hover', mode: 'hover', kf: 'transform:translate(-4px,-4px);box-shadow:6px 6px 0 var(--th-primary);' },
  { id: 'hover-bright', name: '32. Luminous Brighten', cat: 'hover', mode: 'hover', kf: 'filter:brightness(1.09) saturate(1.12);transform:translateY(-2px);' },
  { id: 'hover-round-morph', name: '33. Radius Pill Morph', cat: 'hover', mode: 'hover', kf: 'border-radius:28px !important;transform:translateY(-3px);' },
  { id: 'hover-sharp-morph', name: '34. Radius Sharp Snap', cat: 'hover', mode: 'hover', kf: 'border-radius:2px !important;transform:scale(1.02);' },
  { id: 'hover-iso-shift', name: '35. Isometric Shift', cat: 'hover', mode: 'hover', kf: 'transform:translate(-5px,-5px);box-shadow:8px 8px 0 color-mix(in srgb, var(--th-accent) 45%, transparent);' },
  { id: 'hover-3d-tilt', name: '36. 3D Perspective Tilt', cat: 'hover', mode: 'hover', kf: 'transform:perspective(600px) rotateX(4deg) rotateY(-4deg) translateY(-4px);' },
  { id: 'hover-3d-forward', name: '37. 3D Lean Forward', cat: 'hover', mode: 'hover', kf: 'transform:perspective(600px) rotateX(6deg) scale(1.02);' },
  { id: 'hover-outline-ring', name: '38. Focus Ring Bloom', cat: 'hover', mode: 'hover', kf: 'outline:3px solid var(--th-primary);outline-offset:3px;' },
  { id: 'hover-elevate-deep', name: '39. Deep Float Shadow', cat: 'hover', mode: 'hover', kf: 'transform:translateY(-9px);box-shadow:0 24px 36px -10px rgba(0,0,0,0.28);' },
  { id: 'hover-contrast-flip', name: '40. Border Accent Snap', cat: 'hover', mode: 'hover', kf: 'border-color:var(--th-primary) !important;transform:scale(1.015);' },

  // AMBIENT LOOP (41–60)
  { id: 'float-gentle', name: '41. Gentle Float', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)}' },
  { id: 'float-deep', name: '42. Deep Levitate', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:translateY(0)} 50%{transform:translateY(-11px)}' },
  { id: 'breathe-soft', name: '43. Soft Breathe', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:scale(1)} 50%{transform:scale(1.022)}' },
  { id: 'pulse-glow', name: '44. Ambient Primary Glow', cat: 'ambient', iter: 'infinite', kf: '0%,100%{box-shadow:0 0 0 0 transparent} 50%{box-shadow:0 0 20px color-mix(in srgb, var(--th-primary) 45%, transparent)}' },
  { id: 'pulse-sec', name: '45. Ambient Accent Glow', cat: 'ambient', iter: 'infinite', kf: '0%,100%{box-shadow:0 0 0 0 transparent} 50%{box-shadow:0 0 20px color-mix(in srgb, var(--th-accent) 45%, transparent)}' },
  { id: 'sway-slow', name: '46. Pendulum Sway', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:rotate(0)} 25%{transform:rotate(1.2deg)} 75%{transform:rotate(-1.2deg)}' },
  { id: 'drift-x', name: '47. Horizontal Drift', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:translateX(0)} 50%{transform:translateX(5px)}' },
  { id: 'shimmer-opacity', name: '48. Soft Shimmer', cat: 'ambient', iter: 'infinite', kf: '0%,100%{opacity:1} 50%{opacity:0.82}' },
  { id: 'hue-cycle', name: '49. Subtle Hue Cycle', cat: 'ambient', iter: 'infinite', kf: '0%{filter:hue-rotate(0deg)} 100%{filter:hue-rotate(360deg)}' },
  { id: 'border-pulse', name: '50. Border Color Pulse', cat: 'ambient', iter: 'infinite', kf: '0%,100%{border-color:var(--th-border)} 50%{border-color:var(--th-primary)}' },
  { id: 'shadow-breathe', name: '51. Shadow Elevation Wave', cat: 'ambient', iter: 'infinite', kf: '0%,100%{box-shadow:0 4px 10px rgba(0,0,0,0.08)} 50%{box-shadow:0 16px 28px rgba(0,0,0,0.2)}' },
  { id: 'bob-diagonal', name: '52. Diagonal Bob', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:translate(0,0)} 50%{transform:translate(3px,-5px)}' },
  { id: 'micro-wave', name: '53. Micro Sine Wave', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-4px) rotate(0.6deg)}' },
  { id: 'neon-flicker', name: '54. Neon Tube Flicker', cat: 'ambient', iter: 'infinite', kf: '0%,19%,21%,23%,25%,54%,56%,100%{opacity:1} 20%,24%,55%{opacity:0.78}' },
  { id: 'radar-ring', name: '55. Radar Ring Pulse', cat: 'ambient', iter: 'infinite', kf: '0%{box-shadow:0 0 0 0 color-mix(in srgb, var(--th-primary) 55%, transparent)} 100%{box-shadow:0 0 0 12px transparent}' },
  { id: 'saturate-pulse', name: '56. Color Vibrance Pulse', cat: 'ambient', iter: 'infinite', kf: '0%,100%{filter:saturate(1)} 50%{filter:saturate(1.35)}' },
  { id: 'tilt-rock', name: '57. 3D Gentle Rock', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:perspective(700px) rotateY(-2deg)} 50%{transform:perspective(700px) rotateY(2deg)}' },
  { id: 'pitch-rock', name: '58. 3D Pitch Float', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:perspective(700px) rotateX(2deg)} 50%{transform:perspective(700px) rotateX(-2deg)}' },
  { id: 'jelly-idle', name: '59. Soft Jelly Idle', cat: 'ambient', iter: 'infinite', kf: '0%,100%{transform:scale(1,1)} 50%{transform:scale(1.02,0.98)}' },
  { id: 'orbit-micro', name: '60. Micro Orbit', cat: 'ambient', iter: 'infinite', kf: '0%{transform:translate(2px,0)} 25%{transform:translate(0,2px)} 50%{transform:translate(-2px,0)} 75%{transform:translate(0,-2px)} 100%{transform:translate(2px,0)}' },

  // ATTENTION (61–80)
  { id: 'bounce-attn', name: '61. Bounce Pop', cat: 'attention', iter: '1', kf: '0%,20%,50%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-14px)} 60%{transform:translateY(-7px)}' },
  { id: 'shake-x', name: '62. Shake Horizontal', cat: 'attention', iter: '1', kf: '0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)}' },
  { id: 'shake-y', name: '63. Shake Vertical', cat: 'attention', iter: '1', kf: '0%,100%{transform:translateY(0)} 25%,75%{transform:translateY(-5px)} 50%{transform:translateY(5px)}' },
  { id: 'wobble', name: '64. Wobble Swing', cat: 'attention', iter: '1', kf: '0%,100%{transform:translateX(0)} 15%{transform:translateX(-8px) rotate(-2deg)} 30%{transform:translateX(6px) rotate(1.5deg)} 45%{transform:translateX(-4px) rotate(-1deg)} 60%{transform:translateX(3px) rotate(0.5deg)}' },
  { id: 'jello', name: '65. Jello Elastic', cat: 'attention', iter: '1', kf: '0%,100%{transform:skewX(0)} 30%{transform:skewX(-6deg) skewY(-2deg)} 45%{transform:skewX(5deg) skewY(1.5deg)} 60%{transform:skewX(-3deg)} 75%{transform:skewX(2deg)}' },
  { id: 'rubber-band', name: '66. Rubber Band', cat: 'attention', iter: '1', kf: '0%,100%{transform:scale3d(1,1,1)} 30%{transform:scale3d(1.08,0.92,1)} 45%{transform:scale3d(0.95,1.05,1)} 65%{transform:scale3d(1.03,0.98,1)}' },
  { id: 'tada', name: '67. Tada Celebrate', cat: 'attention', iter: '1', kf: '0%,100%{transform:scale(1) rotate(0)} 20%{transform:scale(0.96) rotate(-2deg)} 40%,60%,80%{transform:scale(1.04) rotate(2deg)} 50%,70%{transform:scale(1.04) rotate(-2deg)}' },
  { id: 'heartbeat', name: '68. Heartbeat Double', cat: 'attention', iter: 'infinite', kf: '0%,100%{transform:scale(1)} 14%{transform:scale(1.05)} 28%{transform:scale(1)} 42%{transform:scale(1.05)} 70%{transform:scale(1)}' },
  { id: 'flash-attn', name: '69. Crisp Flash', cat: 'attention', iter: '1', kf: '0%,50%,100%{opacity:1} 25%,75%{opacity:0.45}' },
  { id: 'swing-top', name: '70. Top Hinge Swing', cat: 'attention', iter: '1', kf: '0%,100%{transform:rotate(0)} 20%{transform:rotate(3deg)} 40%{transform:rotate(-2.5deg)} 60%{transform:rotate(1.5deg)} 80%{transform:rotate(-1deg)}' },
  { id: 'vibrate-fast', name: '71. Micro Buzz', cat: 'attention', iter: '1', kf: '0%,100%{transform:translate(0)} 25%{transform:translate(-2px,2px)} 50%{transform:translate(2px,-2px)} 75%{transform:translate(-2px,-2px)}' },
  { id: 'ping-pop', name: '72. Ping Highlight', cat: 'attention', iter: '1', kf: '0%{transform:scale(1);box-shadow:0 0 0 0 var(--th-primary)} 50%{transform:scale(1.03);box-shadow:0 0 0 8px transparent} 100%{transform:scale(1)}' },
  { id: 'nod-yes', name: '73. Nod Confirm', cat: 'attention', iter: '1', kf: '0%,100%{transform:translateY(0)} 30%{transform:translateY(6px)} 60%{transform:translateY(-3px)}' },
  { id: 'snap-pop', name: '74. Quick Snap', cat: 'attention', iter: '1', kf: '0%{transform:scale(0.94)} 50%{transform:scale(1.04)} 100%{transform:scale(1)}' },
  { id: 'contrast-blink', name: '75. Accent Rim Blink', cat: 'attention', iter: '2', kf: '0%,100%{outline:2px solid transparent} 50%{outline:2px solid var(--th-primary)}' },
  { id: 'hop-twice', name: '76. Double Hop', cat: 'attention', iter: '1', kf: '0%,40%,80%,100%{transform:translateY(0)} 20%{transform:translateY(-10px)} 60%{transform:translateY(-6px)}' },
  { id: 'tilt-shake', name: '77. Bell Ring Tilt', cat: 'attention', iter: '1', kf: '0%,100%{transform:rotate(0)} 20%,60%{transform:rotate(-2.5deg)} 40%,80%{transform:rotate(2.5deg)}' },
  { id: 'squash-stretch', name: '78. Squash & Stretch', cat: 'attention', iter: '1', kf: '0%,100%{transform:scale(1,1)} 35%{transform:scale(1.06,0.94)} 70%{transform:scale(0.97,1.04)}' },
  { id: 'glow-burst', name: '79. Glow Burst', cat: 'attention', iter: '1', kf: '0%{box-shadow:0 0 0 0 var(--th-accent)} 50%{box-shadow:0 0 26px var(--th-accent)} 100%{box-shadow:var(--th-shadow)}' },
  { id: 'spotlight-sweep', name: '80. Brightness Flash', cat: 'attention', iter: '1', kf: '0%,100%{filter:brightness(1)} 45%{filter:brightness(1.22)}' },

  // 3D & MORPH (81–100)
  { id: 'flip-in-x', name: '81. 3D Flip In X', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(700px) rotateX(45deg)} 100%{opacity:1;transform:perspective(700px) rotateX(0)}' },
  { id: 'flip-in-y', name: '82. 3D Flip In Y', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(700px) rotateY(-45deg)} 100%{opacity:1;transform:perspective(700px) rotateY(0)}' },
  { id: 'poly-morph-radius', name: '83. Polymorph Radius', cat: '3d', iter: 'infinite', kf: '0%,100%{border-radius:24px 8px 24px 8px} 50%{border-radius:8px 24px 8px 24px}' },
  { id: 'iso-float-3d', name: '84. Isometric 3D Float', cat: '3d', iter: 'infinite', kf: '0%,100%{transform:translate(0,0);box-shadow:5px 5px 0 var(--th-primary)} 50%{transform:translate(-4px,-4px);box-shadow:10px 10px 0 var(--th-accent)}' },
  { id: 'cube-swing', name: '85. 3D Door Swing', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(800px) rotateY(28deg) translateX(-16px)} 100%{opacity:1;transform:perspective(800px) rotateY(0) translateX(0)}' },
  { id: 'card-deal', name: '86. 3D Card Deal', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(700px) translateY(30px) rotateX(-25deg) scale(0.92)} 100%{opacity:1;transform:perspective(700px) translateY(0) rotateX(0) scale(1)}' },
  { id: 'liquid-blob', name: '87. Liquid Blob Morph', cat: '3d', iter: 'infinite', kf: '0%,100%{border-radius:20px 14px 22px 12px} 33%{border-radius:12px 24px 14px 22px} 66%{border-radius:24px 12px 20px 16px}' },
  { id: 'depth-zoom-3d', name: '88. Z-Axis Fly In', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(600px) translateZ(-90px)} 100%{opacity:1;transform:perspective(600px) translateZ(0)}' },
  { id: 'twist-in', name: '89. 3D Twist Reveal', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(700px) rotateZ(-5deg) rotateY(20deg) scale(0.9)} 100%{opacity:1;transform:perspective(700px) rotateZ(0) rotateY(0) scale(1)}' },
  { id: 'origami-open', name: '90. Origami Fold Open', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(800px) rotateX(-60deg);transform-origin:top} 100%{opacity:1;transform:perspective(800px) rotateX(0);transform-origin:top}' },
  { id: 'tilt-parallax', name: '91. 3D Gyro Parallax', cat: '3d', iter: 'infinite', kf: '0%,100%{transform:perspective(800px) rotateX(2deg) rotateY(-2deg)} 50%{transform:perspective(800px) rotateX(-2deg) rotateY(2deg)}' },
  { id: 'elastic-morph', name: '92. Elastic Corner Morph', cat: '3d', iter: 'infinite', kf: '0%,100%{border-radius:10px} 50%{border-radius:26px}' },
  { id: 'slit-in-v', name: '93. 3D Slit Vertical', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(700px) rotateY(75deg) scale(0.85)} 100%{opacity:1;transform:perspective(700px) rotateY(0) scale(1)}' },
  { id: 'slit-in-h', name: '94. 3D Slit Horizontal', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(700px) rotateX(75deg) scale(0.85)} 100%{opacity:1;transform:perspective(700px) rotateX(0) scale(1)}' },
  { id: 'elevate-morph', name: '95. Morph Depth Rise', cat: '3d', iter: 'infinite', kf: '0%,100%{transform:translateY(0) scale(1);border-radius:12px} 50%{transform:translateY(-6px) scale(1.015);border-radius:20px}' },
  { id: 'cyber-glitch', name: '96. Cyber Glitch Shift', cat: '3d', iter: '1', kf: '0%{transform:translate(0)} 20%{transform:translate(-3px,2px) skewX(3deg)} 40%{transform:translate(3px,-2px) skewX(-3deg)} 60%{transform:translate(-2px,1px)} 100%{transform:translate(0)}' },
  { id: 'perspective-drop', name: '97. Perspective Drop', cat: '3d', iter: '1', kf: '0%{opacity:0;transform:perspective(700px) translateY(-30px) rotateX(22deg)} 100%{opacity:1;transform:perspective(700px) translateY(0) rotateX(0)}' },
  { id: 'mirror-flip', name: '98. Quick Mirror Flip', cat: '3d', iter: '1', kf: '0%{transform:perspective(700px) rotateY(180deg);opacity:0.3} 100%{transform:perspective(700px) rotateY(0);opacity:1}' },
  { id: 'prism-shift', name: '99. Prism Shadow Shift', cat: '3d', iter: 'infinite', kf: '0%,100%{box-shadow:-4px 4px 0 color-mix(in srgb, var(--th-primary) 35%, transparent)} 50%{box-shadow:4px -4px 0 color-mix(in srgb, var(--th-accent) 45%, transparent)}' },
  { id: 'quantum-settle', name: '100. Quantum Settle', cat: '3d', iter: '1', kf: '0%{opacity:0;filter:blur(6px);transform:perspective(700px) scale(1.08) rotateX(12deg)} 100%{opacity:1;filter:blur(0);transform:perspective(700px) scale(1) rotateX(0)}' },
];
