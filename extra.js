// Hand-added questions, kept apart from questions.js because that file is regenerated from the workbooks.
// n: exam question number (used as the saved ID, so don't renumber). a: indexes of the correct options.
// match: [description, correct category] pairs, used in place of o and a.
COURSES.find(c => c.course === "SRWE").quizzes.push({
  module: "Redundant Networks Exam",
  title: "Redundant Networks Exam",
  questions: [
    {
      n: 2,
      q: "Refer to the exhibit. An administrator wants to form an EtherChannel between the two switches by using the Port Aggregation Protocol. If switch S1 is configured to be in auto mode, which mode should be configured on S2 to form the EtherChannel?",
      img: "images/rn-q2.png",
      alt: "Switches S1 and S2 joined by two links: Fa0/0 to Fa0/0 and Fa0/1 to Fa0/1.",
      o: ["on", "auto", "off", "desirable"],
      a: [3],
      why: "An EtherChannel will be formed via PAgP when both switches are in on mode or when one of them is in auto or desirable mode and the other is in desirable mode.",
    },
    {
      n: 3,
      q: "Refer to the exhibit. What are the possible port roles for ports A, B, C, and D in this RSTP-enabled network?",
      img: "images/rn-q3.png",
      alt: "Switches S1, S2 and S3 connected in a triangle. S1 is the root bridge. Port A is on S2 facing S3, port B is on S1 facing S2, port C is on S2 facing S1, and port D is on S3 facing S1. PC A, PC B and PC C connect to S2.",
      o: ["designated, root, alternate, root", "alternate, designated, root, root", "alternate, root, designated, root", "designated, alternate, root, root"],
      a: [1],
      why: "Because S1 is the root bridge, B is a designated port, and C and D root ports. RSTP supports a new port type, alternate port in discarding state, that can be port A in this scenario.",
    },
    {
      n: 4,
      q: "Refer to the exhibit. Which switching technology would allow each access layer switch link to be aggregated to provide more bandwidth between each Layer 2 switch and the Layer 3 switch?",
      img: "images/rn-q4.png",
      alt: "One Layer 3 switch connected to three Layer 2 switches, with two links to each.",
      o: ["EtherChannel", "HSRP", "PortFast", "Trunking"],
      a: [0],
      why: "PortFast is used to reduce the amount of time that a port spends going through the spanning-tree algorithm, so that devices can start sending data sooner. Trunking can be implemented in conjunction with EtherChannel, but trunking alone does not aggregate switch links. HSRP is used to load-balance traffic across two different connections to Layer 3 devices for default gateway redundancy. HSRP does not aggregate links at either Layer 2 or Layer 3 as EtherChannel does.",
    },
    {
      n: 5,
      q: "Match the spanning-tree feature with the protocol type.",
      match: [
        ["Cisco implementation of IEEE 802.1D", "PVST"],
        ["Fast converging enhancement of IEEE 802.1D", "RSTP"],
        ["IEEE standard that reduces the number of STP instances", "MSTP"],
        ["Proprietary per VLAN implementation of IEEE 802.1w", "MST"],
        ["An evolution of STP that provides faster convergence", "Rapid PVST+"],
      ],
      note: "This is graded with the exam's own answer key, but the key looks wrong for two rows. Rapid PVST+ is really Cisco's proprietary per-VLAN version of 802.1w. MST is Cisco's version of MSTP.",
    },
    {
      n: 6,
      q: "What is the function of STP in a scalable network?",
      o: ["It protects the edge of the enterprise network from malicious activity.", "It combines multiple switch trunk links to act as one logical link for increased bandwidth.", "It decreases the size of the failure domain to contain the impact of failures.", "It disables redundant paths to eliminate Layer 2 loops."],
      a: [3],
      why: "STP is an important component in a scalable network because it allows redundant physical connections between Layer 2 devices to be implemented without creating Layer 2 loops. STP prevents Layer 2 loops from forming by disabling interfaces on Layer 2 devices when they would create a loop.",
    },
    {
      n: 7,
      q: "Which port role is assigned to the switch port that has the lowest cost to reach the root bridge?",
      o: ["designated port", "non-designated port", "disabled port", "root port"],
      a: [3],
      why: "The root port on a switch is the port with the lowest cost to reach the root bridge.",
    },
    {
      n: 8,
      q: "If no bridge priority is configured in PVST, which criteria is considered when electing the root bridge?",
      o: ["highest IP address", "lowest IP address", "lowest MAC address", "highest MAC address"],
      a: [2],
      why: "Only one switch can be the root bridge for a VLAN. The root bridge is the switch with the lowest BID. The BID is determined by priority and the MAC address. If no priority is configured then all switches use the default priority and the election of the root bridge will be based on the lowest MAC address.",
    },
    {
      n: 9,
      q: "In which two PVST+ port states are MAC addresses learned? (Choose two.)",
      o: ["blocking", "learning", "forwarding", "listening", "disabled"],
      a: [1, 2],
      why: "The two PVST+ port states during which MAC addresses are learned and populate the MAC address table are the learning and the forwarding states.",
    },
    {
      n: 10,
      q: "What is a characteristic of spanning tree?",
      o: ["It is used to discover information about an adjacent Cisco device.", "It prevents propagation of Layer 2 broadcast frames.", "It is enabled by default on Cisco switches.", "It has a TTL mechanism that works at Layer 2."],
      a: [2],
      why: "Spanning tree does work at Layer 2 on Ethernet-based networks and is enabled by default, but it does not have a TTL mechanism. Spanning tree exists because Layer 2 frames do not have a TTL mechanism. Layer 2 frames are still broadcast when spanning tree is enabled, but the frames can only be transmitted through a single path through the Layer 2 network that was created by spanning tree. Cisco Discovery Protocol (CDP) is used to discover information about an adjacent Cisco device.",
    },
  ],
});
