export default function SmartLANProjectWebsite() {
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
    "Python",
    "Socket Programming",
    "TCP/IP",
    "Tkinter",
    "Threading",
    "Local Area Network (LAN)",
    "Client-Server Architecture",
  ];

  const futureScope = [
    "End-to-End Encryption",
    "Voice Communication",
    "Peer-to-Peer Networking",
    "Cloud Synchronization",
    "Mobile App Support",
    "Database Integration",
  ];

  const teamMembers = [
    ["RENUKA REDDY", "AM.EN.U4ECE23120"],
    ["LAKSHMI SRINIVAS NALLAM", "AM.EN.U4ECE23124"],
    ["NANDANA CK", "AM.EN.U4ECE23126"],
    ["SARAH SAJU MUHAMMED", "AM.EN.U4ECE23148"],
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="px-6 py-20 text-center border-b border-slate-800">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Smart Local Collaboration and File Sharing System using LAN Communication
          </h1>

          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-4xl mx-auto">
            A software-based local communication platform that enables multiple devices connected to the same WiFi network or hotspot to communicate and share files without relying on internet services or third-party cloud servers.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <div className="bg-blue-600 px-5 py-3 rounded-2xl shadow-lg">
              Python Socket Programming
            </div>

            <div className="bg-emerald-600 px-5 py-3 rounded-2xl shadow-lg">
              LAN Communication
            </div>

            <div className="bg-purple-600 px-5 py-3 rounded-2xl shadow-lg">
              Real-Time Messaging
            </div>
          </div>
        </div>
      </section>

      {/* Group Members */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Group Members
        </h2>

        <div className="overflow-x-auto bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800 text-cyan-400 text-xl">
                <th className="p-5 border-b border-slate-700">Name</th>
                <th className="p-5 border-b border-slate-700">
                  Roll Number
                </th>
              </tr>
            </thead>

            <tbody className="text-slate-300 text-lg">
              {teamMembers.map((member, index) => (
                <tr
                  key={index}
                  className="hover:bg-slate-800/50 transition"
                >
                  <td className="p-5 border-b border-slate-800">
                    {member[0]}
                  </td>
                  <td className="p-5 border-b border-slate-800">
                    {member[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Abstract */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-800">
          <h2 className="text-3xl font-bold mb-6">
            Project Abstract
          </h2>

          <p className="text-slate-300 leading-relaxed text-lg">
            This project demonstrates a LAN-based communication and collaboration system developed using Python socket programming. The system allows multiple users connected to the same local network to exchange messages and share files in real-time without depending on internet connectivity or third-party cloud infrastructure.
          </p>

          <p className="text-slate-300 leading-relaxed text-lg mt-4">
            The implementation focuses on core Computer Networking concepts including TCP/IP communication, client-server architecture, socket programming, multi-threading, concurrent client handling, packet-based data transfer, and local network communication.
          </p>

          <p className="text-slate-300 leading-relaxed text-lg mt-4">
            Unlike conventional messaging applications that rely on external cloud servers, this system keeps communication localized within the same network, improving privacy and reducing external data exposure.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300"
              >
                <div className="text-xl font-semibold text-cyan-400 mb-2">
                  {feature}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          System Architecture
        </h2>

        <div className="bg-slate-900 rounded-3xl p-10 border border-slate-800 shadow-xl">
          <div className="flex flex-col md:flex-row justify-center items-center gap-10 text-center">
            <div className="bg-slate-800 p-6 rounded-2xl w-52 shadow-lg">
              <h3 className="text-xl font-bold text-cyan-400">
                Client 1
              </h3>

              <p className="text-slate-300 mt-2">
                Tkinter GUI
              </p>
            </div>

            <div className="text-5xl">↔</div>

            <div className="bg-blue-700 p-8 rounded-2xl w-72 shadow-2xl">
              <h3 className="text-2xl font-bold">
                LAN Server
              </h3>

              <p className="mt-3 text-blue-100">
                Centralized TCP Socket Server handling message broadcasting and file sharing.
              </p>
            </div>

            <div className="text-5xl">↔</div>

            <div className="bg-slate-800 p-6 rounded-2xl w-52 shadow-lg">
              <h3 className="text-xl font-bold text-cyan-400">
                Client 2
              </h3>

              <p className="text-slate-300 mt-2">
                Tkinter GUI
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="px-6 py-16 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            Technologies Used
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="bg-slate-800 border border-slate-700 px-6 py-4 rounded-2xl shadow-lg text-lg"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Procedure */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Working Procedure
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Server Side
            </h3>

            <ul className="space-y-3 text-slate-300 text-lg">
              <li>• Creates TCP socket server</li>
              <li>• Accepts multiple client connections</li>
              <li>• Maintains active client list</li>
              <li>• Broadcasts messages to all users</li>
              <li>• Handles file transfer packets</li>
              <li>• Stores chat history locally</li>
              <li>• Tracks online users</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
            <h3 className="text-2xl font-bold text-emerald-400 mb-4">
              Client Side
            </h3>

            <ul className="space-y-3 text-slate-300 text-lg">
              <li>• Connects to server using IP address</li>
              <li>• Sends and receives messages</li>
              <li>• Provides GUI-based interaction</li>
              <li>• Supports file sharing</li>
              <li>• Displays timestamps and notifications</li>
              <li>• Receives synchronized chat history</li>
            </ul>
          </div>
        </div>
      </section>
      {/* Pseudocode */}
<section className="px-6 py-16 bg-slate-900/40 border-y border-slate-800">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl font-bold text-center mb-12">
      Algorithm / Pseudocode
    </h2>

    <div className="grid lg:grid-cols-2 gap-8">

      {/* Server Pseudocode */}
      <div className="bg-black rounded-3xl p-8 border border-slate-700 shadow-2xl overflow-auto">
        <h3 className="text-2xl font-bold text-cyan-400 mb-6">
          Server-Side Logic
        </h3>

        <pre className="text-green-400 text-sm leading-7 whitespace-pre-wrap">
{`START SERVER

Create TCP socket
Bind socket to HOST and PORT
Start listening for client connections

WHILE server is active:
    Accept new client connection
    Store client in active client list

    Send previous chat history to new client

    Create separate thread for client

THREAD FUNCTION:
    WHILE client connected:
        Receive message/file from client

        IF message received:
            Add timestamp
            Save to chat history
            Broadcast to all connected clients

        IF file received:
            Save file locally
            Broadcast file to clients

    Remove disconnected client
END`}
        </pre>
      </div>

      {/* Client Pseudocode */}
      <div className="bg-black rounded-3xl p-8 border border-slate-700 shadow-2xl overflow-auto">
        <h3 className="text-2xl font-bold text-emerald-400 mb-6">
          Client-Side Logic
        </h3>

        <pre className="text-green-400 text-sm leading-7 whitespace-pre-wrap">
{`START CLIENT

Input server IP address
Input username

Connect to server

Create GUI chat window

START receive thread:
    WHILE connected:
        Receive message/file

        IF message:
            Display in chat area

        IF file:
            Save file locally

WHEN user sends message:
    Send message to server

WHEN user sends file:
    Read file data
    Send file to server

WHEN user exits:
    Disconnect from server
END`}
        </pre>
      </div>

    </div>
  </div>
</section>

      {/* How to Run */}
      <section className="px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto bg-slate-900/70 rounded-3xl p-10 border border-cyan-500/20 shadow-2xl">
          <h2 className="text-4xl font-bold text-center text-cyan-400 mb-10">
            How to Run the System
          </h2>

          <div className="space-y-8 text-slate-300 text-lg">
            <div>
              <h3 className="text-2xl font-bold text-emerald-400 mb-2">
                Step 1 — Connect Devices
              </h3>
              <p>Connect all devices to the same WiFi or hotspot.</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                Step 2 — Run Server
              </h3>
              <pre className="bg-black p-5 rounded-2xl text-green-400 overflow-auto">
python server.py
              </pre>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-2">
                Step 3 — Find Server IP
              </h3>
              <pre className="bg-black p-5 rounded-2xl text-green-400 overflow-auto">
ipconfig
              </pre>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-orange-400 mb-2">
                Step 4 — Run Client
              </h3>
              <pre className="bg-black p-5 rounded-2xl text-green-400 overflow-auto">
python gui_client.py
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Project Output Screenshots
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-2xl">
              <img
                src="/chat_output.png"
                alt="Chat Output"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <p className="mt-4 text-slate-300">Chat window output.</p>
            </div>

            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-2xl">
              <img
                src="/file_transfer.png"
                alt="File Transfer"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <p className="mt-4 text-slate-300">File sharing output.</p>
            </div>

            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-2xl">
              <img
                src="/ip_window.png"
                alt="IP Window"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <p className="mt-4 text-slate-300">IP address input window.</p>
            </div>

            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-2xl">
              <img
                src="/username_window.png"
                alt="Username Window"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <p className="mt-4 text-slate-300">Username input window.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope */}
      <section className="px-6 py-16 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Future Scope
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {futureScope.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-lg"
              >
                <h3 className="text-xl font-semibold text-purple-400">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="px-6 py-20 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">
          Conclusion
        </h2>

        <p className="text-lg text-slate-300 leading-relaxed">
          The Smart Local Collaboration and File Sharing System successfully demonstrates how Local Area Network communication and Python socket programming can be used to create a real-time messaging and file-sharing platform without depending on internet connectivity or cloud infrastructure.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 text-center text-slate-400">
        <p className="text-lg font-semibold">
          Computer Networks Theory Project
        </p>

        <p className="mt-2">
          Smart Local Collaboration and File Sharing System using LAN Communication
        </p>
      </footer>
    </div>
  );
}
