import { at, round, toneClass, type Animated, type Tone } from "./shared";

/* The robot, drawn from the side: a two-link arm on a base, a wrist and a
   parallel gripper, and the four objects of the tasks. Angles are degrees,
   clockwise, 0 pointing straight up. Joint angles animate with the frame's
   transition, so a new pose sweeps the arm there. */

export interface GripperProps extends Animated {
  /** The wrist: top centre of the gripper. */
  x?: number;
  y?: number;
  /** 0 closed, 1 fully open. */
  open?: number;
  /** Degrees, clockwise; 0 points the fingers down. */
  angle?: number;
  tone?: Tone;
  /** 1 is about 44 units wide when open. */
  size?: number;
}

/** A parallel-jaw gripper, fingers pointing down. Animate `open` to grasp. */
export function Gripper({ x = 0, y = 0, open = 1, angle = 0, tone = "ink", size = 1, opacity, delay }: GripperProps) {
  const spread = 5 + Math.min(1, Math.max(0, open)) * 13;
  return (
    <g className={`a-t gripper ${toneClass(tone)}`} style={at(x, y, { opacity, delay, rotate: angle, scale: size })}>
      <rect x={-8} y={0} width={16} height={11} rx={3} fill="var(--arm-shell)" stroke="var(--arm-edge)" strokeWidth={1.5} />
      <path d="M-8 6h16v3H-8z" fill="var(--arm-cap)" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <g className="a-t" style={at(spread, 0, { delay })}>
            <path d="M0 16H7V37L5 42H0Z" fill="var(--arm-metal)" />
            <path d="M1 21H5V36H1Z" fill="var(--arm-bevel)" />
            <rect x={-0.8} y={29} width={3} height={13} rx={1} fill="var(--arm-pad)" />
          </g>
        </g>
      ))}
      <rect x={-25} y={10} width={50} height={10} rx={3} fill="var(--arm-metal)" stroke="var(--arm-edge)" strokeWidth={1} />
      <path d="M-22 12H22" stroke="var(--arm-bevel)" strokeWidth={1.5} strokeLinecap="round" />
      <circle cy={16} r={1.4} fill="var(--arm-shell)" />
    </g>
  );
}

/** Length from the wrist to the fingertips, in gripper units. */
export const GRIPPER_REACH = 42;

export interface ArmProps extends Animated {
  /** Where the base stands on the table. */
  base: [number, number];
  /** Shoulder, elbow and wrist angles in degrees (see `reach` to aim at a point). */
  angles: [number, number, number];
  /** Upper arm and forearm lengths. Default [110, 100]. */
  lengths?: [number, number];
  /** Gripper opening, 0 closed to 1 open. */
  open?: number;
  tone?: Tone;
}

/** The porcelain casing surrounds a dark channel. Local y runs along the link. */
function LinkShell({ length, width }: { length: number; width: number }) {
  const start = 5 - length;
  const height = length - 10;
  return (
    <g>
      <rect x={-width / 2} y={start} width={width} height={height} rx={width / 3} fill="var(--arm-bevel)" stroke="var(--arm-edge)" strokeWidth={1.5} />
      <rect x={-width / 2 + 1} y={start} width={width * 0.76} height={height} rx={width / 3} fill="var(--arm-shell)" />
      <rect x={-width * 0.1} y={start + 9} width={width * 0.34} height={Math.max(0, height - 18)} rx={2} fill="var(--arm-pad)" />
    </g>
  );
}

/** Echo the blue bearing covers of the introductory arm at diagram scale. */
function Joint({ radius }: { radius: number }) {
  return (
    <g transform={`scale(${radius / 12})`}>
      <circle r={12} fill="var(--arm-shell)" stroke="var(--arm-edge)" strokeWidth={1.5} />
      <circle r={9.5} fill="var(--arm-metal)" />
      <circle r={6.3} fill="var(--arm-cap)" />
      <circle r={3.3} fill="none" stroke="var(--arm-pad)" strokeOpacity={0.55} />
      <path d="M0 -8.1v0.2M0 7.9v0.2M-8 0h0.2M7.8 0H8" stroke="var(--arm-bevel)" strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
}

/**
 * A two-link arm with a wrist and a gripper. Give it a pose with `reach()` and
 * change the pose between steps: the joints rotate there together.
 */
export function Arm({ base, angles, lengths = [110, 100], open = 1, tone = "ink", opacity, delay }: ArmProps) {
  const [l1, l2] = lengths;
  const [a1, a2, a3] = angles;
  // Interpolate the three angles together. Offsetting the wrist would tip a grasped object.
  const timing = delay ? `${delay}ms` : undefined;
  return (
    <g className={`${toneClass(tone)} arm`} style={at(base[0], base[1], { opacity })}>
      <rect x={-30} y={-6} width={60} height={6} rx={3} fill="var(--arm-metal)" />
      <path d="M-27 -5H27L20 -16H-20Z" fill="var(--arm-shell)" stroke="var(--arm-edge)" strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M-24 -10H24" stroke="var(--arm-cap)" strokeWidth={3} />
      <g className="a-t" style={{ transform: `translate(0px, -16px) rotate(${round(a1)}deg)`, transitionDelay: timing }}>
        <LinkShell length={l1} width={20} />
        <Joint radius={14} />
        <g className="a-t" style={{ transform: `translate(0px, ${-l1}px) rotate(${round(a2)}deg)`, transitionDelay: timing }}>
          <LinkShell length={l2} width={17} />
          <Joint radius={12.5} />
          <g className="a-t" style={{ transform: `translate(0px, ${-l2}px) rotate(${round(a3)}deg)`, transitionDelay: timing }}>
            <g transform="rotate(180)">
              <Gripper open={open} tone={tone} delay={delay} />
            </g>
            <Joint radius={9} />
          </g>
        </g>
      </g>
    </g>
  );
}

/**
 * The joint angles that put the fingertips at `target` with the gripper
 * pointing straight down, elbow up. Out-of-reach targets are clamped to the
 * edge of the reach.
 */
export function reach(
  base: [number, number],
  target: [number, number],
  lengths: [number, number] = [110, 100],
): [number, number, number] {
  const [l1, l2] = lengths;
  const shoulder: [number, number] = [base[0], base[1] - 16];
  const wrist: [number, number] = [target[0], target[1] - GRIPPER_REACH];
  const dx = wrist[0] - shoulder[0];
  const dy = wrist[1] - shoulder[1];
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.001);
  const theta = (Math.atan2(dx, -dy) * 180) / Math.PI;
  const alpha = (Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) * 180) / Math.PI;
  const phi = (Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2)))) * 180) / Math.PI;
  const a1 = theta - alpha;
  const a2 = 180 - phi;
  const a3 = 180 - a1 - a2;
  return [round(a1), round(a2), round(a3)];
}

export type ThingKind = "cube" | "can" | "nut" | "tee";

export interface ThingProps extends Animated {
  kind: ThingKind;
  /** Centre of the object's base on the table. */
  x: number;
  y: number;
  tone?: Tone;
  /** Object side, about. Default 30. */
  size?: number;
  /** Ring it with the highlighter: the object the instruction names. */
  active?: boolean;
}

/** Three faces identify each object even in a small camera crop. Each
 * silhouette is centred on the origin and stands on y=0 in a 30-unit space. */
const pieces = {
  cube: (
    <>
      <path d="M-15 -25L-8 -30H15L8 -25Z" className="piece-lit" />
      <path d="M8 -25L15 -30V-5L8 0Z" className="piece-shade" />
      <path d="M-15 -25H8V0H-15Z" />
    </>
  ),
  can: (
    <>
      <path d="M-12 -30H12V-4Q12 0 0 0T-12 -4Z" />
      <path d="M5 -30H12V-4Q12 -1 5 -.4Z" className="piece-shade" />
      <path d="M-8 -26V-5" className="piece-glint" strokeWidth={2.5} />
      <ellipse cy={-30} rx={12} ry={4} className="piece-lit" />
      <ellipse cy={-30} rx={9} ry={2.4} fill="var(--arm-bevel)" stroke="none" />
      <rect x={-3} y={-31} width={6} height={2} rx={1} fill="var(--arm-metal)" stroke="none" />
    </>
  ),
  nut: (
    <>
      <path d="M-15 -18L-7 -28H7L15 -18V-10L7 0H-7L-15 -10Z" className="piece-shade" />
      <path d="M-15 -18L-7 -28H7L15 -18L7 -8H-7Z" />
      <path d="M-7 -8H7V0H-7Z" />
      <ellipse cy={-18} rx={7} ry={5} className="piece-hole" />
      <path d="M-6 -16Q0 -23 6 -16" className="piece-glint" />
    </>
  ),
  tee: (
    <>
      <path d="M-18 -25L-12 -30H18L12 -25Z" className="piece-lit" />
      <path d="M12 -25L18 -30V-20L12 -15ZM2 -15H8V-5L2 0Z" className="piece-shade" />
      <path d="M-18 -25H12V-15H2V0H-8V-15H-18Z" />
    </>
  ),
};

export function Thing({ kind, x, y, tone = "muted", size = 30, active = false, opacity, delay }: ThingProps) {
  return (
    <g className={`a-t ${toneClass(tone)} thing thing-${kind}`} style={at(x, y, { opacity, delay, scale: size / 30 })}>
      {active ? <ellipse className="thing-ring" cy={1} rx={23} ry={5} /> : null}
      <g className="piece" strokeWidth={1.2} strokeLinejoin="round">
        {pieces[kind]}
      </g>
    </g>
  );
}
