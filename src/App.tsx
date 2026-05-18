import NetworkBackground from "./components/NetworkBackground";
import { motion } from "framer-motion";

// ── COLOUR TOKENS ──────────────────────────────────────────────
// bg:       #020617   (slate-950)
// surface:  #0f172a   (slate-900)
// primary:  #eab308   (yellow-500  — neon yellow)
// bright:   #facc15   (yellow-400  — highlight)
// accent:   #f59e0b   (amber-400)
// text:     #e2e8f0
// muted:    #64748b
// ──────────────────────────────────────────────────────────────

// ── GLASS CARD — Tailwind className string ─────────────────────
// bg-slate-950/70 default → readable; group-hover:bg-transparent → WebGL shows through
const gc = `
  group relative
  bg-slate-950/70
  backdrop-blur-md
  border border-yellow-400/10
  rounded-2xl overflow-hidden
  transition-all duration-500
  hover:border-yellow-400/35
  hover:bg-transparent
  hover:shadow-[0_0_55px_rgba(234,179,8,0.14)]
  before:absolute before:inset-0
  before:bg-black/25 before:backdrop-blur-md
  before:transition-all before:duration-500
  hover:before:bg-transparent hover:before:backdrop-blur-0
`;

// Fog overlay div — visible by default, dissolves on hover
const Fog = () => (
  <div
    className={`absolute inset-0 bg-slate-950/60 group-hover:bg-transparent transition-all duration-300 pointer-events-none rounded-2xl`}
  />
);

// Hover glow overlay
const Glow = ({ from = "from-yellow-400/10", to = "to-amber-500/10" }) => (
  <div
    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-br ${from} via-transparent ${to} pointer-events-none`}
  />
);

export default function SmartLANProjectWebsite() {
  const teamMembers = [
    ["RENUKA REDDY", "AM.EN.U4ECE23120"],
    ["LAKSHMI SRINIVAS NALLAM", "AM.EN.U4ECE23124"],
    ["NANDANA CK", "AM.EN.U4ECE23126"],
    ["SAKSHI JHA", "AM.EN.U4ECE23146"],
    ["SARAH SAJU MUHAMMED", "AM.EN.U4ECE23148"],
  ];

  const networkingConcepts = [
    {
      title: "TCP/IP Protocol",
      accent: "#facc15",
      content:
        "TCP ensures reliable, ordered, and error-checked delivery of data between the server and clients. Every message and file packet is transmitted over a persistent TCP connection so no data is lost or delivered out of order. IP addressing lets devices on the same LAN uniquely identify and communicate with each other without routing through external networks.",
    },
    {
      title: "Socket Programming",
      accent: "#f59e0b",
      content:
        "Sockets are the fundamental endpoints of two-way network communication. This project uses Python's socket library to create a server socket that binds to a specific IP and PORT, and client sockets that connect to that address. Data is exchanged through send() and recv() calls, enabling both text messages and binary file data to flow between machines on the same LAN.",
    },
    {
      title: "Client-Server Architecture",
      accent: "#facc15",
      content:
        "The system follows a centralized client-server model. One machine runs the server — it accepts connections, maintains a list of all active clients, and broadcasts messages and files to every connected user. Clients communicate exclusively through the server, never directly with each other.",
    },
    {
      title: "Multithreading",
      accent: "#f59e0b",
      content:
        "To handle multiple clients simultaneously the server spawns a new thread for each client that connects. This lets the server listen to and respond to multiple clients at the same time without blocking. Python's threading module is used here, making the system capable of concurrent, non-blocking real-time communication.",
    },
    {
      title: "LAN Communication",
      accent: "#facc15",
      content:
        "All communication occurs entirely within a Local Area Network — devices on the same WiFi router or mobile hotspot. The server's local IP (e.g. 192.168.x.x) is used by clients to connect. Data travels only within the local network, making it faster than internet-routed messaging and fully isolated from external infrastructure.",
    },
    {
      title: "Packet-Based Data Transfer",
      accent: "#f59e0b",
      content:
        "Both messages and files are transmitted as structured data packets. Text messages are UTF-8 encoded strings; file transfers send the filename, file size, and raw binary content in sequential packets. The receiver reconstructs the file by reading the expected byte count, mirroring how real-world protocols handle heterogeneous data over a single socket.",
    },
  ];

  const features = [
    "Real-time LAN Messaging",
    "Multi-client Communication",
    "File Sharing over LAN",
    "Persistent Chat History",
    "Timestamped Messages",
    "User Join/Leave Notifications",
    "Online User Count",
    "Socket Programming using TCP/IP",
    "Thread-based Concurrent Client Handling",
    "Local Network Privacy without Cloud Dependency",
  ];

  const technologies = [
    { name: "Python", y: true },
    { name: "Socket Programming", y: false },
    { name: "TCP/IP", y: true },
    { name: "Tkinter", y: false },
    { name: "Threading", y: true },
    { name: "Local Area Network (LAN)", y: false },
    { name: "Client-Server Architecture", y: true },
  ];

  const advantages = [
    {
      title: "No Internet Required",
      desc: "Works entirely within a local network — communication continues even without internet access.",
      icon: "🔌",
    },
    {
      title: "Low Latency",
      desc: "Messages travel only within the LAN, resulting in near-instant delivery compared to cloud-based systems.",
      icon: "⚡",
    },
    {
      title: "Privacy by Design",
      desc: "No data ever leaves the local network. No external servers, no cloud storage, no third-party exposure.",
      icon: "🔒",
    },
    {
      title: "Lightweight Architecture",
      desc: "Runs on any Python-capable device with minimal CPU and memory usage — no heavy frameworks or cloud SDKs needed.",
      icon: "🪶",
    },
    {
      title: "Scalable Multi-User Support",
      desc: "The thread-per-client model allows multiple users to join simultaneously without degrading performance.",
      icon: "📡",
    },
    {
      title: "Zero Cloud Dependency",
      desc: "Completely self-hosted. No subscription, no API keys, no server costs — just run the script and communicate.",
      icon: "🖥️",
    },
  ];

  const futureScope = [
    {
      title: "End-to-End Encryption",
      desc: "Encrypt all messages and files so only intended recipients can read them, even on a shared LAN.",
    },
    {
      title: "Voice Communication",
      desc: "Extend the system with real-time audio streaming between connected users using UDP sockets.",
    },
    {
      title: "Peer-to-Peer Networking",
      desc: "Remove the centralized server and allow devices to communicate directly in a mesh topology.",
    },
    {
      title: "Cloud Synchronization",
      desc: "Optionally sync chat history and files to cloud storage when internet is available.",
    },
    {
      title: "Mobile App Support",
      desc: "Build Android and iOS clients that can join the same LAN session from a mobile app.",
    },
    {
      title: "Database Integration",
      desc: "Persist chat history and user data in a local SQLite or PostgreSQL database for long-term storage.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 overflow-x-hidden cursor-crosshair">
      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden px-6 py-24 text-center border-b border-yellow-400/10">
        <NetworkBackground />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-block text-[0.65rem] tracking-[0.18em] uppercase text-yellow-400 border border-yellow-400/25 px-4 py-1.5 rounded-full mb-5 bg-yellow-400/5">
            Computer Networks Theory Project
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-5 text-slate-100 drop-shadow-[0_0_30px_rgba(234,179,8,0.45)]">
            Smart Local Collaboration and{" "}
            <span className="text-yellow-400">File Sharing System</span> using
            LAN Communication
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed max-w-3xl mx-auto mb-10">
            A software-based local communication platform that enables multiple
            devices connected to the same WiFi network or hotspot to communicate
            and share files without relying on internet services or third-party
            cloud servers.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Python Socket Programming", y: true },
              { label: "LAN Communication", y: false },
              { label: "Real-Time Messaging", y: true },
            ].map((b, i) => (
              <span
                key={i}
                className={`px-5 py-2 rounded-full text-sm font-medium border ${b.y ? "border-yellow-400/40 bg-yellow-400/10 text-yellow-300" : "border-amber-500/40 bg-amber-500/10 text-amber-400"}`}
              >
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 01. GROUP MEMBERS ═════════════════════════════════════ */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <SH number="01" title="Group Members" />
        <div className={`${gc} shadow-2xl`}>
          <Fog />
          <Glow />
          <table className="w-full text-left border-collapse relative z-10">
            <thead>
              <tr className="bg-slate-800/80 border-b border-yellow-400/15">
                <th className="p-5 text-yellow-400 text-sm font-semibold uppercase tracking-widest">
                  Name
                </th>
                <th className="p-5 text-yellow-400 text-sm font-semibold uppercase tracking-widest">
                  Roll Number
                </th>
              </tr>
            </thead>
            <tbody className="text-slate-300 text-base">
              {teamMembers.map((m, i) => (
                <tr
                  key={i}
                  className="border-b border-slate-800/60 hover:bg-yellow-400/5 transition-colors"
                >
                  <td className="p-5 font-medium">{m[0]}</td>
                  <td className="p-5 font-mono text-slate-400">{m[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ══ 02. INTRODUCTION ══════════════════════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-y border-yellow-400/8">
        <div className="max-w-5xl mx-auto">
          <SH number="02" title="Introduction" />
          <div className="grid md:grid-cols-2 gap-6">
            <div className={`${gc} p-7 shadow-xl`}>
              <Fog />
              <Glow />
              <div className="relative z-10">
                <h3 className="text-yellow-400 font-semibold text-lg mb-4">
                  The Need for Local Communication
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  Modern communication systems are heavily dependent on internet
                  connectivity and cloud infrastructure. While this works well
                  in most scenarios, it introduces challenges around latency,
                  privacy, data sovereignty, and availability during outages. In
                  many environments — classrooms, offices, hospitals, or field
                  operations — a fast and private local communication channel is
                  far more practical than routing everything through external
                  servers.
                </p>
              </div>
            </div>
            <div className={`${gc} p-7 shadow-xl`}>
              <Fog />
              <Glow from="from-amber-400/10" to="to-yellow-500/10" />
              <div className="relative z-10">
                <h3 className="text-amber-400 font-semibold text-lg mb-4">
                  What This Project Does
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  This project implements a fully offline, LAN-based messaging
                  and file-sharing platform using Python socket programming.
                  Devices on the same WiFi network or hotspot can exchange
                  messages and files in real time — no internet required. Built
                  on TCP/IP, client-server architecture, and multithreading, it
                  runs entirely on the local network without any cloud
                  dependency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 03. PROBLEM STATEMENT ═════════════════════════════════ */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <SH number="03" title="Problem Statement" />
        <div className="grid md:grid-cols-2 gap-6">
          <div className={`${gc} p-7 shadow-xl`}>
            <Fog />
            <Glow from="from-red-400/8" to="to-orange-500/8" />
            <div className="relative z-10">
              <h3 className="text-red-400 font-semibold text-lg mb-5">
                Existing Problems
              </h3>
              <ul className="space-y-4">
                {[
                  [
                    "Internet dependency",
                    "Most platforms require active internet, making them unavailable during outages.",
                  ],
                  [
                    "Cloud privacy concerns",
                    "Messages routed through external servers expose sensitive data to third parties.",
                  ],
                  [
                    "Unnecessary latency",
                    "Data traveling to remote servers introduces delays even when both devices share the same network.",
                  ],
                  [
                    "No offline local collaboration",
                    "No standard lightweight tool exists for real-time peer communication in a closed local environment.",
                  ],
                ].map(([t, d], i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm text-slate-400 leading-relaxed"
                  >
                    <span className="text-red-400 mt-0.5 shrink-0">✗</span>
                    <span>
                      <strong className="text-slate-200">{t} — </strong>
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={`${gc} p-7 shadow-xl`}>
            <Fog />
            <Glow />
            <div className="relative z-10">
              <h3 className="text-yellow-400 font-semibold text-lg mb-5">
                Proposed Solution
              </h3>
              <ul className="space-y-4">
                {[
                  [
                    "Purely local communication",
                    "All data stays within the LAN, accessible only to devices on the same network.",
                  ],
                  [
                    "No external servers",
                    "The system runs entirely on the user's own hardware — no cloud infrastructure required.",
                  ],
                  [
                    "Real-time messaging & file sharing",
                    "Instant message broadcasting and binary file transfer between all connected clients.",
                  ],
                  [
                    "Works without internet",
                    "As long as devices share a WiFi network or hotspot, the system operates independently.",
                  ],
                ].map(([t, d], i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm text-slate-400 leading-relaxed"
                  >
                    <span className="text-yellow-400 mt-0.5 shrink-0">✓</span>
                    <span>
                      <strong className="text-slate-200">{t} — </strong>
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 04. THEORY & NETWORKING CONCEPTS ══════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-y border-yellow-400/8">
        <div className="max-w-6xl mx-auto">
          <SH number="04" title="Theory & Networking Concepts" />
          <p className="text-center text-slate-500 text-sm mb-10">
            The core computer networking principles that power this system.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {networkingConcepts.map((c, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className={`${gc} p-6 shadow-lg`}
              >
                <Fog />
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br ${i % 2 === 0 ? "from-yellow-400/10 to-amber-500/8" : "from-amber-400/10 to-yellow-500/8"}`}
                />
                <div className="relative z-10">
                  <div
                    className="w-7 h-0.5 mb-4 rounded-full"
                    style={{ backgroundColor: c.accent }}
                  />
                  <h3
                    className="font-semibold text-base mb-3"
                    style={{ color: c.accent }}
                  >
                    {c.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {c.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 05. KEY FEATURES ══════════════════════════════════════ */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <SH number="05" title="Key Features" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className={`${gc} p-5 shadow-md`}
            >
              <Fog />
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br ${i % 2 === 0 ? "from-yellow-400/8 to-transparent" : "from-amber-400/8 to-transparent"}`}
              />
              <div className="relative z-10 flex items-center gap-3">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: i % 2 === 0 ? "#facc15" : "#f59e0b",
                  }}
                />
                <span className="text-slate-300 text-sm font-medium">{f}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ 06. TECHNOLOGIES USED ══════════════════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-y border-yellow-400/8">
        <div className="max-w-4xl mx-auto">
          <SH number="06" title="Technologies Used" />
          <div className={`${gc} p-10 shadow-2xl`}>
            <Fog />
            <Glow />
            <div className="relative z-10 flex flex-wrap justify-center gap-3">
              {technologies.map((t, i) => (
                <span
                  key={i}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium border bg-slate-800/80 ${t.y ? "border-yellow-400/30 text-yellow-300" : "border-amber-400/30 text-amber-400"}`}
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 07. SYSTEM ARCHITECTURE ════════════════════════════════ */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <SH number="07" title="System Architecture" />
        <div className={`${gc} p-10 shadow-2xl`}>
          <Fog />
          <Glow />
          <div className="relative z-10">
            <div className="flex flex-wrap justify-center items-center gap-6 text-center">
              <ArchNode
                label="Client 1"
                sub="Tkinter GUI"
                color="#facc15"
                bg="rgba(234,179,8,0.07)"
              />
              <span className="text-yellow-400/40 text-3xl font-thin">⟷</span>
              <div className="bg-yellow-400/10 border-2 border-yellow-400/40 rounded-2xl p-7 min-w-[190px] shadow-[0_0_30px_rgba(234,179,8,0.12)]">
                <div className="text-[0.6rem] text-yellow-400 tracking-[0.15em] uppercase mb-1">
                  Centralized Hub
                </div>
                <div className="text-yellow-300 font-bold text-xl">
                  LAN Server
                </div>
                <div className="text-slate-500 text-xs mt-1">
                  TCP Socket Server
                </div>
              </div>
              <span className="text-yellow-400/40 text-3xl font-thin">⟷</span>
              <ArchNode
                label="Client 2"
                sub="Tkinter GUI"
                color="#f59e0b"
                bg="rgba(245,158,11,0.07)"
              />
              <ArchNode
                label="Client N"
                sub="Tkinter GUI"
                color="#f59e0b"
                bg="rgba(245,158,11,0.07)"
              />
            </div>
            <p className="text-center text-slate-600 text-xs mt-8">
              All devices must be connected to the same WiFi network or mobile
              hotspot
            </p>
          </div>
        </div>
      </section>

      {/* ══ 08. HOW DATA TRAVELS ═══════════════════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-y border-yellow-400/8">
        <div className="max-w-5xl mx-auto">
          <SH number="08" title="How Data Travels" />
          <div className={`${gc} p-8 shadow-2xl`}>
            <Fog />
            <Glow />
            <div className="relative z-10">
              {/* Flow strip */}
              <div className="flex flex-wrap justify-center items-center gap-2 mb-8">
                {[
                  { label: "Client sends message", y: true },
                  null,
                  { label: "Server receives packet", y: false },
                  null,
                  { label: "Timestamp & log added", y: true },
                  null,
                  { label: "Broadcast to all clients", y: false },
                ].map((step, i) =>
                  step === null ? (
                    <span key={i} className="text-slate-700 text-lg">
                      →
                    </span>
                  ) : (
                    <div
                      key={i}
                      className={`px-4 py-2 rounded-lg text-xs font-medium border ${step.y ? "border-yellow-400/30 bg-yellow-400/10 text-yellow-300" : "border-amber-400/30 bg-amber-400/10 text-amber-300"}`}
                    >
                      {step.label}
                    </div>
                  ),
                )}
              </div>
              {/* Detail cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Text Message",
                    detail:
                      "UTF-8 encoded string with username and timestamp, broadcast to all active clients.",
                    y: true,
                  },
                  {
                    label: "File Transfer",
                    detail:
                      "Filename + size header sent first, followed by raw binary content in sequential chunks.",
                    y: false,
                  },
                  {
                    label: "Join / Leave",
                    detail:
                      "System notifications broadcast to all clients when a user connects or disconnects.",
                    y: true,
                  },
                  {
                    label: "Chat History",
                    detail:
                      "Full history sent to each new client immediately upon successful connection.",
                    y: false,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-slate-900/60 border border-slate-800/60 rounded-xl p-4"
                  >
                    <div
                      className={`text-xs font-semibold mb-2 ${item.y ? "text-yellow-400" : "text-amber-400"}`}
                    >
                      {item.label}
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 09. WORKING PROCEDURE ══════════════════════════════════ */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <SH number="09" title="Working Procedure" />
        <div className="grid md:grid-cols-2 gap-6">
          {/* Server Side */}
          <div className={`${gc} p-7 shadow-xl`}>
            <Fog />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br from-yellow-400/10 via-transparent to-amber-500/8" />
            <div className="relative z-10">
              <h3 className="text-yellow-400 font-bold text-xl mb-5">
                Server Side
              </h3>
              <ul className="space-y-2.5">
                {[
                  "Creates TCP socket server and binds to HOST and PORT",
                  "Listens for and accepts multiple incoming client connections",
                  "Maintains a live list of all active connected clients",
                  "Broadcasts messages to every connected user",
                  "Handles incoming file transfer packets and saves locally",
                  "Stores and serves persistent chat history",
                  "Tracks and reports online user count",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-sm text-slate-400 leading-relaxed"
                  >
                    <span className="text-yellow-400 shrink-0 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Client Side */}
          <div className={`${gc} p-7 shadow-xl`}>
            <Fog />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br from-amber-400/10 via-transparent to-yellow-500/8" />
            <div className="relative z-10">
              <h3 className="text-amber-400 font-bold text-xl mb-5">
                Client Side
              </h3>
              <ul className="space-y-2.5">
                {[
                  "Connects to server using the server's local IP address",
                  "Inputs a username to identify themselves in the session",
                  "Receives and displays full chat history on connection",
                  "Sends and receives messages in real time via a dedicated thread",
                  "Provides a Tkinter-based GUI for interaction",
                  "Supports file selection and transfer to the server",
                  "Displays timestamps, join/leave notifications, and online count",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-sm text-slate-400 leading-relaxed"
                  >
                    <span className="text-amber-400 shrink-0 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 10. ALGORITHM / PSEUDOCODE ════════════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-y border-yellow-400/8">
        <div className="max-w-6xl mx-auto">
          <SH number="10" title="Algorithm / Pseudocode" />
          <div className="grid lg:grid-cols-2 gap-6">
            <div className={`${gc} shadow-2xl overflow-hidden`}>
              <Fog />
              <Glow />
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-yellow-400/10 bg-slate-900/60">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="text-yellow-400 font-semibold text-sm">
                    Server-Side Logic
                  </span>
                </div>
                <pre className="text-yellow-300/80 text-xs leading-loose p-6 overflow-x-auto whitespace-pre-wrap">{`START SERVER

Create TCP socket
Bind socket to HOST and PORT
Start listening for connections

WHILE server is active:
    Accept new client connection
    Add client to active list
    Send chat history to new client
    Spawn new thread for client

THREAD FUNCTION (per client):
    WHILE client is connected:
        Receive data from client

        IF message received:
            Add timestamp
            Append to chat history
            Broadcast to all clients

        IF file received:
            Save file locally
            Notify all clients

    Remove client from active list
END`}</pre>
              </div>
            </div>
            <div className={`${gc} shadow-2xl overflow-hidden`}>
              <Fog />
              <Glow from="from-amber-400/10" to="to-yellow-500/10" />
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-amber-400/10 bg-slate-900/60">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-amber-400 font-semibold text-sm">
                    Client-Side Logic
                  </span>
                </div>
                <pre className="text-amber-300/80 text-xs leading-loose p-6 overflow-x-auto whitespace-pre-wrap">{`START CLIENT

Prompt for server IP address
Prompt for username

Connect to server via TCP socket

Initialize Tkinter GUI window

START receive thread:
    WHILE connected:
        Receive data from server

        IF message:
            Display in chat area

        IF file:
            Save to local directory

ON user sends message:
    Encode and send to server

ON user sends file:
    Read binary file data
    Send to server

ON user exits:
    Close socket connection
END`}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 11. HOW TO RUN ════════════════════════════════════════ */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <SH number="11" title="How to Run the System" />
        <div className={`${gc} p-8 shadow-2xl`}>
          <Fog />
          <Glow />
          <div className="relative z-10 space-y-7">
            {[
              {
                n: "01",
                title: "Connect Devices",
                c: "text-yellow-400",
                desc: "Connect all devices to the same WiFi network or mobile hotspot.",
                code: null,
              },
              {
                n: "02",
                title: "Start the Server",
                c: "text-yellow-400",
                desc: "Run the server script on the host machine.",
                code: "python server.py",
              },
              {
                n: "03",
                title: "Find the Server IP",
                c: "text-amber-400",
                desc: "On the server machine, run the following and note the IPv4 address.",
                code: "ipconfig",
              },
              {
                n: "04",
                title: "Launch the Client",
                c: "text-amber-400",
                desc: "Run the client script on each device, then enter the server IP and a username.",
                code: "python gui_client.py",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-5">
                <div
                  className={`${item.c} font-bold font-mono text-xl opacity-30 shrink-0 mt-0.5`}
                >
                  {item.n}
                </div>
                <div className="flex-1">
                  <div className={`${item.c} font-semibold mb-1`}>
                    {item.title}
                  </div>
                  <p className="text-slate-400 text-sm mb-2">{item.desc}</p>
                  {item.code && (
                    <pre className="bg-[#020617] border border-slate-800/60 rounded-lg px-4 py-3 text-yellow-300/80 text-sm">
                      {item.code}
                    </pre>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 12. SCREENSHOTS ═══════════════════════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-y border-yellow-400/8">
        <div className="max-w-6xl mx-auto">
          <SH number="12" title="Project Output Screenshots" />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                src: "/chat_output.png",
                alt: "Chat Output",
                caption:
                  "Real-time chat window showing messages from multiple users with timestamps.",
              },
              {
                src: "/file_transfer.png",
                alt: "File Transfer",
                caption:
                  "File sharing in action — a file successfully sent and received over the LAN.",
              },
              {
                src: "/ip_window.png",
                alt: "IP Window",
                caption:
                  "IP address input window displayed when the client application starts.",
              },
              {
                src: "/username_window.png",
                alt: "Username Window",
                caption:
                  "Username entry prompt shown before joining the chat session.",
              },
            ].map((sc, i) => (
              <div key={i} className={`${gc} shadow-xl overflow-hidden`}>
                <Fog />
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br ${i % 2 === 0 ? "from-yellow-400/8" : "from-amber-400/8"} to-transparent`}
                />
                <div className="relative z-10">
                  <img
                    src={sc.src}
                    alt={sc.alt}
                    className="w-full h-52 object-cover"
                  />
                  <p className="px-5 py-4 text-slate-400 text-xs leading-relaxed">
                    {sc.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 13. VIDEO DEMONSTRATION ════════════════════════════════ */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <SH number="13" title="Video Demonstration" />
        <p className="text-center text-slate-500 text-sm mb-8">
          A full walkthrough — server startup, client connection, messaging, and
          file transfer.
        </p>
        <div className={`${gc} shadow-2xl overflow-hidden`}>
          <Fog />
          <Glow />
          <div className="relative z-10">
            <div className="w-full aspect-video bg-[#020617] flex flex-col items-center justify-center gap-4">
              {/* OPTION 1 — YouTube: uncomment + replace YOUR_VIDEO_ID */}
              {/* <iframe className="w-full h-full border-0" src="https://www.youtube.com/embed/YOUR_VIDEO_ID" title="SmartLAN Demo" allowFullScreen /> */}
              {/* OPTION 2 — Local file */}
              <video className="w-full h-full" controls>
                <source src="/demo_video.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="grid grid-cols-4 divide-x divide-slate-800/60 border-t border-yellow-400/10">
              {[
                "Server Startup",
                "Client Connection",
                "Real-Time Messaging",
                "File Transfer",
              ].map((label, i) => (
                <div
                  key={i}
                  className={`py-3 text-center text-xs font-medium ${
                    i % 2 === 0 ? "text-yellow-400" : "text-amber-400"
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 14. ADVANTAGES ════════════════════════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-y border-yellow-400/8">
        <div className="max-w-6xl mx-auto">
          <SH number="14" title="Advantages" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {advantages.map((adv, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.22 }}
                className={`${gc} p-6 shadow-lg`}
              >
                <Fog />
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br ${i % 2 === 0 ? "from-yellow-400/10 to-transparent" : "from-amber-400/10 to-transparent"}`}
                />
                <div className="relative z-10">
                  <div className="text-3xl mb-3">{adv.icon}</div>
                  <h3
                    className={`font-semibold text-sm mb-2 ${i % 2 === 0 ? "text-yellow-400" : "text-amber-400"}`}
                  >
                    {adv.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 15. FUTURE SCOPE ══════════════════════════════════════ */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <SH number="15" title="Future Scope" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {futureScope.map((item, i) => (
            <div
              key={i}
              className={`${gc} p-6 shadow-lg`}
              style={{
                borderLeftWidth: "3px",
                borderLeftColor: i % 2 === 0 ? "#facc15" : "#f59e0b",
              }}
            >
              <Fog />
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none bg-gradient-to-br ${i % 2 === 0 ? "from-yellow-400/8 to-transparent" : "from-amber-400/8 to-transparent"}`}
              />
              <div className="relative z-10">
                <h3 className="text-slate-200 font-semibold text-sm mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ 16. CONCLUSION ════════════════════════════════════════ */}
      <section className="px-6 py-16 bg-slate-950/40 border-t border-yellow-400/8">
        <div className="max-w-3xl mx-auto">
          <SH number="16" title="Conclusion" />
          <div className={`${gc} p-10 shadow-2xl text-center`}>
            <Fog />
            <Glow />
            <p className="relative z-10 text-slate-400 leading-relaxed text-sm">
              The Smart Local Collaboration and File Sharing System successfully
              demonstrates how Local Area Network communication and Python
              socket programming can be used to create a real-time messaging and
              file-sharing platform without depending on internet connectivity
              or cloud infrastructure. The project puts foundational networking
              concepts — TCP/IP, socket programming, client-server architecture,
              and multithreading — into a working, practical application with
              real utility in offline or privacy-sensitive environments.
            </p>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ════════════════════════════════════════════════ */}
      <footer className="border-t border-yellow-400/8 py-8 text-center">
        <p className="text-slate-700 text-xs">
          Computer Networks Theory Project — B.Tech ECE
        </p>
        <p className="text-slate-800 text-xs mt-1">
          Smart Local Collaboration and File Sharing System using LAN
          Communication
        </p>
      </footer>
    </div>
  );
}

/* ── SECTION HEADING ──────────────────────────────────────────── */
function SH({ number, title }: { number: string; title: string }) {
  return (
    <div className="text-center mb-10">
      <div className="text-[0.6rem] text-slate-800 tracking-[0.25em] uppercase font-mono mb-1">
        {number}
      </div>
      <h2 className="text-3xl font-bold text-slate-100">{title}</h2>
      <div className="w-9 h-0.5 mx-auto mt-3 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500" />
    </div>
  );
}

/* ── ARCH NODE ────────────────────────────────────────────────── */
function ArchNode({
  label,
  sub,
  color,
  bg,
}: {
  label: string;
  sub: string;
  color: string;
  bg: string;
}) {
  return (
    <div
      style={{
        backgroundColor: bg,
        border: `1px solid ${color}25`,
        borderRadius: "0.875rem",
        padding: "1.25rem 1.75rem",
        textAlign: "center",
        minWidth: "130px",
      }}
    >
      <div
        style={{
          fontSize: "0.6rem",
          color,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "0.35rem",
        }}
      >
        {label}
      </div>
      <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.9rem" }}>
        {sub}
      </div>
    </div>
  );
}
