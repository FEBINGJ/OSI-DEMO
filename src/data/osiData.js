export const osiLayers = [
  {
    level: 7,
    name: "Application",
    colorVar: "var(--layer-7)",
    pdu: "Data",
    protocols: ["HTTP", "HTTPS", "FTP", "DNS", "SMTP"],
    description: "Network applications and user interfaces.",
    eli5: "The screen where you type your message and hit send.",
    actionSender: "Generates the actual data/message.",
    actionReceiver: "Displays the received message to the user.",
    headerAdded: "App Header (HTTP Request/Response)",
    narration: "I'm your message, just plain data starting my journey.",
    headerFields: [
      { field: "Method", value: "POST /send" },
      { field: "Host", value: "www.example.com" },
      { field: "Content-Type", value: "application/json" }
    ],
    interviewQuestions: [
      { q: "What does the Application layer do?", a: "It provides network services directly to the user's application (like a web browser)." },
      { q: "Is HTTP a stateless protocol?", a: "Yes, HTTP itself is stateless; session state must be maintained via cookies or tokens." }
    ]
  },
  {
    level: 6,
    name: "Presentation",
    colorVar: "var(--layer-6)",
    pdu: "Data",
    protocols: ["SSL/TLS", "JPEG", "MPEG", "ASCII"],
    description: "Data formatting, encryption, and compression.",
    eli5: "Translating and scrambling the message so it's safe to send.",
    actionSender: "Encrypts and formats the data.",
    actionReceiver: "Decrypts and decodes the data.",
    headerAdded: "Pres Header (Encryption info)",
    narration: "Now I'm encrypted and formatted into a standard syntax.",
    headerFields: [
      { field: "Record Type", value: "23 (Application Data)" },
      { field: "Version", value: "TLS 1.2" },
      { field: "Length", value: "1042 bytes" }
    ],
    interviewQuestions: [
      { q: "Where does SSL/TLS encryption happen?", a: "Historically at the Presentation layer (Layer 6), though technically it sits between App and Transport layers in TCP/IP." },
      { q: "What is data translation?", a: "Converting data from a system-specific format to a standard network format (e.g., EBCDIC to ASCII)." }
    ]
  },
  {
    level: 5,
    name: "Session",
    colorVar: "var(--layer-5)",
    pdu: "Data",
    protocols: ["NetBIOS", "RPC", "PPTP"],
    description: "Establishes, maintains, and terminates connections.",
    eli5: "Calling the other computer to say 'I have a message for you'.",
    actionSender: "Opens a communication session.",
    actionReceiver: "Closes the session after data is received.",
    headerAdded: "Session Header (Sync points)",
    narration: "I've started a session dialogue so the other side knows I'm coming.",
    headerFields: [
      { field: "Session ID", value: "8F4A2B19" },
      { field: "Dialog Type", value: "Full-Duplex" },
      { field: "Sync Point", value: "0x00A1" }
    ],
    interviewQuestions: [
      { q: "What is the purpose of the Session layer?", a: "It establishes, manages, and terminates dialogues between interacting applications." },
      { q: "What is a sync point?", a: "A checkpoint inserted into data streams so that if a crash occurs, only data after the last checkpoint needs to be retransmitted." }
    ]
  },
  {
    level: 4,
    name: "Transport",
    colorVar: "var(--layer-4)",
    pdu: "Segment / Datagram",
    protocols: ["TCP", "UDP"],
    description: "End-to-end connections, reliability, and flow control.",
    eli5: "Splitting a long letter into numbered pages so nothing gets lost.",
    actionSender: "Breaks data into segments, adds source/dest ports.",
    actionReceiver: "Reassembles segments into data, checks for missing pieces.",
    headerAdded: "Transport Header (Src Port, Dest Port, Seq Num)",
    narration: "I'm a segment now! Got my source and destination ports attached.",
    headerFields: [
      { field: "Source Port", value: "54321" },
      { field: "Dest Port", value: "443" },
      { field: "Sequence Num", value: "1005" },
      { field: "Flags", value: "ACK, PSH" },
      { field: "Window Size", value: "65535" }
    ],
    interviewQuestions: [
      { q: "Difference between TCP and UDP?", a: "TCP is connection-oriented, reliable, and guarantees delivery. UDP is connectionless, faster, but does not guarantee delivery." },
      { q: "What is flow control?", a: "Preventing a fast sender from overwhelming a slow receiver, typically using a sliding window mechanism." }
    ]
  },
  {
    level: 3,
    name: "Network",
    colorVar: "var(--layer-3)",
    pdu: "Packet",
    protocols: ["IP", "ICMP", "IPsec", "IGMP"],
    description: "Logical addressing and routing.",
    eli5: "Putting the pages in envelopes and writing the postal addresses (IP).",
    actionSender: "Adds source and destination IP addresses.",
    actionReceiver: "Checks if the destination IP matches its own.",
    headerAdded: "Network Header (Src IP, Dest IP)",
    narration: "I'm a packet! A router just checked my IP to find the best path.",
    headerFields: [
      { field: "Source IP", value: "192.168.1.50" },
      { field: "Dest IP", value: "104.21.75.12" },
      { field: "TTL", value: "64" },
      { field: "Protocol", value: "6 (TCP)" }
    ],
    interviewQuestions: [
      { q: "What is logical addressing?", a: "Using software-assigned IP addresses that route packets across different networks." },
      { q: "What does a Router do?", a: "It reads the destination IP address and determines the best path to forward the packet." }
    ]
  },
  {
    level: 2,
    name: "Data Link",
    colorVar: "var(--layer-2)",
    pdu: "Frame",
    protocols: ["Ethernet", "MAC", "ARP", "VLAN"],
    description: "Physical addressing and error checking.",
    eli5: "Giving the envelopes to the mail truck with a tracking number.",
    actionSender: "Adds MAC addresses and FCS trailer for error checking.",
    actionReceiver: "Checks FCS trailer for errors, strips MAC addresses.",
    headerAdded: "Frame Header (MAC) + Trailer (FCS)",
    narration: "I'm a frame! My MAC address tells the switch exactly which device to hit.",
    headerFields: [
      { field: "Dest MAC", value: "00:1A:2B:3C:4D:5E" },
      { field: "Source MAC", value: "A1:B2:C3:D4:E5:F6" },
      { field: "EtherType", value: "0x0800 (IPv4)" },
      { field: "FCS (Trailer)", value: "0x4C8B1A99" }
    ],
    interviewQuestions: [
      { q: "MAC vs IP Address?", a: "IP is logical and changes across networks. MAC is physical, burned into the NIC, and only used for local hop delivery." },
      { q: "What is the FCS (Frame Check Sequence)?", a: "A trailer added to detect corruption that may have occurred during physical transmission." }
    ]
  },
  {
    level: 1,
    name: "Physical",
    colorVar: "var(--layer-1)",
    pdu: "Bits",
    protocols: ["Cables", "NICs", "Hubs", "Wi-Fi Radio"],
    description: "Transmission of raw bits over a communication channel.",
    eli5: "The actual road the mail truck drives on (cables or wi-fi waves).",
    actionSender: "Converts frames into electrical, light, or radio signals.",
    actionReceiver: "Reads signals and turns them back into 1s and 0s.",
    headerAdded: "Converted to Raw Bits (101010)",
    narration: "Zzzap! I've been converted into raw bits flying across the cable.",
    headerFields: [
      { field: "Signal Type", value: "Electrical (Cat6)" },
      { field: "Encoding", value: "Manchester" },
      { field: "Bit Rate", value: "1000 Mbps" }
    ],
    interviewQuestions: [
      { q: "What does the Physical layer transmit?", a: "Raw unstructured bits (0s and 1s) as electrical, optical, or radio signals." },
      { q: "Why is a Hub a Layer 1 device?", a: "Because it simply repeats the incoming electrical signal out to all other ports without reading MAC addresses." }
    ]
  }
];

export const quizQuestions = [
  {
    question: "Which layer is responsible for logical addressing (IP addresses)?",
    options: ["Data Link", "Network", "Transport", "Session"],
    answer: "Network"
  },
  {
    question: "At which layer do routers operate?",
    options: ["Physical", "Data Link", "Network", "Transport"],
    answer: "Network"
  },
  {
    question: "Which layer handles encryption like SSL/TLS?",
    options: ["Application", "Presentation", "Session", "Transport"],
    answer: "Presentation"
  },
  {
    question: "What is the PDU (Protocol Data Unit) at the Transport layer called?",
    options: ["Packet", "Frame", "Segment", "Bits"],
    answer: "Segment"
  },
  {
    question: "MAC addresses are used at which layer?",
    options: ["Physical", "Data Link", "Network", "Transport"],
    answer: "Data Link"
  }
];
