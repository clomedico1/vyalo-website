"use client";
import type React from "react";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { PHONE_UI, SCENES, SITE_UI } from "./script";
import type { CardKind, Lang, Scene, Step } from "./script";

// ─────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────

type Msg =
  | { id: number; type: "text"; from: "me" | "bot"; text: string; time: string; read: boolean }
  | {
      id: number;
      type: "card";
      from: "me" | "bot";
      kind: CardKind;
      title: string;
      subtitle: string;
      meta?: string;
      action?: string;
      art?: "sea" | "courtyard" | "boat" | "waterpark";
      time: string;
      read: boolean;
    }
  | { id: number; type: "skip"; label: string };

type Insight = { icon: string; text: string; key: number } | null;

const CANCEL = Symbol("cancel");

// ─────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────

const addMinutes = (clock: string, mins: number) => {
  const [h, m] = clock.split(":").map(Number);
  const total = (h * 60 + m + mins + 24 * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

const minutesIn = (label: string) => Number((label.match(/\d+/) || ["0"])[0]);

/** WhatsApp formatting: *bold* and _italic_, line breaks kept. */
function rich(text: string): ReactNode {
  return text.split("\n").map((line, i, all) => {
    const parts: ReactNode[] = [];
    const re = /\*([^*]+)\*|_([^_]+)_/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let k = 0;
    while ((m = re.exec(line))) {
      if (m.index > last) parts.push(line.slice(last, m.index));
      parts.push(
        m[1] !== undefined ? (
          <strong key={k++} style={{ fontWeight: 650 }}>
            {m[1]}
          </strong>
        ) : (
          <em key={k++}>{m[2]}</em>
        )
      );
      last = m.index + m[0].length;
    }
    if (last < line.length) parts.push(line.slice(last));
    return (
      <Fragment key={i}>
        {parts}
        {i < all.length - 1 && <br />}
      </Fragment>
    );
  });
}

function keyFor(ch: string): string | null {
  const base = ch.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  if (/^[a-z]$/.test(base)) return base;
  if (base === " ") return "space";
  if (/^[0-9]$/.test(base)) return "123";
  if (/^[.,?!']$/.test(base)) return "123";
  return null;
}

/** The final transcript of a scene, for reduced motion. */
function staticTranscript(scene: Scene): { msgs: Msg[]; clock: string; insight: Insight } {
  let id = 1;
  let clock = scene.start;
  let insight: Insight = null;
  const msgs: Msg[] = [];
  for (const s of scene.steps) {
    if (s.t === "me" || s.t === "bot")
      msgs.push({ id: id++, type: "text", from: s.t, text: s.text, time: clock, read: true });
    else if (s.t === "card") msgs.push({ id: id++, type: "card", ...s, time: clock, read: true });
    else if (s.t === "skip") {
      msgs.push({ id: id++, type: "skip", label: s.label });
      clock = addMinutes(clock, minutesIn(s.label));
    } else if (s.t === "insight") insight = { icon: s.icon, text: s.text, key: id++ };
  }
  return { msgs, clock, insight };
}

// ─────────────────────────────────────────────────────────────────────────
// Brand mark: the new "vyalo." logo, as vector type
// ─────────────────────────────────────────────────────────────────────────

const LOGO_FONT =
  '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
const VYALO_GREEN = "#2FA35A";

function AvatarMark({ size = 36 }: { size?: number }) {
  return (
    <div
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#fff",
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: LOGO_FONT,
          fontWeight: 800,
          fontSize: size * 0.56,
          letterSpacing: "-0.04em",
          color: "#1d1d1f",
          lineHeight: 1,
          transform: `translate(${size * 0.02}px, -${size * 0.04}px)`,
        }}
      >
        v
        <span
          style={{
            display: "inline-block",
            width: size * 0.15,
            height: size * 0.15,
            borderRadius: "50%",
            background: VYALO_GREEN,
            marginLeft: size * 0.03,
          }}
        />
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Small icons (inline SVG, no external assets)
// ─────────────────────────────────────────────────────────────────────────

const Ticks = ({ read }: { read: boolean }) => (
  <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden style={{ marginLeft: 3, flexShrink: 0 }}>
    <path
      d="M11.1 0.6 4.9 7.9 2.2 5.4 1.2 6.5l3.8 3.5 7.2-8.4-1.1-1zM14.8 0.6 8.6 7.9l-.9-.8-1 1.1 2 1.8 7.2-8.4-1.1-1z"
      fill={read ? "#53BDEB" : "#8696A0"}
      style={{ transition: "fill 300ms ease" }}
    />
  </svg>
);

const StatusIcons = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 5 }} aria-hidden>
    <svg width="17" height="11" viewBox="0 0 17 11">
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 4.5} y={8 - i * 2.6} width="3" height={3 + i * 2.6} rx="0.8" fill="#000" />
      ))}
    </svg>
    <svg width="15" height="11" viewBox="0 0 15 11">
      <path
        d="M7.5 2.2c2.1 0 4 .8 5.5 2.2l1.1-1.1A9.3 9.3 0 0 0 7.5.6 9.3 9.3 0 0 0 .9 3.3L2 4.4a7.7 7.7 0 0 1 5.5-2.2zm0 3.1c1.3 0 2.4.5 3.3 1.3l1.1-1.1a6.3 6.3 0 0 0-8.8 0l1.1 1.1c.9-.8 2-1.3 3.3-1.3zm0 3.1c.5 0 .9.2 1.2.5L7.5 10 6.3 8.9c.3-.3.7-.5 1.2-.5z"
        fill="#000"
      />
    </svg>
    <svg width="25" height="12" viewBox="0 0 25 12">
      <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="#000" strokeOpacity="0.4" />
      <rect x="2" y="2" width="16" height="8" rx="2" fill="#000" />
      <path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4z" fill="#000" fillOpacity="0.45" />
    </svg>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────
// Chat pieces
// ─────────────────────────────────────────────────────────────────────────

const BUBBLE_ME = "#D9FDD3";
const BUBBLE_BOT = "#FFFFFF";

function Tail({ side, color }: { side: "left" | "right"; color: string }) {
  return (
    <svg
      width="9"
      height="13"
      viewBox="0 0 9 13"
      aria-hidden
      style={{
        position: "absolute",
        top: 0,
        [side === "right" ? "right" : "left"]: -8,
        transform: side === "left" ? "scaleX(-1)" : undefined,
        filter: "drop-shadow(0 1px 0.5px rgba(11,20,26,0.10))",
      }}
    >
      <path d="M0 0h9L1.2 11.2C.7 12 0 11.7 0 10.8V0z" fill={color} />
    </svg>
  );
}

function Meta({ time, from, read }: { time: string; from: "me" | "bot"; read: boolean }) {
  return (
    <span
      style={{
        float: "right",
        display: "inline-flex",
        alignItems: "center",
        margin: "6px 0 -4px 10px",
        fontSize: 10.5,
        color: "rgba(17,27,33,0.48)",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      {time}
      {from === "me" && <Ticks read={read} />}
    </span>
  );
}

const bubbleIn = {
  initial: { opacity: 0, y: 14, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.7 },
};

function TextBubble({ msg, tail }: { msg: Extract<Msg, { type: "text" }>; tail: boolean }) {
  const me = msg.from === "me";
  const bg = me ? BUBBLE_ME : BUBBLE_BOT;
  return (
    <motion.div
      {...bubbleIn}
      style={{
        display: "flex",
        justifyContent: me ? "flex-end" : "flex-start",
        padding: me ? "0 8px 0 0" : "0 0 0 8px",
        marginTop: tail ? 8 : 2,
        transformOrigin: me ? "100% 100%" : "0% 100%",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: "84%",
          background: bg,
          color: "#111B21",
          borderRadius: 9,
          borderTopRightRadius: me && tail ? 0 : 9,
          borderTopLeftRadius: !me && tail ? 0 : 9,
          padding: "6px 8px 8px 9px",
          fontSize: 13.4,
          lineHeight: 1.36,
          boxShadow: "0 1px 0.5px rgba(11,20,26,0.13)",
          wordBreak: "break-word",
        }}
      >
        {tail && <Tail side={me ? "right" : "left"} color={bg} />}
        {rich(msg.text)}
        <Meta time={msg.time} from={msg.from} read={msg.read} />
      </div>
    </motion.div>
  );
}

function CardArt({ art }: { art?: "sea" | "courtyard" | "boat" | "waterpark" }) {
  if (art === "waterpark")
    return (
      <svg viewBox="0 0 240 110" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id="aw-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#7CC8F2" />
            <stop offset="1" stopColor="#CDEBFA" />
          </linearGradient>
          <linearGradient id="aw-pool" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3FC4D9" />
            <stop offset="1" stopColor="#1C93B8" />
          </linearGradient>
        </defs>
        <rect width="240" height="110" fill="url(#aw-sky)" />
        <circle cx="206" cy="22" r="11" fill="#FFE27A" />
        <path d="M0 62 Q40 44 80 56 T170 50 T240 54 V110 H0z" fill="#8CCB6E" />
        <g fill="none" strokeLinecap="round">
          <path d="M150 16 C150 40 112 36 116 58 C120 78 84 70 80 84" stroke="#F2994A" strokeWidth="9" />
          <path d="M150 16 C150 40 112 36 116 58 C120 78 84 70 80 84" stroke="#FFC57A" strokeWidth="3" />
          <path d="M186 30 C176 52 200 60 188 80" stroke="#E5484D" strokeWidth="8" />
          <path d="M186 30 C176 52 200 60 188 80" stroke="#FF8A8F" strokeWidth="2.5" />
        </g>
        <rect x="144" y="12" width="14" height="8" rx="2" fill="#F7F2E8" />
        <path d="M150 20 V70 M182 26 V72" stroke="#E9E1D2" strokeWidth="3" />
        <rect y="80" width="240" height="30" fill="url(#aw-pool)" />
        <g stroke="#E8FBFF" strokeOpacity="0.8" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <path d="M10 90 q8 -5 16 0 t16 0 t16 0" />
          <path d="M120 96 q8 -5 16 0 t16 0 t16 0" />
          <path d="M60 103 q8 -5 16 0 t16 0" />
        </g>
        <circle cx="84" cy="88" r="5" fill="#FFD166" stroke="#fff" strokeWidth="1.5" />
        <circle cx="200" cy="92" r="4.5" fill="#FF7EB6" stroke="#fff" strokeWidth="1.5" />
      </svg>
    );
  if (art === "courtyard")
    return (
      <svg viewBox="0 0 240 110" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id="cp-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#F6D8A8" />
            <stop offset="1" stopColor="#E9B77E" />
          </linearGradient>
        </defs>
        <rect width="240" height="110" fill="url(#cp-sky)" />
        <path d="M0 110V38h46a34 34 0 0 1 68 0h12a34 34 0 0 1 68 0h46v72z" fill="#C98F5B" />
        <path d="M58 110V44a22 22 0 0 1 44 0v66zM138 110V44a22 22 0 0 1 44 0v66z" fill="#6E4428" opacity="0.85" />
        <g fill="#5E8F3A">
          <circle cx="20" cy="44" r="12" />
          <circle cx="222" cy="46" r="13" />
          <circle cx="30" cy="52" r="9" />
        </g>
        <g fill="#F5C84B">
          <circle cx="18" cy="40" r="2.6" />
          <circle cx="26" cy="48" r="2.4" />
          <circle cx="220" cy="42" r="2.6" />
          <circle cx="228" cy="50" r="2.2" />
        </g>
        <g fill="#FFF3D6" opacity="0.9">
          <circle cx="80" cy="22" r="1.6" />
          <circle cx="160" cy="22" r="1.6" />
          <path d="M60 16 Q120 34 180 16" stroke="#FFF3D6" strokeWidth="0.8" fill="none" />
        </g>
      </svg>
    );
  return (
    <svg viewBox="0 0 240 110" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="vm-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFB88A" />
          <stop offset="0.55" stopColor="#FFD7A1" />
          <stop offset="1" stopColor="#FFE9C7" />
        </linearGradient>
        <linearGradient id="vm-sea" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3E8FB0" />
          <stop offset="1" stopColor="#1F5F80" />
        </linearGradient>
      </defs>
      <rect width="240" height="110" fill="url(#vm-sky)" />
      <circle cx="176" cy="58" r="16" fill="#FFF1D0" opacity="0.95" />
      <path d="M0 62 Q30 30 62 44 Q84 20 112 40 L112 62z" fill="#B7795A" opacity="0.55" />
      <rect y="60" width="240" height="50" fill="url(#vm-sea)" />
      <g stroke="#FFE9C7" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round">
        <path d="M150 70h50M160 78h34M140 88h60M170 97h30" />
      </g>
      <g fill="#E8D2B4">
        <rect x="0" y="52" width="70" height="20" />
        <rect x="8" y="42" width="18" height="12" />
        <rect x="34" y="46" width="22" height="8" />
      </g>
      <g fill="#8C5A3C" opacity="0.6">
        <rect x="12" y="58" width="4" height="6" />
        <rect x="24" y="58" width="4" height="6" />
        <rect x="40" y="58" width="4" height="6" />
        <rect x="52" y="58" width="4" height="6" />
      </g>
    </svg>
  );
}

function CardBubble({ msg, tail }: { msg: Extract<Msg, { type: "card" }>; tail: boolean }) {
  const me = msg.from === "me";
  const bg = me ? BUBBLE_ME : BUBBLE_BOT;
  return (
    <motion.div
      {...bubbleIn}
      style={{
        display: "flex",
        justifyContent: me ? "flex-end" : "flex-start",
        padding: me ? "0 8px 0 0" : "0 0 0 8px",
        marginTop: tail ? 8 : 2,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "76%",
          background: bg,
          borderRadius: 9,
          borderTopRightRadius: me && tail ? 0 : 9,
          borderTopLeftRadius: !me && tail ? 0 : 9,
          padding: 3,
          boxShadow: "0 1px 0.5px rgba(11,20,26,0.13)",
        }}
      >
        {tail && <Tail side={me ? "right" : "left"} color={bg} />}

        {msg.kind === "partner" && (
          <div style={{ borderRadius: 7, overflow: "hidden", background: "#F5F6F6" }}>
            <div style={{ height: 92, position: "relative" }}>
              <CardArt art={msg.art} />
            </div>
            <div style={{ padding: "7px 9px 8px" }}>
              <div style={{ fontSize: 13.2, fontWeight: 650, color: "#111B21" }}>{msg.title}</div>
              <div style={{ fontSize: 11.8, color: "#54656F", marginTop: 1 }}>{msg.subtitle}</div>
              <div
                style={{
                  marginTop: 6,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 10.8,
                  fontWeight: 600,
                  color: "#1B7F45",
                  background: "rgba(47,163,90,0.12)",
                  padding: "2px 7px",
                  borderRadius: 999,
                }}
              >
                {msg.meta}
              </div>
              <div style={{ fontSize: 10.8, color: "#8696A0", marginTop: 5 }}>book.vyalo.it</div>
            </div>
          </div>
        )}

        {msg.kind === "website" && (
          <div style={{ borderRadius: 7, overflow: "hidden", background: "#F5F6F6" }}>
            <div style={{ height: 84, position: "relative" }}>
              <CardArt art={msg.art} />
            </div>
            <div style={{ padding: "7px 9px 8px" }}>
              <div style={{ fontSize: 13.2, fontWeight: 650, color: "#111B21" }}>{msg.title}</div>
              <div style={{ fontSize: 11.8, color: "#54656F", marginTop: 1 }}>{msg.subtitle}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10.8, color: "#8696A0", marginTop: 5 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden>
                  <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" stroke="#8696A0" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                </svg>
                {msg.meta}
              </div>
            </div>
          </div>
        )}

        {msg.kind === "location" && (
          <div style={{ borderRadius: 7, overflow: "hidden" }}>
            <div style={{ height: 104, position: "relative", background: "#E8EEE4" }}>
              <svg viewBox="0 0 240 104" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden>
                <rect width="240" height="104" fill="#EDEBE4" />
                <path d="M0 0h240v30Q180 40 120 30T0 34z" fill="#A9D3E9" />
                <g stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round">
                  <path d="M10 60 Q80 48 140 62 T240 58" />
                  <path d="M70 34 L86 104" />
                  <path d="M160 36 L150 104" />
                </g>
                <g stroke="#FFFFFF" strokeWidth="2.5" fill="none">
                  <path d="M0 84 H240" />
                  <path d="M118 40 L120 104" />
                  <path d="M30 40 L44 104" />
                  <path d="M196 40 L206 104" />
                </g>
                <rect x="92" y="66" width="22" height="14" rx="2" fill="#D9D3C5" />
                <rect x="126" y="70" width="18" height="10" rx="2" fill="#D9D3C5" />
                <rect x="48" y="66" width="16" height="12" rx="2" fill="#CFE3C6" />
              </svg>
              <motion.div
                initial={{ y: -18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18, delay: 0.25 }}
                style={{ position: "absolute", left: "50%", top: "50%", marginLeft: -11, marginTop: -26 }}
              >
                <svg width="22" height="28" viewBox="0 0 22 28" aria-hidden>
                  <path d="M11 0C5 0 0 4.7 0 10.6 0 18 11 28 11 28s11-10 11-17.4C22 4.7 17 0 11 0z" fill="#E5484D" />
                  <circle cx="11" cy="10.5" r="4" fill="#fff" />
                </svg>
              </motion.div>
            </div>
            <div style={{ padding: "6px 8px 4px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111B21" }}>📍 {msg.title}</div>
                <div style={{ fontSize: 11.5, color: "#54656F" }}>{msg.subtitle}</div>
              </div>
              <Meta time={msg.time} from={msg.from} read={msg.read} />
            </div>
          </div>
        )}

        {msg.kind === "payment" && (
          <div style={{ borderRadius: 7, overflow: "hidden", background: "#F5F6F6" }}>
            <div
              style={{
                padding: "12px 11px",
                background: "linear-gradient(135deg, #0E3B26 0%, #1B6B42 60%, #2FA35A 100%)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.16)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 17,
                }}
              >
                🔒
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 650 }}>{msg.title}</div>
                <div style={{ fontSize: 11.3, opacity: 0.85 }}>{msg.subtitle}</div>
              </div>
            </div>
            <div style={{ padding: "7px 9px 3px", fontSize: 10.8, color: "#8696A0" }}>{msg.meta}</div>
            <div
              style={{
                margin: "4px 6px 6px",
                textAlign: "center",
                fontSize: 13,
                fontWeight: 600,
                color: "#027EB5",
                padding: "8px 0 4px",
                borderTop: "1px solid rgba(0,0,0,0.07)",
              }}
            >
              {msg.action}
            </div>
          </div>
        )}

        {msg.kind !== "location" && (
          <div style={{ padding: "0 6px 2px" }}>
            <Meta time={msg.time} from={msg.from} read={msg.read} />
            <div style={{ clear: "both" }} />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function SkipChip({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      style={{ display: "flex", justifyContent: "center", margin: "12px 0 4px" }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 11.5,
          fontWeight: 600,
          color: "#54656F",
          background: "rgba(255,255,255,0.92)",
          padding: "5px 11px",
          borderRadius: 8,
          boxShadow: "0 1px 0.5px rgba(11,20,26,0.13)",
        }}
      >
        <motion.span
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          style={{ display: "inline-block" }}
        >
          🕒
        </motion.span>
        {label}
      </div>
    </motion.div>
  );
}

function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
      style={{ display: "flex", padding: "0 0 0 8px", marginTop: 8, transformOrigin: "0% 100%" }}
    >
      <div
        style={{
          position: "relative",
          background: BUBBLE_BOT,
          borderRadius: 9,
          borderTopLeftRadius: 0,
          padding: "11px 13px",
          display: "flex",
          gap: 4,
          boxShadow: "0 1px 0.5px rgba(11,20,26,0.13)",
        }}
      >
        <Tail side="left" color={BUBBLE_BOT} />
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -3, 0], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.05, repeat: Infinity, delay: i * 0.16, ease: "easeInOut" }}
            style={{ width: 6.5, height: 6.5, borderRadius: "50%", background: "#8696A0", display: "block" }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// iOS keyboard
// ─────────────────────────────────────────────────────────────────────────

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

function Keyboard({ pressed, lang }: { pressed: string | null; lang: Lang }) {
  const key = (k: string, label: ReactNode, flex = 1, dark = false) => {
    const on = pressed === k;
    return (
      <div
        key={k}
        style={{
          flex,
          height: 34,
          margin: "0 2.5px",
          borderRadius: 5,
          background: on ? (dark ? "#FFFFFF" : "#C7CAD1") : dark ? "#ABB0BA" : "#FFFFFF",
          boxShadow: "0 1px 0 rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: k.length === 1 ? 17 : 12.5,
          color: "#000",
          position: "relative",
          transition: "background 60ms",
        }}
      >
        {label}
        {on && k.length === 1 && (
          <div
            style={{
              position: "absolute",
              bottom: 22,
              left: "50%",
              transform: "translateX(-50%)",
              width: 40,
              height: 46,
              borderRadius: 8,
              background: "#fff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              zIndex: 2,
            }}
          >
            {k}
          </div>
        )}
      </div>
    );
  };
  return (
    <div style={{ background: "#D1D4DA", padding: "7px 2px 4px", userSelect: "none" }} aria-hidden>
      {ROWS.map((row, r) => (
        <div key={row} style={{ display: "flex", margin: "0 0 9px", padding: r === 1 ? "0 14px" : 0 }}>
          {r === 2 && key("shift", "⇧", 1.4, true)}
          {r === 2 && <div style={{ width: 6 }} />}
          {row.split("").map((c) => key(c, c))}
          {r === 2 && <div style={{ width: 6 }} />}
          {r === 2 && key("del", "⌫", 1.4, true)}
        </div>
      ))}
      <div style={{ display: "flex" }}>
        {key("123", "123", 1.3, true)}
        {key("emoji", "🙂", 1.1, true)}
        {key("space", lang === "it" ? "spazio" : "space", 5)}
        {key("return", lang === "it" ? "invio" : "return", 2.2, true)}
      </div>
      <div style={{ height: 22 }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────

export default function PhoneDemo({ language }: { language: Lang }) {
  const scenes = SCENES[language];
  const site = SITE_UI[language];
  const reduced = useReducedMotion();

  const [sceneIndex, setSceneIndex] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [clock, setClock] = useState(scenes[0].start);
  const [typing, setTyping] = useState(false);
  const [composer, setComposer] = useState("");
  const [keyboard, setKeyboard] = useState(false);
  const [pressed, setPressed] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [insight, setInsight] = useState<Insight>(null);
  const [progress, setProgress] = useState(0);

  const scene = scenes[sceneIndex] ?? scenes[0];
  const ui = PHONE_UI[scene.phoneLang];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const chatRef = useRef<HTMLDivElement | null>(null);
  const chatInnerRef = useRef<HTMLDivElement | null>(null);

  // Language switch: start again from the first scene.
  useEffect(() => {
    setSceneIndex(0);
    setRunKey((k) => k + 1);
  }, [language]);

  // Only play while the phone is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Keep the newest message in view inside the phone (never scrolls the page).
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    const frame = requestAnimationFrame(() =>
      el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" })
    );
    return () => cancelAnimationFrame(frame);
  }, [msgs, typing, keyboard, reduced]);

  // Stay pinned to the newest message while the keyboard slides and bubbles
  // grow (their size changes after the effect above has already run).
  useEffect(() => {
    const el = chatRef.current;
    const inner = chatInnerRef.current;
    if (!el || !inner || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      el.scrollTop = el.scrollHeight;
    });
    ro.observe(el);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  // Reduced motion: show the finished conversation, no animation.
  useEffect(() => {
    if (!reduced) return;
    const t = staticTranscript(scene);
    setMsgs(t.msgs);
    setClock(t.clock);
    setInsight(t.insight);
    setTyping(false);
    setKeyboard(false);
    setComposer("");
    setNotice(null);
    setProgress(1);
  }, [reduced, scene]);

  // The player.
  useEffect(() => {
    if (reduced || paused || !inView) return;
    const timers: number[] = [];
    let cancelled = false;
    const sleep = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        timers.push(window.setTimeout(() => (cancelled ? reject(CANCEL) : resolve()), ms));
      });

    let id = 1;
    let now = scene.start;

    const play = async () => {
      setMsgs([]);
      setClock(now);
      setTyping(false);
      setKeyboard(false);
      setComposer("");
      setNotice(null);
      setInsight(null);
      setProgress(0);
      await sleep(700);

      const steps = scene.steps;
      for (let i = 0; i < steps.length; i++) {
        const s: Step = steps[i];
        setProgress(i / steps.length);

        if (s.t === "insight") {
          setInsight({ icon: s.icon, text: s.text, key: id++ });
          continue;
        }

        if (s.t === "me") {
          setKeyboard(true);
          await sleep(420);
          let typed = "";
          for (const ch of Array.from(s.text)) {
            typed += ch;
            setComposer(typed);
            setPressed(keyFor(ch));
            const base = /[ ,.!?]/.test(ch) ? 95 : 48;
            await sleep(base + Math.floor(Math.random() * 38));
          }
          setPressed(null);
          await sleep(360);
          setMsgs((m) => [...m, { id: id++, type: "text", from: "me", text: s.text, time: now, read: false }]);
          setComposer("");
          await sleep(260);
          setKeyboard(false);
          await sleep(s.after ?? 650);
          continue;
        }

        if (s.t === "bot") {
          setMsgs((m) => m.map((x) => (x.type !== "skip" && x.from === "me" ? { ...x, read: true } : x)));
          await sleep(280);
          setTyping(true);
          await sleep(s.think ?? 1500);
          setTyping(false);
          setMsgs((m) => [...m, { id: id++, type: "text", from: "bot", text: s.text, time: now, read: true }]);
          await sleep(s.after ?? Math.min(3600, 1100 + s.text.length * 9));
          continue;
        }

        if (s.t === "card") {
          if (s.from === "bot") {
            setMsgs((m) => m.map((x) => (x.type !== "skip" && x.from === "me" ? { ...x, read: true } : x)));
          }
          const { t: _t, after, ...card } = s;
          setMsgs((m) => [...m, { id: id++, type: "card", ...card, time: now, read: s.from === "bot" }]);
          await sleep(after ?? 1700);
          continue;
        }

        if (s.t === "skip") {
          setMsgs((m) => [
            ...m.map((x) => (x.type !== "skip" && x.from === "me" ? { ...x, read: true } : x)),
            { id: id++, type: "skip", label: s.label },
          ]);
          // Fast-forward the clock minute by minute.
          const mins = minutesIn(s.label);
          for (let k = 0; k < mins; k++) {
            await sleep(Math.max(40, 520 / mins));
            now = addMinutes(now, 1);
            setClock(now);
          }
          await sleep(500);
          continue;
        }

        if (s.t === "notify") {
          setNotice(s.body);
          await sleep(2700);
          setNotice(null);
          await sleep(350);
          continue;
        }
      }

      setProgress(1);
      await sleep(3600);
      setSceneIndex((i) => (i + 1) % scenes.length);
    };

    play().catch((e) => {
      if (e !== CANCEL) throw e;
    });

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneIndex, runKey, paused, inView, reduced, language]);

  const choose = useCallback((i: number) => {
    setSceneIndex(i);
    setRunKey((k) => k + 1);
    setPaused(false);
  }, []);

  // Gentle 3D tilt that follows the pointer (desktop only).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const [finePointer, setFinePointer] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia)
      setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // Which bubbles start a group (get a tail).
  const tails = useMemo(() => {
    const out: Record<number, boolean> = {};
    let prev: string | null = null;
    for (const m of msgs) {
      const who = m.type === "skip" ? "skip" : m.from;
      out[m.id] = who !== prev;
      prev = who;
    }
    return out;
  }, [msgs]);

  return (
    <div
      ref={rootRef}
      aria-label={site.aria}
      role="region"
      style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {/* Stage */}
      <div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          position: "relative",
          width: "min(340px, calc(100vw - 48px))",
          perspective: 1400,
        }}
      >
        {/* Ambient glow, kept inside the column so nothing overflows on phones */}
        <motion.div
          aria-hidden
          animate={reduced ? undefined : { opacity: [0.55, 0.85, 0.55], scale: [0.96, 1.03, 0.96] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: "6% 4% 4%",
            borderRadius: "40%",
            background:
              "radial-gradient(closest-side, rgba(47,163,90,0.42), rgba(47,163,90,0.14) 60%, rgba(47,163,90,0) 100%)",
            filter: "blur(42px)",
            zIndex: 0,
          }}
        />

        <motion.div
          style={{
            position: "relative",
            zIndex: 1,
            rotateX: rotX,
            rotateY: rotY,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Hardware */}
          <div
            style={{
              position: "relative",
              borderRadius: 54,
              padding: 10,
              background: "linear-gradient(145deg, #3A3A3D 0%, #1A1A1C 38%, #0B0B0C 62%, #2B2B2E 100%)",
              boxShadow:
                "0 0 0 1.5px #4A4A4E, 0 0 0 3px #121214, 0 40px 80px -20px rgba(16,40,26,0.45), 0 18px 36px -18px rgba(0,0,0,0.5)",
            }}
          >
            {/* Side buttons */}
            {[
              { side: "left", top: 112, h: 26 },
              { side: "left", top: 156, h: 50 },
              { side: "left", top: 216, h: 50 },
              { side: "right", top: 170, h: 78 },
            ].map((b, i) => (
              <div
                key={i}
                aria-hidden
                style={{
                  position: "absolute",
                  [b.side]: -3.5,
                  top: b.top,
                  width: 3.5,
                  height: b.h,
                  borderRadius: 2,
                  background: "linear-gradient(90deg, #2A2A2D, #4B4B50)",
                }}
              />
            ))}

            {/* Screen */}
            <div
              style={{
                position: "relative",
                borderRadius: 44,
                overflow: "hidden",
                background: "#EFE7DE",
                aspectRatio: "320 / 680",
                display: "flex",
                flexDirection: "column",
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                WebkitFontSmoothing: "antialiased",
                isolation: "isolate",
              }}
            >
              {/* Status bar + dynamic island */}
              <div
                style={{
                  height: 44,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "4px 26px 0 32px",
                  background: "#F7F8FA",
                  position: "relative",
                  zIndex: 3,
                }}
              >
                <span style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: "-0.01em", color: "#000" }}>
                  {clock}
                </span>
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 10,
                    transform: "translateX(-50%)",
                    width: 98,
                    height: 28,
                    borderRadius: 20,
                    background: "#000",
                  }}
                />
                <StatusIcons />
              </div>

              {/* WhatsApp header */}
              <div
                style={{
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "6px 12px 8px 6px",
                  background: "#F7F8FA",
                  borderBottom: "0.5px solid rgba(0,0,0,0.12)",
                  position: "relative",
                  zIndex: 3,
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                  <path d="M15 4 7 12l8 8" stroke="#007AFF" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <AvatarMark size={34} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#000", letterSpacing: "-0.01em" }}>Vyalo</div>
                  <div style={{ height: 15, position: "relative", overflow: "hidden" }}>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={typing ? "typing" : "online"}
                        initial={{ y: 8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -8, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        style={{ fontSize: 11.5, color: typing ? "#1DAA61" : "#667781", position: "absolute" }}
                      >
                        {typing ? ui.typing : ui.online}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
                  <rect x="2.5" y="6.5" width="13" height="11" rx="2.5" stroke="#007AFF" strokeWidth="1.7" fill="none" />
                  <path d="M15.5 10.5 21 7.5v9l-5.5-3" stroke="#007AFF" strokeWidth="1.7" fill="none" strokeLinejoin="round" />
                </svg>
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden style={{ marginLeft: 6 }}>
                  <path
                    d="M6.6 3.5h2.6l1.4 4-1.9 1.3a11 11 0 0 0 6.5 6.5l1.3-1.9 4 1.4v2.6c0 1.2-1 2.1-2.2 2A16.5 16.5 0 0 1 4.6 5.7c-.1-1.2.8-2.2 2-2.2z"
                    stroke="#007AFF"
                    strokeWidth="1.7"
                    fill="none"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Notification banner */}
              <AnimatePresence>
                {notice && (
                  <motion.div
                    key={notice}
                    initial={{ y: -120, opacity: 0.6, scale: 0.96 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: -120, opacity: 0, transition: { duration: 0.35, ease: [0.4, 0, 1, 1] } }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    style={{
                      position: "absolute",
                      top: 46,
                      left: 8,
                      right: 8,
                      zIndex: 10,
                      borderRadius: 20,
                      padding: "10px 12px",
                      background: "rgba(246,246,248,0.86)",
                      backdropFilter: "blur(22px) saturate(180%)",
                      WebkitBackdropFilter: "blur(22px) saturate(180%)",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.18), inset 0 0 0 0.5px rgba(255,255,255,0.6)",
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                    }}
                  >
                    <div
                      aria-hidden
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 9,
                        background: "linear-gradient(180deg, #5BE584 0%, #1DAA61 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24">
                        <path
                          d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.3 20.8l4.5-1.1A8.8 8.8 0 1 0 12 3.2z"
                          fill="#fff"
                        />
                      </svg>
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                        <span style={{ fontSize: 13, fontWeight: 650, color: "#000" }}>Vyalo</span>
                        <span style={{ fontSize: 11, color: "rgba(60,60,67,0.6)" }}>{ui.now}</span>
                      </div>
                      <div style={{ fontSize: 12.6, color: "#1c1c1e", lineHeight: 1.3, marginTop: 1 }}>{notice}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Chat */}
              <div
                ref={chatRef}
                style={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: "auto",
                  overscrollBehavior: "contain",
                  scrollbarWidth: "none",
                  padding: "8px 6px 10px",
                  backgroundColor: "#EFE7DE",
                  backgroundImage: WALLPAPER,
                  backgroundSize: "180px 180px",
                }}
              >
                <div ref={chatInnerRef}>
                <div style={{ display: "flex", justifyContent: "center", margin: "4px 0 6px" }}>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 500,
                      color: "#54656F",
                      background: "rgba(255,255,255,0.92)",
                      padding: "4px 10px",
                      borderRadius: 7,
                      boxShadow: "0 1px 0.5px rgba(11,20,26,0.1)",
                    }}
                  >
                    {ui.today}
                  </span>
                </div>
                {msgs.map((m) =>
                  m.type === "skip" ? (
                    <SkipChip key={m.id} label={m.label} />
                  ) : m.type === "card" ? (
                    <CardBubble key={m.id} msg={m} tail={tails[m.id]} />
                  ) : (
                    <TextBubble key={m.id} msg={m} tail={tails[m.id]} />
                  )
                )}
                <AnimatePresence>{typing && <TypingDots key="dots" />}</AnimatePresence>
                </div>
              </div>

              {/* Composer */}
              <div
                style={{
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 8,
                  padding: "7px 8px 7px 10px",
                  background: "#F7F8FA",
                  borderTop: "0.5px solid rgba(0,0,0,0.1)",
                }}
              >
                <svg width="24" height="34" viewBox="0 0 24 24" aria-hidden style={{ flexShrink: 0 }}>
                  <path d="M12 5v14M5 12h14" stroke="#007AFF" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
                <div
                  style={{
                    flex: 1,
                    minHeight: 34,
                    maxHeight: 74,
                    overflow: "hidden",
                    borderRadius: 18,
                    background: "#fff",
                    border: "0.5px solid rgba(0,0,0,0.14)",
                    padding: "7px 12px",
                    fontSize: 14,
                    lineHeight: 1.35,
                    color: composer ? "#111B21" : "#8696A0",
                    display: "flex",
                    alignItems: "flex-end",
                  }}
                >
                  <span style={{ wordBreak: "break-word" }}>
                    {composer || ui.message}
                    {keyboard && (
                      <motion.span
                        aria-hidden
                        animate={{ opacity: [1, 1, 0, 0] }}
                        transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}
                        style={{
                          display: "inline-block",
                          width: 1.6,
                          height: 17,
                          background: "#007AFF",
                          marginLeft: 1,
                          verticalAlign: "-3px",
                        }}
                      />
                    )}
                  </span>
                </div>
                <div style={{ width: 34, height: 34, position: "relative", flexShrink: 0 }}>
                  <AnimatePresence initial={false}>
                    {composer ? (
                      <motion.div
                        key="send"
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 26 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "50%",
                          background: "#1DAA61",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                          <path d="M4 12 20 4l-6 16-2.5-6.5z" fill="#fff" />
                        </svg>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="mic"
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                          <rect x="9" y="3" width="6" height="11" rx="3" stroke="#007AFF" strokeWidth="1.8" fill="none" />
                          <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="#007AFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                        </svg>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Keyboard / home indicator */}
              <AnimatePresence initial={false}>
                {keyboard && (
                  <motion.div
                    key="kb"
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 38 }}
                    style={{ overflow: "hidden", flexShrink: 0 }}
                  >
                    <Keyboard pressed={pressed} lang={scene.phoneLang} />
                  </motion.div>
                )}
              </AnimatePresence>
              {!keyboard && <div style={{ height: 22, background: "#F7F8FA", flexShrink: 0 }} />}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  bottom: 7,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 118,
                  height: 4.5,
                  borderRadius: 3,
                  background: "#000",
                  zIndex: 4,
                }}
              />

              {/* Glass sheen */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 38%)",
                  zIndex: 5,
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Insight caption */}
      <div style={{ height: 58, marginTop: 22, width: "min(380px, calc(100vw - 48px))", position: "relative" }} aria-live="polite">
        <AnimatePresence mode="wait">
          {insight && (
            <motion.div
              key={`${language}-${insight.key}-${insight.text}`}
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                textAlign: "center",
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "#EDF7F0",
                  color: VYALO_GREEN,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  flexShrink: 0,
                }}
              >
                {insight.icon}
              </span>
              <span style={{ fontSize: 16.5, fontWeight: 650, letterSpacing: "-0.015em", color: "#111" }}>
                {insight.text}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scene chooser */}
      <div
        style={{
          marginTop: 10,
          display: "flex",
          alignItems: "center",
          gap: 5,
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: "min(420px, calc(100vw - 32px))",
        }}
      >
        {scenes.map((s, i) => {
          const active = i === sceneIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => choose(i)}
              aria-pressed={active}
              aria-label={s.tab}
              title={s.tab}
              style={{
                position: "relative",
                overflow: "hidden",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: active ? "7px 13px 7px 11px" : "7px 9px",
                minWidth: 34,
                justifyContent: "center",
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                fontSize: 12.5,
                whiteSpace: "nowrap",
                fontWeight: active ? 700 : 600,
                color: active ? "#0b3d24" : "#5f6876",
                background: active ? "#FFFFFF" : "rgba(0,0,0,0.04)",
                boxShadow: active ? "0 6px 16px rgba(0,0,0,0.08), 0 0 0 1.5px rgba(47,163,90,0.45)" : "none",
                transition: "all 220ms ease",
              }}
            >
              {active && (
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ width: `${Math.round(progress * 100)}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    height: 2.5,
                    background: VYALO_GREEN,
                    borderRadius: 2,
                  }}
                />
              )}
              <span aria-hidden>{s.icon}</span>
              {active && (
                <motion.span
                  key={s.id}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {s.tab}
                </motion.span>
              )}
            </button>
          );
        })}
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? site.play : site.pause}
            title={paused ? site.play : site.pause}
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              background: "rgba(0,0,0,0.04)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#5f6876",
            }}
          >
            {paused ? (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <path d="M2.5 1.2v9.6L10.5 6z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <rect x="2" y="1.5" width="3" height="9" rx="1" fill="currentColor" />
                <rect x="7" y="1.5" width="3" height="9" rx="1" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>

      <p style={{ marginTop: 12, fontSize: 11.5, color: "#8a919c", letterSpacing: "0.01em", textAlign: "center" }}>
        {site.demoLabel}
      </p>
    </div>
  );
}

// WhatsApp-style doodle wallpaper with Cefalù touches (fork, wave, boat,
// pin, sun, cathedral arch), very faint so bubbles stay crisp.
const WALLPAPER_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
  <g fill="none" stroke="#7a6a55" stroke-opacity="0.13" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 18v8M20 18v8M24 18v8M20 26v14"/>
    <path d="M52 30q5-6 10 0t10 0t10 0"/>
    <path d="M112 22h22l-4 7h-14zM123 22v-12l8 9"/>
    <path d="M160 52c-4.5 0-7.5 3.2-7.5 7.2 0 5.4 7.5 13.6 7.5 13.6s7.5-8.2 7.5-13.6c0-4-3-7.2-7.5-7.2z"/>
    <circle cx="40" cy="82" r="7"/><path d="M40 70v-3M40 97v-3M28 82h-3M55 82h-3"/>
    <path d="M94 104v-14a10 10 0 0 1 20 0v14M90 104h28"/>
    <path d="M18 136q5-6 10 0t10 0"/>
    <path d="M140 132h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-5 4v-4h-2a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z"/>
    <path d="M70 150l6-12 6 12M72 146h8"/>
  </g>
</svg>`;
const WALLPAPER = `url("data:image/svg+xml,${encodeURIComponent(WALLPAPER_SVG)}")`;
