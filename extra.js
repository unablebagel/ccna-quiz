// Hand-added questions, kept apart from questions.js because that file is regenerated from the workbooks.
// n: exam question number (used as the saved ID, so don't renumber). a: indexes of the correct options.
// match: [description, correct category] pairs, used in place of o and a.

// Lists an exam after the given SRWE module, and after any exam already placed there.
const addExam = (after, exam) => {
  const { quizzes } = COURSES.find(c => c.course === "SRWE");
  const next = quizzes.findIndex(z => z.module.startsWith(`Module ${after + 1}:`));
  quizzes.splice(next < 0 ? quizzes.length : next, 0, exam);
};

addExam(6, {
  module: "Redundant Networks Exam",
  title: "Redundant Networks Exam",
  questions: [
    {
      n: 1,
      q: "Open the PT Activity. Perform the tasks in the activity instructions and then answer the question.\nWhich set of configuration commands issued on SW1 will successfully complete the EtherChannel link between SW1 and SW2?",
      file: "files/rn-q1-etherchannel.pka",
      o: ["interface GigabitEthernet0/1\nno shutdown", "interface GigabitEthernet0/2\nchannel-group 2 mode desirable", "interface GigabitEthernet0/1\nchannel-group 1 mode desirable", "interface Port-channel 1\nno shutdown"],
      a: [2],
      why: "Issuing the show running-configuration command on SW1 shows that interface GigabitEthernet0/1 is missing the channel-group 1 mode desirable command.",
    },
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
    {
      n: 11,
      q: "A set of switches is being connected in a LAN topology. Which STP bridge priority value will make it least likely for the switch to be selected as the root?",
      o: ["61440", "32768", "4096", "65535"],
      a: [0],
      why: "The STP bridge priority is a two byte number, but it can only be customized in increments of 4096. The smaller number is preferred, but the largest usable priority value is 61440.",
    },
    {
      n: 12,
      q: "What is the purpose of the Spanning Tree Protocol (STP)?",
      o: ["prevents Layer 2 loops", "creates smaller broadcast domains", "allows Cisco devices to exchange routing table updates", "prevents routing loops on a router", "creates smaller collision domains"],
      a: [0],
      why: "The Spanning-Tree Protocol (STP) creates one path through a switch network in order to prevent Layer 2 loops.",
    },
    {
      n: 13,
      q: "Which two network design features require Spanning Tree Protocol (STP) to ensure correct network operation? (Choose two.)",
      o: ["removing single points of failure with multiple Layer 2 switches", "static default routes", "implementing VLANs to contain broadcasts", "redundant links between Layer 2 switches", "link-state dynamic routing that provides redundant routes"],
      a: [0, 3],
      why: "Spanning Tree Protocol (STP) is required to ensure correct network operation when designing a network with multiple interconnected Layer 2 switches or using redundant links to eliminate single points of failure between Layer 2 switches. Routing is a Layer 3 function and does not relate to STP. VLANs do reduce the number of broadcast domains but relate to Layer 3 subnets, not STP.",
    },
    {
      n: 14,
      q: "Which three components are combined to form a bridge ID?",
      o: ["Extended system ID", "IP address", "Port ID", "Bridge priority", "MAC address", "Cost"],
      a: [0, 3, 4],
      why: "The three components that are combined to form a bridge ID are bridge priority, extended system ID, and MAC address.",
    },
    {
      n: 15,
      q: "What are two drawbacks to turning spanning tree off and having multiple paths through the Layer 2 switch network? (Choose two.)",
      o: ["The MAC address table becomes unstable.", "The switch acts like a hub.", "Port security becomes unstable.", "Broadcast frames are transmitted indefinitely.", "Port security shuts down all of the ports that have attached devices."],
      a: [0, 3],
      why: "Spanning tree should never be disabled. Without it, the MAC address table becomes unstable, broadcast storms can render network clients and the switches unusable, and multiple copies of unicast frames can be delivered to the end devices.",
    },
    {
      n: 16,
      q: "Refer to the exhibit. Which switch will be the root bridge after the election process is complete?",
      img: "images/rn-q16.png",
      alt: "Four switches in a square: S1 to S2, S2 to S4, S4 to S3, and S3 to S1. All have priority 32769. MAC addresses: S1 000A00032222, S2 000A00031111, S3 000A00033333, S4 000A00031212.",
      o: ["S2", "S4", "S3", "S1"],
      a: [0],
      why: "The root bridge is determined by the lowest bridge ID, which consists of the priority value and the MAC address. Because the priority values of all of the switches are identical, the MAC address is used to determine the root bridge. Because S2 has the lowest MAC address, S2 becomes the root bridge.",
    },
    {
      n: 17,
      q: "Which protocol provides up to 16 instances of RSTP, combines many VLANs with the same physical and logical topology into a common RSTP instance, and provides support for PortFast, BPDU guard, BPDU filter, root guard, and loop guard?",
      o: ["STP", "PVST+", "Rapid PVST+", "MST"],
      a: [3],
      why: "MST is the Cisco implementation of MSTP, an IEEE standard protocol that provides up to 16 instances of RSTP and combines many VLANs with the same physical and logical topology into a common RSTP instance. Each instance supports PortFast, BPDU guard, BPDU filter, root guard, and loop guard. STP and RSTP assume only one spanning-tree instance for the entire bridged network, regardless of the number of VLANs. PVST+ provides a separate 802.1D spanning-tree instance for each VLAN that is configured in the network.",
    },
    {
      n: 18,
      q: "A small company network has six interconnected Layer 2 switches. Currently all switches are using the default bridge priority value. Which value can be used to configure the bridge priority of one of the switches to ensure that it becomes the root bridge in this design?",
      o: ["28672", "61440", "34816", "32768", "1"],
      a: [0],
      why: "The default bridge priority value for all Cisco switches is 32768. The range is 0 to 61440 in increments of 4096. Thus, the values 1 and 34816 are invalid. Configuring one switch with the lower value of 28672 (and leaving the bridge priority value of all other switches unchanged) will make the switch become the root bridge.",
    },
    {
      n: 19,
      q: "Refer to the exhibit. A network administrator is configuring an EtherChannel link between two switches, SW1 and SW2. Which statement describes the effect after the commands are issued on SW1 and SW2?",
      img: "images/rn-q19.png",
      alt: "SW1 and SW2 joined by two links, Gi0/1 to Gi0/1 and Gi0/2 to Gi0/2. On SW1 both interfaces are trunks with channel-group 1 mode on. On SW2 both interfaces are trunks with channel-group 1 mode desirable. Interface port-channel 1 is a trunk on both switches.",
      o: ["The EtherChannel is established after SW2 initiates the link request.", "The EtherChannel is established without negotiation.", "The EtherChannel fails to establish.", "The EtherChannel is established after SW1 initiates the link request."],
      a: [2],
      why: "The interfaces GigabitEthernet 0/1 and GigabitEthernet 0/2 are configured \"on\" for the EtherChannel link. This mode forces the interface to channel without PAgP or LACP. The EtherChannel will be established only if the other side is also set to \"on\". However, the mode on SW2 side is set to PAgP desirable. Thus the EtherChannel link will not be established.",
    },
    {
      n: 20,
      q: "Refer to the exhibit. A network administrator issued the show etherchannel summary command on the switch S1. What conclusion can be drawn?",
      img: "images/rn-q20.png",
      alt: "Output of show etherchannel summary on S1. Flags: D down, P in port-channel, I stand-alone, s suspended, H hot-standby (LACP only), R Layer 3, S Layer 2, U in use, f failed to allocate aggregator, u unsuitable for bundling, w waiting to be aggregated, d default port. Channel-groups in use: 1. Aggregators: 1. Group 1, port-channel Po1(SD), protocol PAgP, ports Fa0/1(I) Fa0/2(I) Fa0/3(I).",
      o: ["The EtherChannel is not functional.", "The port aggregation protocol PAgP is misconfigured.", "The EtherChannel is suspended.", "FastEthernet ports Fa0/1, Fa0/2, and Fa0/3 do not join the EtherChannel."],
      a: [0],
      why: "The EtherChannel status shows as (SD), which means it is a Layer 2 EtherChannel with a status of D or down. Because the EtherChannel is down, the status of the interfaces in the channel group is stand-alone. PAgP is configured on S1, but there is no indication whether it is configured correctly on S1. The problem might also be the adjacent switch EtherChannel configuration.",
    },
    {
      n: 21,
      q: "Refer to the exhibit. On the basis of the output that is shown, what can be determined about the EtherChannel bundle?",
      img: "images/rn-q21.png",
      alt: "Output of show etherchannel summary on S_ATC_1.1. Flags: D down, P in port-channel, I stand-alone, s suspended, H hot-standby (LACP only), R Layer 3, S Layer 2, U in use, f failed to allocate aggregator, u unsuitable for bundling, w waiting to be aggregated, d default port. Channel-groups in use: 1. Aggregators: 1. Group 1, port-channel Po1(SU), protocol PAgP, ports Fa0/1(P) Fa0/2(P).",
      o: ["A Cisco proprietary protocol was used to negotiate the EtherChannel link.", "The EtherChannel bundle is operating at both Layer 2 and Layer 3.", "Two Gigabit Ethernet ports are used to form the EtherChannel.", "The EtherChannel bundle is down."],
      a: [0],
      why: "Two protocols can be used to send negotiation frames that are used to try to establish an EtherChannel link: PAgP and LACP. PAgP is Cisco proprietary, and LACP adheres to the industry standard.",
    },
    {
      n: 22,
      q: "A network administrator has configured an EtherChannel between two switches that are connected via four trunk links. If the physical interface for one of the trunk links changes to a down state, what happens to the EtherChannel?",
      o: ["The EtherChannel will transition to a down state.", "The EtherChannel will remain functional.", "Spanning Tree Protocol will recalculate the remaining trunk links.", "Spanning Tree Protocol will transition the failed physical interface into forwarding mode."],
      a: [1],
      why: "EtherChannel offers redundancy by bundling multiple trunk links into one logical connection. Failure of one physical link within the EtherChannel will not create a change in the topology and therefore a recalculation by Spanning Tree is unnecessary. Just one physical link must remain operational for the EtherChannel to continue to function.",
    },
    {
      n: 23,
      q: "Refer to the exhibit. A network administrator is configuring an EtherChannel link between two switches, SW1 and SW2. However, the EtherChannel link fails to establish. What change in configuration would correct the problem?",
      img: "images/rn-q23.png",
      alt: "SW1 and SW2 joined by two links, Gi0/1 to Gi0/1 and Gi0/2 to Gi0/2. Running configs: on SW1 both interfaces are trunks with channel-group 1 mode auto. On SW2 both interfaces are trunks with channel-group 1 mode active. Interface Port-channel 1 is a trunk on both switches.",
      o: ["Configure SW2 EtherChannel mode to auto.", "Configure SW1 EtherChannel mode to on.", "Configure SW2 EtherChannel mode to desirable.", "Configure SW2 EtherChannel mode to on."],
      a: [2],
      why: "The EtherChannel mode must be compatible on each side for the link to work. The three modes from PAgP protocol are on, desirable, and auto. The three modes from LACP protocol are on, active, and passive. The compatible modes include on-on, auto-desirable, desirable-desirable, active-passive, and active-active. Any other combinations will not form an EtherChannel link.",
    },
    {
      n: 24,
      q: "Which technology is an open protocol standard that allows switches to automatically bundle physical ports into a single logical link?",
      o: ["Multilink PPP", "DTP", "LACP", "PAgP"],
      a: [2],
      why: "LACP, or Link Aggregation Control Protocol, is defined by IEEE 802.3ad and is an open standard protocol. LACP allows switches to automatically bundle switch ports into a single logical link to increase bandwidth. PAgP, or Port Aggregation Protocol, performs a similar function, but it is a Cisco proprietary protocol. DTP is Dynamic Trunking Protocol and is used to automatically and dynamically build trunks between switches. Multilink PPP is used to load-balance PPP traffic across multiple serial interfaces.",
    },
    {
      n: 25,
      q: "What are two load-balancing methods in the EtherChannel technology? (Choose two.)",
      o: ["combination of source port and IP to destination port and IP", "combination of source MAC and IP to destination MAC and IP", "source IP to destination IP", "source MAC to destination MAC", "source port to destination port"],
      a: [2, 3],
      why: "Depending on the hardware platform, one or more load-balancing methods can be implemented. These methods include source MAC to destination MAC load balancing or source IP to destination IP load balancing, across the physical links.",
    },
    {
      n: 26,
      q: "Which two parameters must match on the ports of two switches to create a PAgP EtherChannel between the switches? (Choose two.)",
      o: ["Port ID", "Speed", "MAC address", "PAgP mode", "VLAN information"],
      a: [1, 4],
      why: "For an EtherChannel to be created, the ports that are concerned on the two switches must match in terms of the speed, duplex, and VLAN information. The PAgP mode must be compatible but not necessarily equal. The port ID and the MAC addresses do not have to match.",
    },
    {
      n: 27,
      q: "What is a requirement to configure a trunking EtherChannel between two switches?",
      o: ["The participating interfaces must be on the same module on a switch.", "The allowed range of VLANs must be the same on both switches.", "The participating interfaces must be physically contiguous on a switch.", "The participating interfaces must be assigned the same VLAN number on both switches."],
      a: [1],
      why: "To enable a trunking EtherChannel successfully, the range of VLANs allowed on all the interfaces must match; otherwise, the EtherChannel cannot be formed. The interfaces involved in an EtherChannel do not have to be physically contiguous, or on the same module. Because the EtherChannel is a trunking one, participating interfaces are configured as trunk mode, not access mode.",
    },
    {
      n: 28,
      q: "What are two advantages of EtherChannel? (Choose two.)",
      o: ["Spanning Tree Protocol ensures redundancy by transitioning failed interfaces in an EtherChannel to a forwarding state.", "Spanning Tree Protocol views the physical links in an EtherChannel as one logical connection.", "EtherChannel uses upgraded physical links to provide increased bandwidth.", "Load balancing occurs between links configured as different EtherChannels.", "Configuring the EtherChannel interface provides consistency in the configuration of the physical links."],
      a: [1, 4],
      why: "EtherChannel configuration of one logical interface ensures configuration consistency across the physical links in the EtherChannel. The EtherChannel provides increased bandwidth using existing switch ports without requiring any upgrades to the physical interfaces. Load balancing methods are implemented between links that are part of the same Etherchannel. Because EtherChannel views the bundled physical links as one logical connection, spanning tree recalculation is not required if one of the bundled physical links fail. If a physical interface fails, STP cannot transition the failed interface into a forwarding state.",
    },
    {
      n: 29,
      q: "When EtherChannel is configured, which mode will force an interface into a port channel without exchanging aggregation protocol packets?",
      o: ["desirable", "on", "active", "auto"],
      a: [1],
      why: "For both LACP and PAgP, the \"on\" mode will force an interface into an EtherChannel without exchanging protocol packets.",
    },
    {
      n: 30,
      q: "Refer to the exhibit. The administrator tried to create an EtherChannel between S1 and the other two switches via the commands that are shown, but was unsuccessful. What is the problem?",
      img: "images/rn-q30.png",
      alt: "Switches S1, S2 and S3 in a triangle with two links between each pair. S1 uses Fa0/1 and Fa0/2 to reach S2, and Fa0/3 and Fa0/4 to reach S3. Commands on S1: interface range fa0/1 - 4, then channel-group 1 mode on.",
      o: ["Traffic can only be sent to two different switches if EtherChannel is implemented on Gigabit Ethernet interfaces.", "Traffic can only be sent to two different switches if EtherChannel is implemented on Layer 3 switches.", "Traffic cannot be sent to two different switches through the same EtherChannel link.", "Traffic cannot be sent to two different switches, but only to two different devices like an EtherChannel-enabled server and a switch."],
      a: [2],
      why: "An EtherChannel link can only be created between two switches or between an EtherChannel-enabled server and a switch. Traffic cannot be sent to two different switches through the same EtherChannel link.",
    },
    {
      n: 31,
      q: "Which statement describes a characteristic of EtherChannel?",
      o: ["It is made by combining multiple physical links that are seen as one link between two switches.", "It can combine up to a maximum of 4 physical links.", "It consists of multiple parallel links between a switch and a router.", "It can bundle mixed types of 100 Mb/s and 1Gb/s Ethernet links."],
      a: [0],
      why: "An EtherChannel is formed by combining multiple (same type) Ethernet physical links so they are seen and configured as one logical link. It provides an aggregated link between two switches. Currently each EtherChannel can consist of up to eight compatibly configured Ethernet ports.",
    },
    {
      n: 32,
      q: "A switch is configured to run STP. What term describes a non-root port that is permitted to forward traffic on the network?",
      o: ["designated port", "alternate port", "disabled", "dedicated port"],
      a: [0],
    },
  ],
});

addExam(4, {
  module: "Switching Concepts, VLANs, and Inter-VLAN Routing Exam",
  title: "Switching Concepts, VLANs, and Inter-VLAN Routing Exam",
  questions: [
    {
      n: 1,
      q: "Which solution would help a college alleviate network congestion due to collisions?",
      o: ["a router with three Ethernet ports", "a firewall that connects to two Internet providers", "a high port density switch", "a router with two Ethernet ports"],
      a: [2],
      why: "Switches provide microsegmentation so that one device does not compete for the same Ethernet network bandwidth with another network device, thus practically eliminating collisions. A high port density switch provides very fast connectivity for many devices.",
    },
    {
      n: 2,
      q: "Which two statements are correct with respect to SVI inter-VLAN routing? (Choose two.)",
      o: ["Switching packets is faster with SVI.", "Virtual interfaces support subinterfaces.", "There is no need for a connection to a router.", "SVIs can be bundled into EtherChannels.", "SVIs eliminate the need for a default gateway in the hosts."],
      a: [0, 2],
      why: "The SVI inter-VLAN routing method is faster than other methods. The switch can route the existing VLANs without the need for a router.",
    },
    {
      n: 3,
      q: "Refer to the exhibit. The network administrator wants to configure Switch1 to allow SSH connections and prohibit Telnet connections. How should the network administrator change the displayed configuration to satisfy the requirement?",
      img: "images/sv-q3.png",
      alt: "Commands on Switch1: ip ssh version 2, ip domain-name cisco.com, crypto key generate rsa, line vty 0-15, transport input all.",
      o: ["Modify the transport input command.", "Use SSH version 1.", "Reconfigure the RSA key.", "Configure SSH on a different line."],
      a: [0],
    },
    {
      n: 4,
      q: "Open the PT Activity. Perform the tasks in the activity instructions and then answer the question.\n\nWhich message is displayed when 10.10.10.1 is entered into the PC1 Web Browser address bar?",
      file: "files/sv-q4-vlan.pka",
      o: ["File Server", "Test Server", "Local Server", "Cisco Server"],
      a: [0],
      why: "Examining the configuration of switch SW1 shows that interface Gi0/1 is not configured as a trunk. Issuing the interface configuration command switchport mode trunk on this interface will enable communications between PC1 and Server1.",
    },
    {
      n: 5,
      q: "Refer to the exhibit. A network administrator is configuring inter-VLAN routing on a network. For now, only one VLAN is being used, but more will be added soon. What is the missing parameter that is shown as the highlighted question mark in the graphic?",
      img: "images/sv-q5.png",
      alt: "Router R1 connects to a switch, which connects to a PC at 10.105.7.76/24 through port Fa0/3 in VLAN 7. R1 configuration: interface gigabitethernet 0/0.7, encapsulation dot1q followed by a highlighted question mark, ip address 10.105.7.1 255.255.255.0.",
      o: ["It identifies the subinterface.", "It identifies the number of hosts that are allowed on the interface.", "It identifies the VLAN number.", "It identifies the type of encapsulation that is used.", "It identifies the native VLAN number."],
      a: [2],
      why: "The completed command would be encapsulation dot1q 7. The encapsulation dot1q part of the command enables trunking and identifies the type of trunking to use. The 7 identifies the VLAN number.",
    },
    {
      n: 6,
      q: "Refer to the exhibit. A network administrator has configured R1 as shown. When the administrator checks the status of the serial interface, the interface is shown as being administratively down. What additional command must be entered on the serial interface of R1 to bring the interface up?",
      img: "images/sv-q6.png",
      alt: "PC1 (.10 on 172.16.0.0/24) and PC2 (.10 on 172.16.1.0/24) each connect through a switch to R1, which is .1 on both networks. R1 (.225) connects to R2 (.226, DCE) over serial network 209.165.200.224/30. Commands on R1: interface serial 0/0/0, description Link to R2, ip address 209.165.200.225 255.255.255.252, exit.",
      o: ["no shutdown", "end", "clockrate 128000", "IPv6 enable"],
      a: [0],
      why: "By default all router interfaces are shut down. To bring the interfaces up, an administrator must issue the no shutdown command in interface mode.",
    },
    {
      n: 7,
      q: "Which type of VLAN is used to designate which traffic is untagged when crossing a trunk port?",
      o: ["data", "management", "default", "native"],
      a: [3],
      why: "A native VLAN is the VLAN that does not receive a VLAN tag in the IEEE 802.1Q frame header. Cisco best practices recommend the use of an unused VLAN (not a data VLAN, the default VLAN of VLAN 1, or the management VLAN) as the native VLAN whenever possible.",
    },
    {
      n: 8,
      q: "A network administrator issues the show vlan brief command while troubleshooting a user support ticket. What output will be displayed?",
      o: ["the VLAN assignment and membership for device MAC addresses", "the VLAN assignment and membership for all switch ports", "the VLAN assignment and native VLAN", "the VLAN assignment and trunking encapsulation"],
      a: [1],
      why: "The show vlan brief command will provide information displaying the VLAN assignment and membership for all switch ports on a switch.",
    },
    {
      n: 9,
      q: "What does a switch use to locate and load the IOS image?",
      o: ["BOOT environment variable", "POST", "startup-config", "NVRAM", "IOS image file"],
      a: [0],
      why: "The BOOT environment variable contains the information about where to find the IOS image file.",
    },
    {
      n: 10,
      q: "After which step of the switch bootup sequence is the boot loader executed?",
      o: ["after flash file system initialization", "after IOS localization", "after POST execution", "after CPU initialization"],
      a: [2],
      why: "The correct bootup sequence order is as follows:\n1. The switch loads and executes the POST.\n2. The switch loads the boot loader software.\n3. The boot loader performs low-level CPU initialization.\n4. The boot loader initializes the flash memory.\n5. The boot loader locates and loads the default IOS image.",
    },
    {
      n: 11,
      q: "Which command is used to set the BOOT environment variable that defines where to find the IOS image file on a switch?",
      o: ["boot system", "confreg", "boot loader", "config-register"],
      a: [0],
      why: "The boot system command is used to set the BOOT environment variable. The config-register and confreg commands are used to set the configuration register. The boot loader command supports commands to format the flash file system, reinstall the operating system software, and recover from a lost or forgotten password.",
    },
    {
      n: 12,
      q: "How do switch buffers affect network performance?",
      o: ["They provide error checking on the data received.", "They hold data temporarily when a collision occurs until normal data transmission resumes.", "They provide extra memory for a particular port if autonegotiation of speed or duplex fails.", "They store frames received, thus preventing premature frame discarding when network congestion occurs."],
      a: [3],
      why: "Switches have large frame buffers that allow data waiting to be transmitted to be stored so the data will not be dropped. This feature is beneficial especially if the incoming traffic is from a faster port than the egress port used for transmitting.",
    },
    {
      n: 13,
      q: "Refer to the exhibit. A switch receives a Layer 2 frame that contains a source MAC address of 000b.a023.c501 and a destination MAC address of 0050.0fae.75aa. Place the switch steps in the order they occur.",
      img: "images/sv-q13.png",
      alt: "Output of show mac-address-table on S1. VLAN 1: 0050.0fae.7518, dynamic, Fa0/24. VLAN 2: 0000.0cd1.e501, dynamic, Fa0/3. VLAN 1: 000b.beea.c5d4, dynamic, Fa0/3. VLAN 1: 00d0.d3b6.c26b, static, Fa0/4.",
      match: [
        ["Because the destination is not known, the switch forwards the frame out all ports except the port through which the frame arrived.", "Occurs second"],
        ["The switch adds the source MAC address to the MAC address table.", "Occurs first"],
      ],
    },
    {
      n: 14,
      q: "Which switch characteristic helps keep traffic local and alleviates network congestion?",
      o: ["fast internal switching", "high port density", "large frame buffers", "fast port speed"],
      a: [1],
      why: "Switches that have a lot of ports (high port density) reduce the number of switches required and keep some of the traffic locally on the switch, thus removing the need to send it between switches.",
    },
    {
      n: 15,
      q: "Refer to the exhibit. How many broadcast domains are displayed?",
      img: "images/sv-q15.png",
      alt: "A central router linked to four other routers. Each outer router connects to one LAN, with 15, 20, 8 and 12 hosts.",
      o: ["55", "8", "16", "4", "1"],
      a: [1],
      why: "A router defines a broadcast boundary, so every link between two routers is a broadcast domain. In the exhibit, 4 links between routers make 4 broadcast domains. Also, each LAN that is connected to a router is a broadcast domain. The 4 LANs in the exhibit result in 4 more broadcast domains, so there are 8 broadcast domains in all.",
    },
    {
      n: 16,
      q: "Which statement is correct about Ethernet switch frame forwarding decisions?",
      o: ["Unicast frames are always forwarded regardless of the destination MAC address.", "Only frames with a broadcast destination address are forwarded out all active switch ports.", "Cut-through frame forwarding ensures that invalid frames are always dropped.", "Frame forwarding decisions are based on MAC address and port mappings in the CAM table."],
      a: [3],
      why: "Cut-through frame forwarding reads up to only the first 22 bytes of a frame, which excludes the frame check sequence and thus invalid frames may be forwarded. In addition to broadcast frames, frames with a destination MAC address that is not in the CAM are also flooded out all active ports. Unicast frames are not always forwarded. Received frames with a destination MAC address that is associated with the switch port on which it is received are not forwarded because the destination exists on the network segment connected to that port.",
    },
    {
      n: 17,
      q: "What is the significant difference between a hub and a Layer 2 LAN switch?",
      o: ["A hub forwards frames, and a switch forwards only packets.", "A hub divides collision domains, and a switch divides broadcast domains.", "Each port of a hub is a collision domain, and each port of a switch is a broadcast domain.", "A hub extends a collision domain, and a switch divides collision domains."],
      a: [3],
      why: "Hubs operate only at the physical layer, forwarding bits as wire signals out all ports, and extend the collision domain of a network. Switches forward frames at the data link layer and each switch port is a separate collision domain which creates more, but smaller, collision domains. Switches do not manage broadcast domains because broadcast frames are always forwarded out all active ports.",
    },
    {
      n: 18,
      q: "What information is added to the switch table from incoming frames?",
      o: ["source IP address and incoming port number", "destination MAC address and incoming port number", "source MAC address and incoming port number", "destination IP address and incoming port number"],
      a: [2],
      why: "A switch \"learns\" or builds the MAC address table based on the source MAC address as a frame comes into the switch. A switch forwards the frame onward based on the destination MAC address.",
    },
    {
      n: 19,
      q: "Refer to the exhibit. In what switch mode should port G0/1 be assigned if Cisco best practices are being used?",
      img: "images/sv-q19.png",
      alt: "Router R1 connects to switch port G0/1. The switch has management VLAN 17. Host H1 in VLAN 10 is on Fa0/1 and host H2 in VLAN 20 is on Fa0/2.",
      o: ["trunk", "native", "auto", "access"],
      a: [0],
      why: "The router is used to route between the two VLANs, thus switch port G0/1 needs to be configured in trunk mode.",
    },
    {
      n: 20,
      q: "Refer to the exhibit. A technician is programming switch SW3 to manage voice and data traffic through port Fa0/20. What, if anything, is wrong with the configuration?",
      img: "images/sv-q20.png",
      alt: "Commands on SW3: vlan 35, name marketing, vlan 150, name voice, int fa0/20, switchport mode access, switchport access vlan 35, mls qos trust cos, switchport access vlan 150, end.",
      o: ["Interface Fa0/20 can only have one VLAN assigned.", "The command used to assign the voice VLAN to the switch port is incorrect.", "There is nothing wrong with the configuration.", "The mls qos trust cos command should reference VLAN 35."],
      a: [1],
      why: "The voice VLAN should be configured with the switchport voice vlan 150 command. A switch interface can be configured to support one data VLAN and one voice VLAN. The mls qos trust cos associates with the interface. Voice traffic must be trusted so that fields within the voice packet can be used to classify it for QoS.",
    },
    {
      n: 21,
      q: "Which four steps are needed to configure a voice VLAN on a switch port? (Choose four.)",
      o: ["Configure the interface as an IEEE 802.1Q trunk.", "Add a voice VLAN.", "Activate spanning-tree PortFast on the interface.", "Assign the voice VLAN to the switch port.", "Configure the switch port in access mode.", "Ensure that voice traffic is trusted and tagged with a CoS priority value.", "Assign a data VLAN to the switch port.", "Configure the switch port interface with subinterfaces."],
      a: [1, 3, 4, 5],
      why: "To add an IP phone, the following commands should be added to the switch port:\nSW3(config-vlan)# vlan 150\nSW3(config-vlan)# name voice\nSW3(config-vlan)# int fa0/20\nSW3(config-if)# switchport mode access\nSW3(config-if)# mls qos trust cos\nSW3(config-if)# switchport access vlan 150",
      note: "The last command in this explanation looks wrong. Question 20 in this exam says a voice VLAN is assigned with switchport voice vlan 150.",
    },
    {
      n: 22,
      q: "Match the IEEE 802.1Q standard VLAN tag field with the description.",
      match: [
        ["A value for the tag protocol ID value", "Type"],
        ["An identifier that enables Token Ring frames to be carried across Ethernet links", "Canonical Format Identifier"],
        ["A value that supports level or service implementation", "User Priority"],
        ["A VLAN number", "VLAN ID"],
      ],
    },
    {
      n: 23,
      q: "What happens to switch ports after the VLAN to which they are assigned is deleted?",
      o: ["The ports stop communicating with the attached devices.", "The ports are placed in trunk mode.", "The ports are disabled.", "The ports are assigned to VLAN1, the default VLAN."],
      a: [0],
      why: "The affected ports must be reconfigured for an active VLAN.",
    },
    {
      n: 24,
      q: "Refer to the exhibit. PC1 is unable to communicate with server 1. The network administrator issues the show interfaces trunk command to begin troubleshooting. What conclusion can be made based on the output of this command?",
      img: "images/sv-q24.png",
      alt: "PC1 connects through switch ALS1 (VLAN 10, 192.168.10.0/24) to G0/1 on multilayer switch DLS1. G0/2 on DLS1 connects through switch ALS2 (VLAN 20, 192.168.20.0/24) to Server 1. Output of show interfaces trunk on DLS1 has one row: port Gig0/1, mode auto, encapsulation n-802.1q, status trunking, native vlan 1.",
      o: ["The DTP mode is incorrectly set to dynamic auto on interface G0/1.", "VLAN 20 has not been created.", "The encapsulation on interface G0/1 is incorrect.", "Interface G0/2 is not configured as a trunk."],
      a: [3],
      why: "In the show interfaces trunk output, the G0/2 interface of DLS1 is not listed. This indicates the interface has probably not been configured as a trunk link.",
    },
    {
      n: 25,
      q: "Which two characteristics describe the native VLAN? (Choose two.)",
      o: ["This VLAN is necessary for remote management of a switch.", "Designed to carry traffic that is generated by users, this type of VLAN is also known as the default VLAN.", "The native VLAN traffic will be untagged across the trunk link.", "The native VLAN provides a common identifier to both ends of a trunk.", "High priority traffic, such as voice traffic, uses the native VLAN."],
      a: [2, 3],
      why: "The native VLAN is assigned to 802.1Q trunks to provide a common identifier to both ends of the trunk link. Whatever VLAN native number is assigned to a port, or if the port is the default VLAN of 1, the port does not tag any frame in that VLAN as the traffic travels across the trunk. At the other end of the link, the receiving device that sees no tag knows the specific VLAN number because the receiving device must have the exact native VLAN number. The native VLAN should be an unused VLAN that is distinct from VLAN1, the default VLAN, as well as other VLANs. Data VLANs, also known as user VLANs, are configured to carry user-generated traffic, with the exception of high priority traffic, such as VoIP. Voice VLANs are configured for VoIP traffic. The management VLAN is configured to provide access to the management capabilities of a switch.",
    },
    {
      n: 26,
      q: "A network contains multiple VLANs spanning multiple switches. What happens when a device in VLAN 20 sends a broadcast Ethernet frame?",
      o: ["Only devices in VLAN 20 see the frame.", "All devices in all VLANs see the frame.", "Devices in VLAN 20 and the management VLAN see the frame.", "Only devices that are connected to the local switch see the frame."],
      a: [0],
      why: "VLANs create logical broadcast domains that can span multiple VLAN segments. Ethernet frames that are sent by a device on a specific VLAN can only be seen by other devices in the same VLAN.",
    },
    {
      n: 27,
      q: "Refer to the exhibit. A network administrator is verifying the configuration of inter-VLAN routing. Users complain that PCs on different VLANs cannot communicate. Based on the output, what are two configuration errors on switch interface Gi1/1? (Choose two.)",
      img: "images/sv-q27.png",
      alt: "A router with two links to a switch. Router Gi0/1 (172.16.10.254/24) connects to switch Gi1/2, labelled VLAN 10. Router Gi0/0 (172.16.20.254/24) connects to switch Gi1/1, labelled VLAN 20. Output of show interfaces gigabitEthernet 1/1 switchport: Name Gig1/1, Switchport Enabled, Administrative Mode trunk, Operational Mode trunk, Administrative and Operational Trunking Encapsulation dot1q, Negotiation of Trunking On, Access Mode VLAN 1 (default), Trunking Native Mode VLAN 1 (default), Voice VLAN none.",
      o: ["Negotiation of trunking is turned on on Gi1/1.", "Voice VLAN is not assigned to Gi1/1.", "The trunking encapsulation protocol is configured wrong.", "Gi1/1 is in the default VLAN.", "Gi1/1 is configured as trunk mode."],
      a: [3, 4],
    },
    {
      n: 28,
      q: "Refer to the exhibit. A network administrator needs to configure router-on-a-stick for the networks that are shown. How many subinterfaces will have to be created on the router if each VLAN that is shown is to be routed and each VLAN has its own subinterface?",
      img: "images/sv-q28.png",
      alt: "Router R1 connects to a switch with VLAN 7 address 172.16.7.2/28. Connected to the switch are a printer at 10.1.4.3/29, a PC at 10.1.5.76/24, and an IP phone at 10.1.4.18/28.",
      o: ["5", "4", "1", "3", "2"],
      a: [1],
      why: "Based on the IP addresses and masks given, the PC, printer, IP phone, and switch management VLAN are all on different VLANs. This situation will require four subinterfaces on the router.",
    },
    {
      n: 29,
      q: "Refer to the exhibit. A network administrator has configured router CiscoVille with the above commands to provide inter-VLAN routing. What command will be required on a switch that is connected to the Gi0/0 interface on router CiscoVille to allow inter-VLAN routing?",
      img: "images/sv-q29.png",
      alt: "Commands on router CiscoVille: configure terminal, interface gigabitethernet 0/0, no ip address, interface gigabitethernet 0/0.10, encapsulation dot1Q 10, ip address 192.168.10.254 255.255.255.0, interface gigabitethernet 0/0.20, encapsulation dot1Q 20, ip address 192.168.20.254 255.255.255.0, exit, interface gigabitethernet 0/0, no shutdown.",
      o: ["switchport mode access", "switchport mode trunk", "switchport mode dynamic desirable", "no switchport"],
      a: [1],
      why: "When they are configured for inter-VLAN routing, routers do not support the dynamic trunking protocol that is used by switches. For router-on-a-stick configurations to function, a connected switch must use the command switchport mode trunk.",
    },
    {
      n: 30,
      q: "Refer to the exhibit. A router-on-a-stick configuration was implemented for VLANs 15, 30, and 45, according to the show running-config command output. PCs on VLAN 45 that are using the 172.16.45.0 /24 network are having trouble connecting to PCs on VLAN 30 in the 172.16.30.0 /24 network. Which error is most likely causing this problem?",
      img: "images/sv-q30.png",
      alt: "Running config. GigabitEthernet0/0: no ip address, duplex auto, speed auto. GigabitEthernet0/0.15: encapsulation dot1Q 15, ip address 172.16.15.254 255.255.255.0. GigabitEthernet0/0.30: encapsulation dot1Q 30, ip address 172.16.3.254 255.255.255.0. GigabitEthernet0/0.45: encapsulation dot1Q 45, ip address 172.16.45.254 255.255.255.0.",
      o: ["The GigabitEthernet 0/0 interface is missing an IP address.", "There is an incorrect IP address configured on GigabitEthernet 0/0.30.", "The command no shutdown is missing on GigabitEthernet 0/0.30.", "The wrong VLAN has been configured on GigabitEthernet 0/0.45."],
      a: [1],
      why: "The subinterface GigabitEthernet 0/0.30 has an IP address that does not correspond to the VLAN addressing scheme. The physical interface GigabitEthernet 0/0 does not need an IP address for the subinterfaces to function. Subinterfaces do not require the no shutdown command.",
    },
    {
      n: 31,
      q: "Refer to the exhibit. A network administrator has configured router CiscoVille with the above commands to provide inter-VLAN routing. What type of port will be required on a switch that is connected to Gi0/0 on router CiscoVille to allow inter-VLAN routing?",
      img: "images/sv-q29.png", // same exhibit as question 29
      alt: "Commands on router CiscoVille: configure terminal, interface gigabitethernet 0/0, no ip address, interface gigabitethernet 0/0.10, encapsulation dot1Q 10, ip address 192.168.10.254 255.255.255.0, interface gigabitethernet 0/0.20, encapsulation dot1Q 20, ip address 192.168.20.254 255.255.255.0, exit, interface gigabitethernet 0/0, no shutdown.",
      o: ["access port", "trunk port", "routed port", "SVI"],
      a: [1],
      why: "To allow a router-on-a-stick configuration to function, a switch must be connected to the router via a trunk port to carry the VLANs to be routed. An SVI would be used on a multilayer switch where the switch is performing inter-VLAN routing.",
    },
    {
      n: 32,
      q: "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw# configure terminal command?",
      o: ["It applies an IPv4 address to the virtual interface.", "It enters configuration mode for a switch virtual interface.", "It updates the MAC address table for the associated port.", "It permits an IPv6 address to be configured on a switch physical interface.", "It enters the global configuration mode."],
      a: [4],
    },
    {
      n: 33,
      q: "What type of VLAN supports untagged traffic?",
      o: ["management VLAN", "native VLAN", "voice VLAN", "security VLAN"],
      a: [1],
    },
  ],
});

addExam(13, {
  module: "L2 Security and WLANs Exam",
  title: "L2 Security and WLANs Exam",
  questions: [
    {
      n: 1,
      q: "What represents a best practice concerning discovery protocols such as CDP and LLDP on network devices?",
      o: ["Use the open standard LLDP rather than CDP.", "Disable both protocols on all interfaces where they are not required.", "Use the default router settings for CDP and LLDP.", "Enable CDP on edge devices, and enable LLDP on interior devices."],
      a: [1],
      why: "Both discovery protocols can provide hackers with sensitive network information. They should not be enabled on edge devices, and should be disabled globally or on a per-interface basis if not required. CDP is enabled by default.",
    },
    {
      n: 2,
      q: "Which authentication method stores usernames and passwords in the router and is ideal for small networks?",
      o: ["Local AAA", "Local AAA over RADIUS", "Local AAA over TACACS+", "Server-based AAA", "Server-based AAA over RADIUS", "Server-based AAA over TACACS+"],
      a: [0],
      why: "In a small network with a few network devices, AAA authentication can be implemented with the local database and with usernames and passwords stored on the network devices. Authentication using the TACACS+ or RADIUS protocol will require dedicated ACS servers although this authentication solution scales well in a large network.",
    },
    {
      n: 3,
      q: "What is the function provided by CAPWAP protocol in a corporate wireless network?",
      o: ["CAPWAP provides the encapsulation and forwarding of wireless user traffic between an access point and a wireless LAN controller.", "CAPWAP provides the encryption of wireless user traffic between an access point and a wireless client.", "CAPWAP provides connectivity between an access point using IPv6 addressing and a wireless client using IPv4 addressing.", "CAPWAP creates a tunnel on Transmission Control Protocol (TCP) ports in order to allow a WLC to configure an autonomous access point."],
      a: [0],
      why: "CAPWAP is an IEEE standard protocol that enables a WLC to manage multiple APs and WLANs. CAPWAP is also responsible for the encapsulation and forwarding of WLAN client traffic between an AP and a WLC.",
    },
    {
      n: 4,
      q: "What type of wireless antenna is best suited for providing coverage in large open spaces, such as hallways or large conference rooms?",
      o: ["Omnidirectional", "Directional", "Yagi", "Dish"],
      a: [0],
      why: "Omnidirectional antennas send the radio signals in a 360 degree pattern around the antenna. This provides coverage to devices situated anywhere around the access point. Dishes, directional, and Yagi antennas focus the radio signals in a single direction, making them less suitable for covering large, open areas.",
    },
    {
      n: 5,
      q: "Refer to the exhibit. Port security has been configured on the Fa 0/12 interface of switch S1. What action will occur when PC1 is attached to switch S1 with the applied configuration?",
      img: "images/lw-q5.png",
      alt: "Switch S1 port Fa0/12 connects to PC1, whose MAC address is 000d.bd1b.05ae. Commands on S1: interface fastethernet 0/12, switchport mode access, switchport port-security, switchport port-security maximum 1, switchport port-security 000d.bd1b.0245.",
      o: ["Frames from PC1 will be dropped, and a log message will be created.", "Frames from PC1 will be dropped, and there will be no log of the violation.", "Frames from PC1 will cause the interface to shut down immediately, and a log entry will be made.", "Frames from PC1 will be forwarded to its destination, and a log entry will be created.", "Frames from PC1 will be forwarded to its destination, but a log entry will not be created.", "Frames from PC1 will be forwarded since the switchport port-security violation command is missing."],
      a: [2],
      why: "Manual configuration of the single allowed MAC address has been entered for port fa0/12. PC1 has a different MAC address and when attached will cause the port to shut down (the default action), a log message to be automatically created, and the violation counter to increment. The default action of shutdown is recommended because the restrict option might fail if an attack is underway.",
    },
    {
      n: 6,
      q: "Which two Cisco solutions help prevent DHCP starvation attacks? (Choose two.)",
      o: ["Port Security", "IP Source Guard", "DHCP Snooping", "Web Security Appliance", "Dynamic ARP Inspection"],
      a: [0, 2],
      why: "Cisco provides solutions to help mitigate Layer 2 attacks including these:\n• IP Source Guard (IPSG) - prevents MAC and IP address spoofing attacks\n• Dynamic ARP Inspection (DAI) - prevents ARP spoofing and ARP poisoning attacks\n• DHCP Snooping - prevents DHCP starvation and DHCP spoofing attacks\n• Port Security - prevents many types of attacks including MAC table overflow attacks and DHCP starvation attacks\nWeb Security Appliance (WSA) is a mitigation technology for web-based threats.",
    },
    {
      n: 7,
      q: "A network administrator is configuring a RADIUS server connection on a Cisco 3500 series WLC. The configuration requires a shared secret password. What is the purpose for the shared secret password?",
      o: ["It allows users to authenticate and access the WLAN.", "It is used by the RADIUS server to authenticate WLAN users.", "It is used to authenticate and encrypt user data on the WLAN.", "It is used to encrypt the messages between the WLC and the RADIUS server."],
      a: [3],
      why: "The RADIUS protocol uses security features to protect communications between the RADIUS server and clients. A shared secret is the password used between the WLC and the RADIUS server. It is not for end users.",
    },
    {
      n: 8,
      q: "A network administrator enters the following commands on the switch SW1.\n\nSW1(config)# interface range fa0/5 - 10\nSW1(config-if)# ip dhcp snooping limit rate 6\n\nWhat is the effect after these commands are entered?",
      o: ["FastEthernet ports 5 through 10 can receive up to 6 DHCP discovery messages per second.", "FastEthernet ports 5 through 10 can receive up to 6 DHCP messages per second of any type.", "If any of the FastEthernet ports 5 through 10 receive more than 6 DHCP messages per second, the port will be shut down.", "If any of the FastEthernet ports 5 through 10 receive more than 6 DHCP messages per second, the port will continue to operate and an error message will be sent to the network administrator."],
      a: [0],
      why: "When DHCP snooping is being configured, the number of DHCP discovery messages that untrusted ports can receive per second should be rate-limited by using the ip dhcp snooping limit rate interface configuration command. When a port receives more messages than the rate allows, the extra messages will be dropped.",
      note: "This is the exam's answer. Real Cisco switches behave differently: the limit covers all DHCP messages, and a port that goes over it is put into the error-disabled state.",
    },
    {
      n: 9,
      q: "Which component of AAA allows an administrator to track individuals who access network resources and any changes that are made to those resources?",
      o: ["Accessibility", "Accounting", "Authentication", "Authorization"],
      a: [1],
      why: "One of the components in AAA is accounting. After a user is authenticated through AAA, AAA servers keep a detailed log of exactly what actions the authenticated user takes on the device.",
    },
    {
      n: 10,
      q: "Refer to the exhibit. What can be determined about port security from the information that is shown?",
      img: "images/lw-q10.png",
      alt: "Output of show port-security interface fastethernet 0/3 on ATC_S2. Port Security: Enabled. Port Status: Secure-up. Violation Mode: Shutdown. Aging Time: 0 mins. Aging Type: Absolute. SecureStatic Address Aging: Disabled. Maximum MAC Addresses: 2. Total MAC Addresses: 1. Configured MAC Addresses: 0. Sticky MAC Addresses: 1. Last Source Address:Vlan: 00D0.D3B6.C26B:10. Security Violation Count: 0.",
      o: ["The port has been shut down.", "The port has two attached devices.", "The port violation mode is the default for any port that has port security enabled.", "The port has the maximum number of MAC addresses that is supported by a Layer 2 switch port which is configured for port security."],
      a: [2],
      why: "The Port Security line simply shows a state of Enabled if the switchport port-security command (with no options) has been entered for a particular switch port. If a port security violation had occurred, a different error message appears such as Secure-shutdown. The maximum number of MAC addresses supported is 50. The Maximum MAC Addresses line is used to show how many MAC addresses can be learned (2 in this case). The Sticky MAC Addresses line shows that only one device has been attached and learned automatically by the switch. This configuration could be used when a port is shared by two cubicle-sharing personnel who bring in separate laptops.",
    },
    {
      n: 11,
      q: "The company handbook states that employees cannot have microwave ovens in their offices. Instead, all employees must use the microwave ovens located in the employee cafeteria. What wireless security risk is the company trying to avoid?",
      o: ["Accidental interference", "Improperly configured devices", "Interception of data", "Rogue access points"],
      a: [0],
      why: "Denial of service attacks can be the result of improperly configured devices which can disable the WLAN. Accidental interference from devices such as microwave ovens and cordless phones can impact both the security and performance of a WLAN. Man-in-the-middle attacks can allow an attacker to intercept data. Rogue access points can allow unauthorized users to access the wireless network.",
    },
    {
      n: 12,
      q: "A network administrator is configuring port security on a Cisco switch. The company security policy specifies that when a violation occurs, packets with unknown source addresses should be dropped and no notification should be sent. Which violation mode should be configured on the interfaces?",
      o: ["Off", "Restrict", "Protect", "Shutdown"],
      a: [2],
      why: "On a Cisco switch, an interface can be configured for one of three violation modes, specifying the action to be taken if a violation occurs:\n• Protect - Packets with unknown source addresses are dropped until a sufficient number of secure MAC addresses are removed, or the number of maximum allowable addresses is increased. There is no notification that a security violation has occurred.\n• Restrict - Packets with unknown source addresses are dropped until a sufficient number of secure MAC addresses are removed, or the number of maximum allowable addresses is increased. In this mode, there is a notification that a security violation has occurred.\n• Shutdown - The interface immediately becomes error-disabled and the port LED is turned off.",
    },
    {
      n: 13,
      q: "Which type of wireless network is suitable for use in a home or office?",
      o: ["Wireless local-area network", "Wireless metropolitan-area network", "Wireless personal-area network", "Wireless wide-area network"],
      a: [0],
    },
    {
      n: 14,
      q: "What security benefit is gained from enabling BPDU guard on PortFast enabled interfaces?",
      o: ["Preventing rogue switches from being added to the network", "Protecting against Layer 2 loops", "Enforcing the placement of root bridges", "Preventing buffer overflow attacks"],
      a: [0],
      why: "BPDU guard immediately error-disables a port that receives a BPDU. This prevents rogue switches from being added to the network. BPDU guard should only be applied to all end-user ports.",
    },
    {
      n: 15,
      q: "A technician is troubleshooting a slow WLAN that consists of 802.11b and 802.11g devices. A new 802.11n/ac dual-band router has been deployed on the network to replace the old 802.11g router. What can the technician do to address the slow wireless speed?",
      o: ["Change the SSID.", "Configure devices to use a different channel.", "Split the wireless traffic between the 802.11n 2.4 GHz band and the 5 GHz band.", "Update the firmware on the new router."],
      a: [2],
      why: "Splitting the wireless traffic between the 802.11n 2.4 GHz band and the 5 GHz band will allow for the 802.11n to use the two bands as two separate wireless networks to help manage the traffic, thus improving wireless performance.",
    },
    {
      n: 16,
      q: "What two IEEE 802.11 wireless standards operate only in the 5 GHz range? (Choose two.)",
      o: ["802.11a", "802.11b", "802.11g", "802.11n", "802.11ac", "802.11ad"],
      a: [0, 4],
      why: "The 802.11a and 802.11ac standards operate only in the 5 GHZ range. The 802.11b and 802.11g standards operate only in the 2.4 GHz range. The 802.11n standard operates in both the 2.4 and 5 GHz ranges. The 802.11ad standard operates in the 2.4, 5, and 60 GHz ranges.",
    },
    {
      n: 17,
      q: "What is an advantage of SSID cloaking?",
      o: ["It provides free Internet access in public locations where knowing the SSID is of no concern.", "Clients will have to manually identify the SSID to connect to the network.", "SSIDs are very difficult to discover because APs do not broadcast them.", "It is the best way to secure a wireless network."],
      a: [1],
      why: "SSID cloaking is a weak security feature that is performed by APs and some wireless routers by allowing the SSID beacon frame to be disabled. Although clients have to manually identify the SSID to be connected to the network, the SSID can be easily discovered. The best way to secure a wireless network is to use authentication and encryption systems. SSID cloaking does not provide free Internet access in public locations, but an open system authentication could be used in that situation.",
    },
    {
      n: 18,
      q: "Which service can be used on a wireless router to prioritize network traffic among different types of applications so that voice and video data are prioritized over email and web data?",
      o: ["NAT", "QoS", "DNS", "DHCP"],
      a: [1],
      why: "Many wireless routers have an option for configuring quality of service (QoS). By configuring QoS, certain time-sensitive traffic types, such as voice and video, are prioritized over traffic that is not as time-sensitive, such as email and web browsing.",
    },
    {
      n: 19,
      q: "Which access control component, implementation, or protocol is based on device roles of supplicant, authenticator, and authentication server?",
      o: ["802.1X", "Accounting", "Authorization", "Authentication"],
      a: [0],
      note: "The exam screenshot didn't show the right answer or an explanation, so this answer was worked out separately. 802.1X is the standard that defines the supplicant, authenticator, and authentication server roles.",
    },
    {
      n: 20,
      q: "What are three techniques for mitigating VLAN attacks? (Choose three.)",
      o: ["Disable DTP.", "Enable trunking manually.", "Set the native VLAN to an unused VLAN.", "Enable BPDU guard.", "Enable Source Guard.", "Use private VLANs."],
      a: [0, 1, 2],
      why: "Mitigating a VLAN attack can be done by disabling Dynamic Trunking Protocol (DTP), manually setting ports to trunking mode, and by setting the native VLAN of trunk links to VLANs not in use.",
    },
    {
      n: 21,
      q: "Open the PT Activity. Perform the tasks in the activity instructions and then answer the question.\nWhich event will take place if there is a port security violation on switch S1 interface Fa0/1?",
      file: "files/lw-q21-port-security.pka",
      o: ["A notification is sent.", "A syslog message is logged.", "Packets with unknown source addresses will be dropped.", "The interface will go into error-disabled state."],
      a: [2],
      why: "The violation mode can be viewed by issuing the show port-security interface <int> command. Interface FastEthernet 0/1 is configured with the violation mode of protect. If there is a violation, interface FastEthernet 0/1 will drop packets with unknown MAC addresses.",
    },
    {
      n: 22,
      q: "Which component of AAA is used to determine which resources a user can access and which operations the user is allowed to perform?",
      o: ["Auditing", "Accounting", "Authorization", "Authentication"],
      a: [2],
      why: "One of the components in AAA is authorization. After a user is authenticated through AAA, authorization services determine which resources the user can access and which operations the user is allowed to perform.",
    },
    {
      n: 23,
      q: "What is the result of a DHCP starvation attack?",
      o: ["Legitimate clients are unable to lease IP addresses.", "Clients receive IP address assignments from a rogue DHCP server.", "The attacker provides incorrect DNS and default gateway information to clients.", "The IP addresses assigned to legitimate clients are hijacked."],
      a: [0],
      why: "DHCP starvation attacks are launched by an attacker with the intent to create a DoS for DHCP clients. To accomplish this goal, the attacker uses a tool that sends many DHCPDISCOVER messages to lease the entire pool of available IP addresses, thus denying them to legitimate hosts.",
    },
    {
      n: 24,
      q: "Refer to the exhibit. Port Fa0/2 has already been configured appropriately. The IP phone and PC work properly. Which switch configuration would be most appropriate for port Fa0/2 if the network administrator has the following goals?\n\n• No one is allowed to disconnect the IP phone or the PC and connect some other wired device.\n• If a different device is connected, port Fa0/2 is shut down.\n• The switch should automatically detect the MAC address of the IP phone and the PC and add those addresses to the running configuration.",
      img: "images/lw-q24.png",
      alt: "A PC connects to an IP phone, and the IP phone connects to port Fa0/2 on a switch.",
      o: ["SWA(config-if)# switchport port-security\nSWA(config-if)# switchport port-security mac-address sticky", "SWA(config-if)# switchport port-security mac-address sticky\nSWA(config-if)# switchport port-security maximum 2", "SWA(config-if)# switchport port-security\nSWA(config-if)# switchport port-security maximum 2\nSWA(config-if)# switchport port-security mac-address sticky", "SWA(config-if)# switchport port-security\nSWA(config-if)# switchport port-security maximum 2\nSWA(config-if)# switchport port-security mac-address sticky\nSWA(config-if)# switchport port-security violation restrict"],
      a: [2],
      why: "The default mode for a port security violation is to shut down the port so the switchport port-security violation command is not necessary. The switchport port-security command must be entered with no additional options to enable port security for the port. Then, additional port security options can be added.",
    },
    {
      n: 25,
      q: "On a Cisco 3504 WLC Summary page (Advanced > Summary), which tab allows a network administrator to access and configure a WLAN for a specific security option such as WPA2?",
      o: ["WLANs", "SECURITY", "WIRELESS", "MANAGEMENT"],
      a: [0],
      why: "The WLANs tab in the Cisco 3504 WLC advanced Summary page allows a user to access the configuration of WLANs including security, QoS, and policy-mapping.",
    },
    {
      n: 26,
      q: "Refer to the exhibit. PC1 and PC2 should be able to obtain IP address assignments from the DHCP server. How many ports among switches should be assigned as trusted ports as part of the DHCP snooping configuration?",
      img: "images/lw-q26.png",
      alt: "Routers R1 and R2 each connect to multilayer switches DS1 and DS2. DS1 and DS2 each connect to access switches AS1, AS2 and AS3. PC1 is on AS1, PC2 is on AS2, and the DHCP server is on AS3.",
      o: ["1", "3", "5", "7"],
      a: [3],
      why: "The DHCP snooping configuration includes building the DHCP Snooping Binding Database and assigning necessary trusted ports on switches. A trusted port points to the legitimate DHCP servers. In this network design, because the DHCP server is attached to AS3, seven switch ports should be assigned as trusted ports, one on AS3 toward the DHCP server, one on DS1 toward AS3, one on DS2 toward AS3, and two connections on both AS1 and AS2 (toward DS1 and DS2), for a total of seven.",
    },
    {
      n: 27,
      q: "A network engineer is troubleshooting a newly deployed wireless network that is using the latest 802.11 standards. When users access high bandwidth services such as streaming video, the wireless network performance is poor. To improve performance the network engineer decides to configure a 5 Ghz frequency band SSID and train users to use that SSID for streaming media services. Why might this solution improve the wireless network performance for that type of service?",
      o: ["The 5 GHz band has a greater range and is therefore likely to be interference-free.", "Requiring the users to switch to the 5 GHz band for streaming media is inconvenient and will result in fewer users accessing these services.", "The 5 GHz band has more channels and is less crowded than the 2.4 GHz band, which makes it more suited to streaming multimedia.", "The only users that can switch to the 5 GHz band will be those with the latest wireless NICs, which will reduce usage."],
      a: [2],
      why: "Wireless range is determined by the access point antenna and output power, not the frequency band that is used. In this scenario it is stated that all users have wireless NICs that comply with the latest standard, and so all can access the 5 GHz band. Although some users may find it inconvenient to switch to the 5 Ghz band to access streaming services, it is the greater number of channels, not just fewer users, that will improve network performance.",
    },
    {
      n: 28,
      q: "Which type of management frame may regularly be broadcast by an AP?",
      o: ["Beacon", "Probe request", "Authentication", "Probe response"],
      a: [0],
      why: "Beacons are the only management frame that may regularly be broadcast by an AP. Probing, authentication, and association frames are used only during the association (or reassociation) process.",
    },
    {
      n: 29,
      q: "A technician is about to install and configure a wireless network at a small branch office. What is the first security measure the technician should apply immediately upon powering up the wireless router?",
      o: ["Configure encryption on the wireless router and the connected wireless devices.", "Disable the wireless network SSID broadcast.", "Change the default user-name and password of the wireless router.", "Enable MAC address filtering on the wireless router."],
      a: [2],
      why: "The first action a technician should do to secure a new wireless network is to change the default user-name and password of the wireless router. The next action would usually be to configure encryption. Then once the initial group of wireless hosts have connected to the network, MAC address filtering would be enabled and SSID broadcast disabled. This will prevent new unauthorized hosts from finding and connecting to the wireless network.",
    },
    {
      n: 30,
      q: "Match each functional component of AAA with its description.",
      match: [
        ["Determines what resources users can access or the operations they are allowed to perform", "Authorization"],
        ["Proves that users are who they say they are", "Authentication"],
        ["Records what users do and what they access", "Accounting"],
      ],
    },
    {
      n: 31,
      q: "A laptop cannot connect to a wireless access point. Which two troubleshooting steps should be taken first? (Choose two.)",
      o: ["Ensure that the wireless NIC is enabled.", "Ensure that the laptop antenna is attached.", "Ensure that the wireless SSID is chosen.", "Ensure that the correct network media is selected.", "Ensure that the NIC is configured for the proper frequency."],
      a: [0, 2],
    },
    {
      n: 32,
      q: "What are the two methods that are used by a wireless NIC to discover an AP? (Choose two.)",
      o: ["Sending an ARP request", "Delivering a broadcast frame", "Transmitting a probe request", "Initiating a three-way handshake", "Receiving a broadcast beacon frame"],
      a: [2, 4],
      why: "Two methods can be used by a wireless device to discover and register with an access point: passive mode and active mode. In passive mode, the AP sends a broadcast beacon frame that contains the SSID and other wireless settings. In active mode, the wireless device must be manually configured for the SSID, and then the device broadcasts a probe request.",
    },
    {
      n: 33,
      q: "A network administrator of a college is configuring the WLAN user authentication process. Wireless users are required to enter username and password credentials that will be verified by a server. Which server would provide such service?",
      o: ["AAA", "NAT", "SNMP", "RADIUS"],
      a: [3],
      why: "Remote Authentication Dial-In User Service (RADIUS) is a protocol and server software that provides user-based authentication for an organization. When a WLAN is configured to use a RADIUS server, users will enter username and password credentials that are verified by the RADIUS server before allowing to the WLAN.",
    },
  ],
});

addExam(16, {
  module: "Routing Concepts and Configuration Exam",
  title: "Routing Concepts and Configuration Exam",
  questions: [
    {
      n: 1,
      q: "Refer to the exhibit. What is the administrative distance value of the route for router R1 to reach the destination IPv6 address of 2001:DB8:CAFE:4::A?",
      img: "images/rc-q1.png",
      alt: "Output of show ipv6 route on R1. S ::/0 [1/0] via 2001:DB8:F00D::A. C 2001:DB8:CAFE:1::/64 [0/0]. L 2001:DB8:CAFE:1::1/128 [0/0]. S 2001:DB8:CAFE:2::/64 [1/0]. O 2001:DB8:CAFE:3::/64 [110/65]. R 2001:DB8:CAFE:4::/64 [120/4]. C 2001:DB8:F00D::/48 [0/0]. L 2001:DB8:F00D::1/128 [0/0]. L FF00::/8 [0/0].",
      o: ["1", "4", "110", "120"],
      a: [3],
      why: "The RIP route with the source code R is used to forward data to the destination IPv6 address of 2001:DB8:CAFE:4::A. This route has an AD value of 120.",
    },
    {
      n: 2,
      q: "Refer to the exhibit. PC A sends a request to Server B. What IPv4 address is used in the destination field in the packet as the packet leaves PC A?",
      img: "images/rc-q2.png",
      alt: "PC A (192.168.10.10) connects to switch S1 (192.168.11.1), then router R1 (192.168.10.1), then through a cloud to Server B (192.168.12.16). Each device's MAC address is also shown.",
      o: ["192.168.10.10", "192.168.11.1", "192.168.10.1", "192.168.12.16"],
      a: [3],
      why: "The destination IP address in packets does not change along the path between the source and destination.",
    },
    {
      n: 3,
      q: "Match the routing table entry to the corresponding function.",
      match: [
        ["Identifies how a route was learned", "Route source"],
        ["Identifies the address of the remote network", "Destination network"],
        ["Identifies the value assigned to reach a remote network", "Metric"],
        ["Identifies the trustworthiness of a route source", "Administrative distance"],
      ],
    },
    {
      n: 4,
      q: "What is a characteristic of a static route that matches all packets?",
      o: ["It backs up a route already discovered by a dynamic routing protocol.", "It uses a single network address to send multiple static routes to one destination address.", "It identifies the gateway IP address to which the router sends all IP packets for which it does not have a learned or static route.", "It is configured with a higher administrative distance than the original dynamic routing protocol has."],
      a: [2],
      why: "A default static route is a route that matches all packets. It identifies the gateway IP address to which the router sends all IP packets for which it does not have a learned or static route. A default static route is simply a static route with 0.0.0.0/0 as the destination IPv4 address. Configuring a default static route creates a gateway of last resort.",
    },
    {
      n: 5,
      q: "What route would have the lowest administrative distance?",
      o: ["a directly connected network", "a static route", "a route received through the EIGRP routing protocol", "a route received through the OSPF routing protocol"],
      a: [0],
      why: "The most believable route or the route with the lowest administrative distance is one that is directly connected to a router.",
    },
    {
      n: 6,
      q: "A network administrator configures the interface fa0/0 on the router R1 with the command ip address 172.16.1.254 255.255.255.0. However, when the administrator issues the command show ip route, the routing table does not show the directly connected network. What is the possible cause of the problem?",
      o: ["The interface fa0/0 has not been activated.", "The configuration needs to be saved first.", "No packets with a destination network of 172.16.1.0 have been sent to R1.", "The subnet mask is incorrect for the IPv4 address."],
      a: [0],
      why: "A directly connected network will be added to the routing table when these three conditions are met: (1) the interface is configured with a valid IP address; (2) it is activated with no shutdown command; and (3) it receives a carrier signal from another device that is connected to the interface. An incorrect subnet mask for an IPv4 address will not prevent its appearance in the routing table, although the error may prevent successful communications.",
    },
    {
      n: 7,
      q: "What are two advantages of static routing over dynamic routing? (Choose two.)",
      o: ["Static routing is more secure because it does not advertise over the network.", "Static routing scales well with expanding networks.", "Static routing requires very little knowledge of the network for correct implementation.", "Static routing uses fewer router resources than dynamic routing.", "Static routing is relatively easy to configure for large networks."],
      a: [0, 3],
      why: "Static routing requires a thorough understanding of the entire network for proper implementation. It can be prone to errors and does not scale well for large networks. Static routing uses fewer router resources, because no computing is required for updating routes. Static routing can also be more secure because it does not advertise over the network.",
    },
    {
      n: 8,
      q: "Refer to the exhibit. The routing table for R2 is as follows:\n\nGateway of last resort is not set\n\n10.0.0.0/30 is subnetted, 2 subnets\nC 10.0.0.0 is directly connected, Serial0/0/0\nC 10.0.0.4 is directly connected, Serial0/0/1\n192.168.10.0/26 is subnetted, 3 subnets\nS 192.168.10.0 is directly connected, Serial0/0/0\nC 192.168.10.64 is directly connected, FastEthernet0/0\nS 192.168.10.128 [1/0] via 10.0.0.6\n\nWhat will router R2 do with a packet destined for 192.168.10.129?",
      img: "images/rc-q8.png",
      alt: "R2 connects to R1 over S0/0/0 (R1 is 10.0.0.1/30, R2 is 10.0.0.2/30) and to R3 over S0/0/1 (R2 is 10.0.0.5/30, R3 is 10.0.0.6/30). The Fa0/0 LANs are 192.168.10.0/26 on R1, 192.168.10.64/26 on R2 and 192.168.10.128/26 on R3.",
      o: ["drop the packet", "send the packet out interface Serial0/0/0", "send the packet out interface Serial0/0/1", "send the packet out interface FastEthernet0/0"],
      a: [2],
      why: "When a static route is configured with the next hop address (as in the case of the 192.168.10.128 network), the output of the show ip route command lists the route as \"via\" a particular IP address. The router has to look up that IP address to determine which interface to send the packet out. Because the IP address of 10.0.0.6 is part of network 10.0.0.4, the router sends the packet out interface Serial0/0/1.",
    },
    {
      n: 9,
      q: "Consider the following command:\n\nip route 192.168.10.0 255.255.255.0 10.10.10.2 5\n\nWhich route would have to go down in order for this static route to appear in the routing table?",
      o: ["a default route", "a static route to the 192.168.10.0/24 network", "an OSPF-learned route to the 192.168.10.0/24 network", "an EIGRP-learned route to the 192.168.10.0/24 network"],
      a: [1],
      why: "The administrative distance of 5 added to the end of the static route creates a floating static situation for a static route that goes down. Static routes have a default administrative distance of 1. This route that has an administrative distance of 5 will not be placed into the routing table unless the previously entered static route to the 192.168.10.0/24 goes down or was never entered. The administrative distance of 5 added to the end of the static route configuration creates a floating static route that will be placed in the routing table when the primary route to the same destination network goes down. By default, a static route to the 192.168.10.0/24 network has an administrative distance of 1. Therefore, the floating route with an administrative distance of 5 will not be placed into the routing table unless the previously entered static route to the 192.168.10.0/24 goes down or was never entered. Because the floating route has an administrative distance of 5, the route is preferred to an OSPF-learned route (with the administrative distance of 110) or an EIGRP-learned route (with the administrative distance of 110) to the same destination network.",
      note: "The exam's explanation gives EIGRP an administrative distance of 110. The real default is 90 for internal EIGRP routes (170 for external). The answer is the same, because 5 is still lower.",
    },
    {
      n: 10,
      q: "Refer to the exhibit. The network engineer for the company that is shown wants to use the primary ISP connection for all external connectivity. The backup ISP connection is used only if the primary ISP connection fails. Which set of commands would accomplish this goal?",
      img: "images/rc-q10.png",
      alt: "Router HQ connects to the primary ISP on S0/0/0 (198.133.219.25/30) and to the backup ISP on S0/1/0 (64.100.210.82/30). HQ also connects to routers Branch1 and Branch2.",
      o: ["ip route 198.133.219.24 255.255.255.252\nip route 64.100.210.80 255.255.255.252", "ip route 198.133.219.24 255.255.255.252\nip route 64.100.210.80 255.255.255.252 10", "ip route 0.0.0.0 0.0.0.0 s0/0/0\nip route 0.0.0.0 0.0.0.0 s0/1/0", "ip route 0.0.0.0 0.0.0.0 s0/0/0\nip route 0.0.0.0 0.0.0.0 s0/1/0 10"],
      a: [3],
      why: "A static route that has no administrative distance added as part of the command has a default administrative distance of 1. The backup link should have a number higher than 1. The correct answer has an administrative distance of 10. The other quad zero route would load balance packets across both links and both links would appear in the routing table. The remaining answers are simply static routes (either a default route or a floating static default route).",
    },
    {
      n: 11,
      q: "A router has used the OSPF protocol to learn a route to the 172.16.32.0/19 network. Which command will implement a backup floating static route to this network?",
      o: ["ip route 172.16.0.0 255.255.240.0 S0/0/0 200", "ip route 172.16.32.0 255.255.224.0 S0/0/0 200", "ip route 172.16.0.0 255.255.224.0 S0/0/0 100", "ip route 172.16.32.0 255.255.0.0 S0/0/0 100"],
      a: [1],
      why: "OSPF has an administrative distance of 110, so the floating static route must have an administrative distance higher than 110. Because the target network is 172.16.32.0/19, that static route must use the network 172.16.32.0 and a netmask of 255.255.224.0.",
    },
    {
      n: 12,
      q: "Consider the following command:\n\nip route 192.168.10.0 255.255.255.0 10.10.10.2 5\n\nHow would an administrator test this configuration?",
      o: ["Delete the default gateway route on the router.", "Ping any valid address on the 192.168.10.0/24 network.", "Manually shut down the router interface used as a primary route.", "Ping from the 192.168.10.0 network to the 10.10.10.2 address."],
      a: [2],
      why: "A floating static is a backup route that only appears in the routing table when the interface used with the primary route is down. To test a floating static route, the route must be in the routing table. Therefore, shutting down the interface used as a primary route would allow the floating static route to appear in the routing table.",
    },
    {
      n: 13,
      q: "Refer to the exhibit. Which type of IPv6 static route is configured in the exhibit?",
      img: "images/rc-q13.png",
      alt: "ipv6 route 2001:0DB8::/32 2001:0DB8:3000::1",
      o: ["directly attached static route", "recursive static route", "fully specified static route", "floating static route"],
      a: [1],
      why: "The route provided points to another address that must be looked up in the routing table. This makes the route a recursive static route.",
    },
    {
      n: 14,
      q: "An administrator issues the ipv6 route 2001:db8:acad:1::/32 gigabitethernet0/0 2001:db8:acad:6::1 100 command on a router. What administrative distance is assigned to this route?",
      o: ["0", "1", "32", "100"],
      a: [3],
      why: "The command ipv6 route 2001:db8:acad:1::/32 gigabitethernet0/0 2001:db8:acad:6::1 100 will configure a floating static route on a router. The 100 at the end of the command specifies the administrative distance of 100 to be applied to the route.",
    },
    {
      n: 15,
      q: "What is a characteristic of a floating static route?",
      o: ["It is used to provide load balancing between static routes.", "When it is configured, it creates a gateway of last resort.", "It is configured with a higher administrative distance than the original dynamic routing protocol has.", "It is simply a static route with 0.0.0.0/0 as the destination IPv4 address."],
      a: [2],
      why: "Floating static routes are static routes used to provide a backup path to a primary static or dynamic route, in the event of a link failure. They must be configured with a higher administrative distance than the original dynamic routing protocol has. A default static route is simply a static route with 0.0.0.0/0 as the destination IPv4 address. Configuring a default static route creates a gateway of last resort.",
    },
    {
      n: 16,
      q: "Refer to the graphic. Which command would be used on router A to configure a static route to direct traffic from LAN A that is destined for LAN C?",
      img: "images/rc-q16.png",
      alt: "Router A connects to router B over 192.168.3.0/24 (A is .1, B is .2). Router B connects to router C over 192.168.5.0/24 (B is .1, C is .2). LAN A is 192.168.2.0/24, LAN B is 192.168.6.0/24 and LAN C is 192.168.4.0/24.",
      o: ["A(config)# ip route 192.168.4.0 255.255.255.0 192.168.5.2", "A(config)# ip route 192.168.4.0 255.255.255.0 192.168.3.2", "A(config)# ip route 192.168.5.0 255.255.255.0 192.168.3.2", "A(config)# ip route 192.168.3.0 255.255.255.0 192.168.3.1", "A(config)# ip route 192.168.3.2 255.255.255.0 192.168.4.0"],
      a: [1],
      why: "The destination network on LAN C is 192.168.4.0 and the next-hop address from the perspective of router A is 192.168.3.2.",
    },
    {
      n: 17,
      q: "Refer to the exhibit. What two commands will change the next-hop address for the 10.0.0.0/8 network from 172.16.40.2 to 192.168.1.2? (Choose two.)",
      img: "images/rc-q17.png",
      alt: "Output of show ip route on router A. Gateway of last resort is not set. S 10.0.0.0/8 [1/0] via 172.16.40.2. C 64.100.0.0 on Serial0/1/0. C 128.107.0.0/16 on Loopback2. C 172.16.40.0 on Serial0/0/0. C 192.168.1.0/24 on FastEthernet0/0/0. S 192.168.2.0/24 [1/0] via 172.16.40.2. C 198.133.219.0/24 on Loopback0.",
      o: ["A(config)# no network 10.0.0.0 255.0.0.0 172.16.40.2", "A(config)# no ip address 10.0.0.1 255.0.0.0 172.16.40.2", "A(config)# no ip route 10.0.0.0 255.0.0.0 172.16.40.2", "A(config)# ip route 10.0.0.0 255.0.0.0 s0/0/0", "A(config)# ip route 10.0.0.0 255.0.0.0 192.168.1.2"],
      a: [2, 4],
      why: "The two required commands are A(config)# no ip route 10.0.0.0 255.0.0.0 172.16.40.2 and A(config)# ip route 10.0.0.0 255.0.0.0 192.168.1.2.",
    },
    {
      n: 18,
      q: "What network prefix and prefix-length combination is used to create a default static route that will match any IPv6 destination?",
      o: ["::/128", "::/0", "::1/64", "FFFF::/128"],
      a: [1],
      why: "A default static route configured for IPv6, is a network prefix of all zeros and a prefix mask of 0 which is expressed as ::/0.",
    },
    {
      n: 19,
      q: "Refer to the exhibit. How was the host route 2001:DB8:CAFE:4::1/128 installed in the routing table?",
      img: "images/rc-q19.png",
      alt: "Output of show ipv6 route on R1. S ::/0 [1/0] via Serial0/0/0. C 2001:DB8:CAFE:1::/64 and L 2001:DB8:CAFE:1::1/128 via GigabitEthernet0/1. C 2001:DB8:CAFE:2::/64 and L 2001:DB8:CAFE:2::1/128 via GigabitEthernet0/0. C 2001:DB8:CAFE:3::/64 and L 2001:DB8:CAFE:3::1/128 via Serial0/0/0. S 2001:DB8:CAFE:4::1/128 [1/0] via Serial0/0/0. L FF00::/8 via Null0.",
      o: ["The route was automatically installed when an IP address was configured on an active interface.", "The route was dynamically learned from another router.", "The route was manually entered by an administrator.", "The route was dynamically created by router R1."],
      a: [2],
      why: "A host route is an IPv6 route with a 128-bit mask. A host route can be installed in a routing table automatically when an IP address is configured on a router interface or manually if a static route is created.",
    },
    {
      n: 20,
      q: "Refer to the exhibit. An administrator is attempting to install a default static route on router R1 to reach the Site B network on router R2. After entering the static route command, the route is still not showing up in the routing table of router R1. What is preventing the route from installing in the routing table?",
      img: "images/rc-q20.png",
      alt: "R1 (.129) connects Site A (172.16.1.0) through network 209.165.202.128 to R2 (.130), which connects Site B (172.16.2.0). On R1 the command ip route 0.0.0.0 0.0.0.0 172.16.2.0 was entered. show ip route on R1 says the gateway of last resort is not set and lists only C 209.165.202.128, directly connected on Serial0/0/0.",
      o: ["The netmask is incorrect.", "The destination network is incorrect.", "The exit interface is missing.", "The next hop address is incorrect."],
      a: [3],
      why: "The next hop address is incorrect. From R1 the next hop address should be that of the serial interface of R2, 209.165.202.130.",
    },
    {
      n: 21,
      q: "Refer to the exhibit. The small company shown uses static routing. Users on the R2 LAN have reported a problem with connectivity. What is the issue?",
      img: "images/rc-q21.png",
      alt: "R1 has LANs 10.0.30.0/24 and 10.0.40.0/24, a link to the ISP on S0/0/1, and a link to R2 (10.0.50.0/24) on S0/0/0. R2 has LAN 10.0.60.0/24. R1's routing table lists connected networks 10.0.30.0/24, 10.0.40.0/24, 10.0.50.0/24 and 192.31.7.96/30, plus S* 0.0.0.0/0 on Serial0/0/1. R2's routing table lists connected networks 10.0.50.0/24 and 10.0.60.0/24, plus S* 0.0.0.0/0 on Serial0/0/0.",
      o: ["R2 needs a static route to the R1 LANs.", "R1 and R2 must use a dynamic routing protocol.", "R1 needs a default route to R2.", "R1 needs a static route to the R2 LAN.", "R2 needs a static route to the Internet."],
      a: [3],
      why: "R1 has a default route to the Internet. R2 has a default route to R1. R1 is missing a static route for the 10.0.60.0 network. Any traffic that reached R1 and is destined for 10.0.60.0/24 will be routed to the ISP.",
    },
    {
      n: 22,
      q: "Refer to the exhibit. HostA is attempting to contact ServerB. Which two statements correctly describe the addressing that HostA will generate in the process? (Choose two.)",
      img: "images/rc-q22.png",
      alt: "HostA connects to SwitchA, then RouterA, which has a serial link to RouterB, then SwitchB, then ServerB.",
      o: ["A packet with the destination IP address of RouterB.", "A frame with the destination MAC address of SwitchA.", "A packet with the destination IP address of RouterA.", "A frame with the destination MAC address of RouterA.", "A packet with the destination IP address of ServerB.", "A frame with the destination MAC address of ServerB."],
      a: [3, 4],
      why: "In order to send data to ServerB, HostA will generate a packet that contains the IP address of the destination device on the remote network and a frame that contains the MAC address of the default gateway device on the local network.",
    },
    {
      n: 23,
      q: "Refer to the exhibit. The Branch Router has an OSPF neighbor relationship with the HQ router over the 198.51.0.4/30 network. The 198.51.0.8/30 network link should serve as a backup when the OSPF link goes down. The floating static route command ip route 0.0.0.0 0.0.0.0 S0/1/1 100 was issued on Branch and now traffic is using the backup link even when the OSPF link is up and functioning. Which change should be made to the static route command so that traffic will only use the OSPF link when it is up?",
      img: "images/rc-q23.png",
      alt: "HQ and Branch are joined by two serial links. The S0/1/0 link is 198.51.0.4/30 and runs OSPF (HQ is .5, Branch is .6). The S0/1/1 link is 198.51.0.8/30 (HQ is .9, Branch is .10). HQ is inside the Internet cloud.",
      o: ["Add the next hop neighbor address of 198.51.0.8.", "Change the administrative distance to 1.", "Change the destination network to 198.51.0.5.", "Change the administrative distance to 120."],
      a: [3],
      why: "The problem with the current floating static route is that the administrative distance is set too low. The administrative distance will need to be higher than that of OSPF, which is 110, so that the router will only use the OSPF link when it is up.",
    },
    {
      n: 24,
      q: "Refer to the exhibit. An administrator is attempting to install an IPv6 static route on router R1 to reach the network attached to router R2. After the static route command is entered, connectivity to the network is still failing. What error has been made in the static route configuration?",
      img: "images/rc-q24.png",
      alt: "R1 (S0/0/0, ::1) and R2 (S0/0/1, ::2) are joined by network 2001:db8:a:1::/64. R1's LAN is 2001:db8:1:1000::/64 and R2's LAN is 2001:db8:1:2000::/64. The command entered is R1(config)# ipv6 route 2001:db8:1:2000::/64 s0/0/1 2001:db8:a:1::2.",
      o: ["The network prefix is incorrect.", "The destination network is incorrect.", "The interface is incorrect.", "The next hop address is incorrect."],
      a: [2],
      why: "In this example the interface in the static route is incorrect. The interface should be the exit interface on R1, which is s0/0/0.",
    },
    {
      n: 25,
      q: "Refer to the exhibit. A ping from R1 to 10.1.1.2 is successful, but a ping from R1 to any address in the 192.168.2.0 network fails. What is the cause of this problem?",
      img: "images/rc-q25.png",
      alt: "R1 (S0/0/0, 10.1.1.1/30) connects to R2 (S0/0/0, 10.1.1.2/30). R1 has LANs 192.168.3.0/24 on Fa0/0 and 192.168.4.0/24 on Fa0/1. R2 has LANs 192.168.2.0/24 on Fa0/0 and 192.168.1.0/24 on Fa0/1. show ip route on R1: gateway of last resort is not set. C 10.1.1.0 on Serial0/0/0. D 192.168.1.0 [120/1] via 10.1.1.2. C 192.168.3.0/24 on FastEthernet0/0. C 192.168.4.0/24 on FastEthernet0/1. S 192.168.2.0/24 [1/0] via 192.168.3.0.",
      o: ["There is no gateway of last resort at R1.", "The serial interface between the two routers is down.", "A default route is not configured on R1.", "The static route for 192.168.2.0 is incorrectly configured."],
      a: [3],
    },
    {
      n: 26,
      q: "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, it is possible that the same IPv6 link-local address is used for ......",
      o: ["the next-hop address of two different adjacent routers.", "an administrative distance of 2.", "the \"ipv6 unicast-routing\" command.", "a destination host route with a /128 prefix."],
      a: [0],
    },
    {
      n: 27,
      q: "Gateway of last resort is not set.\n172.18.109.0/26 is variously subnetted, 7 subnets, 3 masks\nO 172.18.109.0/26 [110/10] via 172.18.32.1, 00:00:24, Serial0/0/0\nO 172.18.109.64/26 [110/20] via 172.18.32.6, 00:00:56, Serial0/0/1\nO 172.18.109.128/26 [110/10] via 172.18.32.1, 00:00:24, Serial0/0/0\nC 172.18.109.192/27 is directly connected, GigabitEthernet0/0\nL 172.18.109.193/27 is directly connected, GigabitEthernet0/0\nC 172.18.109.224/27 is directly connected, GigabitEthernet0/1\nL 172.18.109.225/27 is directly connected, GigabitEthernet0/1\n172.18.32.0/24 is variably subnetted, 4 subnets, 2 masks\nC 172.18.32.0/30 is directly connected, Serial0/0/0\nL 172.18.32.2/32 is directly connected, Serial0/0/0\nC 172.18.32.4/30 is directly connected, Serial0/0/1\nL 172.18.32.5/32 is directly connected, Serial0/0/1\nS 172.18.33.0/26 [1/0] via 172.18.32.1, 00:00:24, Serial0/0/0\nR1#\n\nRefer to the exhibit. Which interface will be the exit interface to forward a data packet that has the destination IP address 172.18.109.152?",
      o: ["Serial0/0/0.", "GigabitEthernet0/0.", "GigabitEthernet0/1.", "None, the packet will be dropped."],
      a: [0],
    },
    {
      n: 28,
      q: "Refer to the exhibit. Which static route would an IT technician enter to create a backup route to the 172.16.1.0 network that is only used if the primary RIP learned route fails?",
      img: "images/rc-q28.png",
      alt: "Output of do show ip route on R1. Gateway of last resort is 0.0.0.0 to network 0.0.0.0. C 10.0.0.0/30 and L 10.0.0.1/32 on Serial0/0/0. R 172.16.1.0/24 [120/1] via 10.0.0.2 on Serial0/0/0. C 192.168.10.0/24 and L 192.168.10.1/32 on GigabitEthernet0/1. C 192.168.11.0/24 and L 192.168.11.1/32 on GigabitEthernet0/0. S* 0.0.0.0/0 on Serial0/0/0.",
      o: ["ip route 172.16.1.0 255.255.255.0 s0/0/0 91", "ip route 172.16.1.0 255.255.255.0 s0/0/0", "ip route 172.16.1.0 255.255.255.0 s0/0/0 111", "ip route 172.16.1.0 255.255.255.0 s0/0/0 121"],
      a: [3],
      why: "A backup static route is called a floating static route. A floating static route has an administrative distance greater than the administrative distance of another static route or dynamic route.",
    },
    {
      n: 29,
      q: "What two pieces of information are needed in a fully specified static route to eliminate recursive lookups? (Choose two.)",
      o: ["the interface ID exit interface", "the interface ID of the next-hop neighbor", "the IP address of the next-hop neighbor", "the administrative distance for the destination network", "the IP address of the exit interface"],
      a: [0, 2],
      why: "A fully specified static route can be used to avoid recursive routing table lookups by the router. A fully specified static route contains both the IP address of the next-hop router and the ID of the exit interface.",
    },
    {
      n: 30,
      q: "Refer to the exhibit. What routing solution will allow both PC A and PC B to access the Internet with the minimum amount of router CPU and network bandwidth utilization?",
      img: "images/rc-q30.png",
      alt: "PC A and PC B each connect through their own switch to router R1. R1 has a serial link to router Edge, and Edge has a serial link to the Internet.",
      o: ["Configure a static route from R1 to Edge and a dynamic route from Edge to R1.", "Configure a static default route from R1 to Edge, a default route from Edge to the Internet, and a static route from Edge to R1.", "Configure a dynamic route from R1 to Edge and a static route from Edge to R1.", "Configure a dynamic routing protocol between R1 and Edge and advertise all routes."],
      a: [1],
      why: "Two routes have to be created: a default route in R1 to reach Edge and a static route in Edge to reach R1 for the return traffic. This is a best solution once PC A and PC B belong to stub networks. Moreover, static routing consumes less bandwidth than dynamic routing.",
    },
    {
      n: 31,
      q: "Refer to the exhibit. Which command will properly configure an IPv6 static route on R2 that will allow traffic from PC2 to reach PC1 without any recursive lookups by router R2?",
      img: "images/rc-q31.png",
      alt: "R2 (S0/0/0, ::2) and R1 (S0/0/1, ::1) are joined by 2001:db8:32::/64. PC2 (::10) is on R2's G0/0 LAN, 2001:db8:10:11::/64, through switch S2. PC1 (::10) is on R1's G0/0 LAN, 2001:db8:10:12::/64, through switch S1.",
      o: ["R2(config)# ipv6 route 2001:db8:10:12::/64 2001:db8:32::1", "R2(config)# ipv6 route 2001:db8:10:12::/64 S0/0/0", "R2(config)# ipv6 route ::/0 2001:db8:32::1", "R2(config)# ipv6 route 2001:db8:10:12::/64 S0/0/1"],
      a: [1],
      why: "A nonrecursive route must have an exit interface specified from which the destination network can be reached. In this example 2001:db8:10:12::/64 is the destination network and R2 will use exit interface S0/0/0 to reach that network. Therefore, the static route would be ipv6 route 2001:db8:10:12::/64 S0/0/0.",
    },
    {
      n: 32,
      q: "Open the PT Activity. Perform the tasks in the activity instructions and then answer the question.\n\nA user reports that PC0 cannot visit the web server www.server.com. Troubleshoot the network configuration to identify the problem.\n\nWhat is the cause of the problem?",
      file: "files/rc-q32-routing.pka",
      o: ["Routing between HQ and Branch is configured incorrectly.", "A serial interface on Branch is configured incorrectly.", "The clock rate on one of the serial links is configured incorrectly.", "The DNS server address on PC0 is configured incorrectly."],
      a: [0],
      why: "In order to allow communication to remote networks, proper routing, either static or dynamic, is necessary. Both routers must be configured with a routing method.",
    },
    {
      n: 33,
      q: "Refer to the exhibit. What would happen after the IT administrator enters the new static route?",
      img: "images/rc-q33.png",
      alt: "Output of do show ip route on R1. Gateway of last resort is 0.0.0.0 to network 0.0.0.0. C 10.0.0.0/30 and L 10.0.0.1/32 on Serial0/0/0. R 172.16.1.0/24 [120/1] via 10.0.0.2 on Serial0/0/0. C 192.168.10.0/24 and L 192.168.10.1/32 on GigabitEthernet0/1. C 192.168.11.0/24 and L 192.168.11.1/32 on GigabitEthernet0/0. S* 0.0.0.0/0 on Serial0/0/0. The command then entered is R1(config)# ip route 172.16.1.0 255.255.255.0 s0/0/0.",
      o: ["The 172.16.1.0 route learned from RIP would be replaced with the 172.16.1.0 static route.", "The 172.16.1.0 static route would be entered into the running-config but not shown in the routing table.", "The 0.0.0.0 default route would be replaced with the 172.16.1.0 static route.", "The 172.16.1.0 static route is added to the existing routes in the routing table."],
      a: [0],
      why: "A route will be installed in a routing table if there is not another routing source with a lower administrative distance. If a route with a lower administrative distance to the same destination network as a current route is entered, the route with the lower administrative distance will replace the route with a higher administrative distance.",
    },
  ],
});

addExam(16, {
  module: "Switching, Routing and Wireless Essentials Practice Final Exam",
  title: "Switching, Routing and Wireless Essentials Practice Final Exam",
  questions: [
    {
      n: 1,
      q: "In what situation would a Layer 2 switch have an IP address configured?",
      o: ["when the Layer 2 switch needs to forward user traffic to another device", "when the Layer 2 switch is the default gateway of user traffic", "when the Layer 2 switch needs to be remotely managed", "when the Layer 2 switch is using a routed port"],
      a: [2],
      why: "Layer 2 switches can be configured with an IP address so that they can be remotely managed by an administrator. Layer 3 switches can use an IP address on routed ports. Layer 2 switches do not need a configured IP address to forward user traffic or act as a default gateway.",
    },
    {
      n: 2,
      q: "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config)#interface VLAN88 command?",
      o: ["It enters configuration mode for a switch virtual interface.", "It applies an IPv4 address to the virtual interface.", "It applies an IPv6 address to the virtual interface.", "It permits an IPv6 address to be configured on a switch physical interface.", "It updates the MAC address table for the associated port."],
      a: [0],
    },
    {
      n: 3,
      q: "Which problem is evident if the show ip interface command shows that the interface is down and the line protocol is down?",
      o: ["An encapsulation mismatch has occurred.", "A cable has not been attached to the port.", "The no shutdown command has not been issued on the interface.", "There is an IP address conflict with the configured address on the interface."],
      a: [1],
      why: "If an interface has not been brought up with the no shutdown command, the interface status shows administratively down. A duplicate IP address will not bring an interface down. An encapsulation error is normally found using the show interfaces command.",
    },
    {
      n: 4,
      q: "What is a result of connecting two or more switches together?",
      o: ["The number of broadcast domains is increased.", "The size of the broadcast domain is increased.", "The number of collision domains is reduced.", "The size of the collision domain is increased."],
      a: [1],
      why: "When two or more switches are connected together, the size of the broadcast domain is increased and so is the number of collision domains. The number of broadcast domains is increased only when routers are added.",
    },
    {
      n: 5,
      q: "A small publishing company has a network design such that when a broadcast is sent on the LAN, 200 devices receive the transmitted broadcast. How can the network administrator reduce the number of devices that receive broadcast traffic?",
      o: ["Add more switches so that fewer devices are on a particular switch.", "Replace the switches with switches that have more ports per switch. This will allow more devices on a particular switch.", "Segment the LAN into smaller LANs and route between them.", "Replace at least half of the switches with hubs to reduce the size of the broadcast domain."],
      a: [2],
      why: "By dividing the one big network into two smaller network, the network administrator has created two smaller broadcast domains. When a broadcast is sent on the network now, the broadcast will only be sent to the devices on the same Ethernet LAN. The other LAN will not receive the broadcast.",
    },
    {
      n: 6,
      q: "Refer to the exhibit. How is a frame sent from PCA forwarded to PCC if the MAC address table on switch SW1 is empty?",
      img: "images/pf-q6.png",
      alt: "SW1 has PCA on Fa0/1 and PCB on Fa0/2. SW1 Fa0/23 connects to SW2 Fa0/24. SW2 has PCC on Fa0/3 and PCD on Fa0/4.",
      o: ["SW1 floods the frame on all ports on the switch, excluding the interconnected port to switch SW2 and the port through which the frame entered the switch.", "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch.", "SW1 forwards the frame directly to SW2. SW2 floods the frame to all ports connected to SW2, excluding the port through which the frame entered the switch.", "SW1 drops the frame because it does not know the destination MAC address."],
      a: [1],
      why: "When a switch powers on, the MAC address table is empty. The switch builds the MAC address table by examining the source MAC address of incoming frames. The switch forwards based on the destination MAC address found in the frame header. If a switch has no entries in the MAC address table or if the destination MAC address is not in the switch table, the switch will forward the frame out all ports except the port that brought the frame into the switch.",
    },
    {
      n: 7,
      q: "What are two switch characteristics that could help alleviate network congestion? (Choose two.)",
      o: ["fast internal switching", "frame check sequence (FCS) check", "large frame buffers", "low port density", "store-and-forward switching"],
      a: [0, 2],
      why: "Switch characteristics that help alleviate network congestion include fast port speeds, fast internal switching, large frame buffers, and high port density.",
    },
    {
      n: 8,
      q: "What type of VLAN is configured specifically for network traffic such as SSH, Telnet, HTTPS, HTTP, and SNMP?",
      o: ["management VLAN", "trunk VLAN", "security VLAN", "voice VLAN"],
      a: [0],
    },
    {
      n: 9,
      q: "Which type of traffic is designed for a native VLAN?",
      o: ["user-generated", "tagged", "untagged", "management"],
      a: [2],
      why: "A native VLAN carries untagged traffic, which is traffic that does not come from a VLAN. A data VLAN carries user-generated traffic. A management VLAN carries management traffic.",
    },
    {
      n: 10,
      q: "Refer to the exhibit. PC-A and PC-B are both in VLAN 60. PC-A is unable to communicate with PC-B. What is the problem?",
      img: "images/pf-q10.png",
      alt: "PC-A connects to ALS1 on Fa0/1. ALS1 connects to ALS2 on Fa0/18. PC-B connects to ALS2. show interfaces trunk on ALS1: Fa0/18, mode on, 802.1q, trunking, native vlan 99. Vlans allowed on trunk: 1,10,20,30,40,50,70,80,90,100,1001-1005. Vlans allowed and active in management domain: 1,10,20,30,40,50,70,80,90,100. Vlans in spanning tree forwarding state and not pruned: 1,10,20,30,40,50,70,80,90,100.",
      o: ["The native VLAN should be VLAN 60.", "The native VLAN is being pruned from the link.", "The trunk has been configured with the switchport nonegotiate command.", "The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk."],
      a: [3],
      why: "Because PC-A and PC-B are connected to different switches, traffic between them must flow over the trunk link. Trunks can be configured so that they only allow traffic for particular VLANs to cross the link. In this scenario, VLAN 60, the VLAN that is associated with PC-A and PC-B, has not been allowed across the link, as shown by the output of show interfaces trunk.",
    },
    {
      n: 11,
      q: "Match the DTP mode with its function.",
      match: [
        ["Passively waits for the neighbor to initiate trunking", "Dynamic auto"],
        ["Requires manual configuration of trunking or nontrunking", "Nonegotiate"],
        ["Actively attempts to convert the link to a trunk", "Dynamic desirable"],
        ["Permanent trunking mode", "Trunk"],
      ],
    },
    {
      n: 12,
      q: "Refer to the exhibit. DLS1 is connected to another switch, DLS2, via a trunk link. A host that is connected to DLS1 is not able to communicate to a host that is connected to DLS2, even though they are both in VLAN 99. Which command should be added to Fa0/1 on DLS1 to correct the problem?",
      img: "images/pf-q12.png",
      alt: "show interfaces trunk on DLS1: Fa0/1, mode on, 802.1q, trunking, native vlan 99. Vlans allowed on trunk: 1,10,20,30,99,1001-1005. Vlans allowed and active in management domain: 1,10,20,30,99. Vlans in spanning tree forwarding state and not pruned: 10,20,30,99. Log message: %CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on FastEthernet0/1 (99), with DLS2 FastEthernet0/1 (66).",
      o: ["switchport nonegotiate", "switchport mode dynamic auto", "switchport trunk native vlan 66", "switchport trunk allowed vlan add 99"],
      a: [2],
      why: "When configuring 802.1Q trunk links, the native VLAN must match on both sides of the link, or else CDP error messages will be generated and traffic that is coming from or going to the native VLAN will not be handled correctly.",
    },
    {
      n: 13,
      q: "A network administrator is using the router-on-a-stick method to configure inter-VLAN routing. Switch port Gi1/1 is used to connect to the router. Which command should be entered to prepare this port for the task?",
      o: ["Switch(config)# interface gigabitethernet 1/1\nSwitch(config-if)# spanning-tree vlan 1", "Switch(config)# interface gigabitethernet 1/1\nSwitch(config-if)# spanning-tree portfast", "Switch(config)# interface gigabitethernet 1/1\nSwitch(config-if)# switchport mode trunk", "Switch(config)# interface gigabitethernet 1/1\nSwitch(config-if)# switchport access vlan 1"],
      a: [2],
      why: "With the router-on-a-stick method, the switch port that connects to the router must be configured as trunk mode. This can be done with the command Switch(config-if)# switchport mode trunk. The other options do not put the switch port into trunk mode.",
    },
    {
      n: 14,
      q: "Refer to the exhibit. Inter-VLAN communication between VLAN 10, VLAN 20, and VLAN 30 is not successful. What is the problem?",
      img: "images/pf-q14.png",
      alt: "A router connects to a switch on Fa0/1, and three PCs connect to the switch on Fa0/2, Fa0/3 and Fa0/4. Switch configuration: FastEthernet0/1 has switchport trunk allowed vlan 10,20,30, switchport mode access, switchport nonegotiate. FastEthernet0/2, 0/3 and 0/4 have switchport access vlan 10, 20 and 30 respectively, each with switchport mode access and switchport nonegotiate.",
      o: ["The access interfaces do not have IP addresses and each should be configured with an IP address.", "The switch interface FastEthernet0/1 is configured as an access interface and should be configured as a trunk interface.", "The switch interface FastEthernet0/1 is configured to not negotiate and should be configured to negotiate.", "The switch interfaces FastEthernet0/2, FastEthernet0/3, and FastEthernet0/4 are configured to not negotiate and should be configured to negotiate."],
      a: [1],
      why: "To forward all VLANs to the router, the switch interface Fa0/1 must be configured as a trunk interface with the switchport mode trunk command.",
    },
    {
      n: 15,
      q: "Refer to the exhibit. The configuration shows commands entered by a network administrator for inter-VLAN routing. However, host H1 cannot communicate with H2. Which part of the inter-VLAN configuration causes the problem?",
      img: "images/pf-q15.png",
      alt: "R1 Gi0/0 connects to S1 Gi0/1. H1 (VLAN 10) is on S1 Fa0/1 and H2 (VLAN 20) is on S1 Fa0/2. R1 configuration: interface gi0/0, no shutdown; interface gi0/0.10, encapsulation dot1q 10, ip address 192.168.10.1 255.255.255.0; interface gi0/0.20, encapsulation dot1q 20, ip address 192.168.20.1 255.255.255.0. S1 configuration: interface gi0/1, switchport mode trunk; interface fa0/1, switchport mode access; interface fa0/2, switchport mode access.",
      o: ["trunking", "port mode on the two switch FastEthernet ports", "VLAN configuration", "router port configuration"],
      a: [2],
      why: "All Cisco switch ports are assigned to VLAN 1 by default. For VLAN implementation, ports Fa0/1 and Fa0/2 should be assigned to VLAN 10 and VLAN 20, respectively. The missing commands on S1 are as follows: switchport access vlan 10 and switchport access vlan 20.",
    },
    {
      n: 16,
      q: "What is an advantage of PVST+?",
      o: ["PVST+ requires fewer CPU cycles for all the switches in the network.", "PVST+ reduces bandwidth consumption compared to traditional implementations of STP that use CST.", "PVST+ optimizes performance on the network through autoselection of the root bridge.", "PVST+ optimizes performance on the network through load sharing."],
      a: [3],
      why: "PVST+ results in optimum load balancing. However, this is accomplished by manually configuring switches to be elected as root bridges for different VLANs on the network. The root bridges are not automatically selected. Furthermore, having spanning-tree instances for each VLAN actually consumes more bandwidth and it increases the CPU cycles for all the switches in the network.",
    },
    {
      n: 17,
      q: "Which three components are combined to form a bridge ID? (Choose three.)",
      o: ["port ID", "IP address", "extended system ID", "MAC address", "bridge priority", "cost"],
      a: [2, 3, 4],
      why: "The three components that are combined to form a bridge ID are bridge priority, extended system ID, and MAC address.",
    },
    {
      n: 18,
      q: "Match the spanning-tree feature with the protocol type.",
      match: [
        ["Proprietary per VLAN implementation of IEEE 802.1w", "Rapid PVST+"],
        ["Cisco implementation of IEEE 802.1D", "PVST+"],
        ["Fast converging enhancement of IEEE 802.1D", "RSTP"],
        ["IEEE standard that reduces the number of STP instances", "MSTP"],
      ],
      note: "This is graded by the real answers, not the exam's key, which looks wrong. The exam's key was, in the order above: PVST+, RSTP, MSTP, MST. It didn't offer Rapid PVST+, so that choice replaces MST here. MST is Cisco's implementation of MSTP.",
    },
    {
      n: 19,
      q: "Refer to the exhibit. Based on the command output shown, what is the status of the EtherChannel?",
      img: "images/pf-q19.png",
      alt: "Output of show etherchannel summary. Number of channel-groups in use: 1. Number of aggregators: 1. Group 1, Port-Channel Po1(SU), Protocol is a dash, Ports Fa0/10(P) and Fa0/11(P).",
      o: ["The EtherChannel is dynamic and is using ports Fa0/10 and Fa0/11 as passive ports.", "The EtherChannel is down as evidenced by the protocol field being empty.", "The EtherChannel is partially functional as indicated by the P flags for the FastEthernet ports.", "The EtherChannel is in use and functional as indicated by the SU and P flags in the command output."],
      a: [3],
      why: "The command output shows the port channel as SU, which means Layer 2 and in use; and the FastEthernet 0/10 and 0/11 interfaces are bundled in port-channel as indicated by the P flag. Configuring the EtherChannel using the channel-group 1 mode on command will cause the Protocol field in the command output to be empty.",
    },
    {
      n: 20,
      q: "Which command will start the process to bundle two physical interfaces to create an EtherChannel group via LACP?",
      o: ["channel-group 2 mode auto", "interface port-channel 2", "channel-group 1 mode desirable", "interface range GigabitEthernet 0/4 - 5"],
      a: [3],
      why: "To specify the interfaces in an EtherChannel group, use the interface range interface global configuration command for the range of interfaces used. The interface range GigabitEthernet 0/4 - 5 command is the correct option because it specifies two interfaces for the EtherChannel group.",
    },
    {
      n: 21,
      q: "Refer to the exhibit. A network administrator is troubleshooting a problem with EtherChannel. What command was used to produce the exhibited output?",
      img: "images/pf-q21.png",
      alt: "Output of a show command on S1, with the rest of the command left blank. Port state = Up Mstr Assoc In-Bndl. Channel group = 1, Mode = Active, Port-channel = Po3, Pseudo port-channel = Po3, Port index = 0, Load = 0x00, Protocol = LACP. Local information and partner's information each list one port, Fa0/11, with flags SA and LACP port priority 32768. The partner Dev ID is 0cd6.23d2.4000.",
      o: ["show interfaces fastethernet 0/11 etherchannel", "show etherchannel Port-channel", "show etherchannel summary", "show interfaces Port-channel11"],
      a: [0],
      why: "The show interfaces fastethernet 0/11 etherchannel command will show the EtherChannel information for the FastEthernet 0/11 interface. The displayed information includes the port channel it belongs to, the current mode, and the channel group, among other information.",
    },
    {
      n: 22,
      q: "Match the purpose with its DHCP message type.",
      match: [
        ["A message that is used to locate any available DHCP server on a network", "DHCPDISCOVER"],
        ["A message that is used to identify the explicit server and lease offer to accept", "DHCPREQUEST"],
        ["A message that is used to acknowledge that the lease is successful", "DHCPACK"],
        ["A message that is used to suggest a lease to a client", "DHCPOFFER"],
        ["A message is used by a server to finalize a successful lease with a client", "DHCPACK"],
      ],
      extra: ["DHCPNAK"],
      note: "This is graded by the real answers, not the exam's key, which looks wrong. The exam's key was, in the order above: DHCPREQUEST, DHCPDISCOVER, DHCPNAK, DHCPOFFER, DHCPACK. DHCPACK is used twice here, because it both acknowledges and finalizes the lease. DHCPNAK means the server is refusing the request.",
    },
    {
      n: 23,
      q: "A small coffee shop is offering free Wi-Fi to customers. The network includes a wireless router and a DSL modem that is connected to the local phone company. What method is typically used to configure the connection to the phone company?",
      o: ["Set the WAN connection in the wireless router as a DHCP client.", "Set the DSL modem as a DHCP client to get a public IP address from the wireless router.", "Set the connection between the wireless router and the DSL modem as a private IP network.", "Set the DSL modem as a DHCP client to the phone company and a DHCP server for the internal connection."],
      a: [0],
      why: "In a SOHO environment, a wireless router connects to an ISP via a DSL or cable modem. The IP address between the wireless router and ISP site is typically assigned by the ISP through DHCP. The DSL modem does not manage IP address allocation.",
    },
    {
      n: 24,
      q: "An administrator has configured a DHCPv4 relay router and issued these commands:\n\nRouter(config)# interface g0/0\nRouter(config-if)# ip address 10.0.1.1 255.255.255.0\nRouter(config-if)# no shutdown\nRouter(config-if)# exit\nRouter(config)# ip dhcp pool RELAY\nRouter(dhcp-config)# end\n\nThe clients are not receiving IP parameters from the DHCPv4 server. What is a possible cause?",
      o: ["The pool cannot be named 'RELAY'.", "The router is configured as a DHCPv4 client.", "The IP address is incorrect for the subnet mask that is used.", "The ip helper-address command is missing."],
      a: [3],
      why: "This router should be configured with the ip helper-address command, followed with the IP address of the DHCPv4 server, because the router is meant to be used as a relay agent. The ip dhcp pool RELAY command just names the DHCPv4 pool, and it does not enable the relay function.",
    },
    {
      n: 25,
      q: "Refer to the exhibit. The users on the LAN network of R1 cannot receive an IPv6 address from the configured stateful DHCPv6 server. What is missing from the stateful DHCPv6 configuration on router R1?",
      img: "images/pf-q25.png",
      alt: "R1 show running-config: ipv6 unicast-routing; ipv6 dhcp pool LAN1 with prefix-delegation 2001:DB8:5::/48 00030001000E84244E70, dns-server 2001:DB8:5::8, domain-name cisco.com; interface FastEthernet0/0 with no ip address, ipv6 address 2001:DB8:5::100/48, ipv6 dhcp server LAN1.",
      o: ["IPv6 has not been enabled globally on router R1.", "The DHCPv6 pool has not been bound to the LAN interface.", "The FA0/0 interface is missing the command that informs the clients to use stateful DHCPv6.", "The DHCPv6 pool does not match the IPv6 address configured on interface FA0/0."],
      a: [2],
      why: "When configuring a router interface for stateful DHCPv6, the router must be able to inform the host PC's to receive IPv6 addressing from a stateful DHCPv6 server. The interface command is ipv6 nd managed-config-flag",
    },
    {
      n: 26,
      q: "A network administrator is implementing DHCPv6 for the company. The administrator configures a router to send RA messages with M flag as 1 by using the interface command ipv6 nd managed-config-flag. What effect will this configuration have on the operation of the clients?",
      o: ["Clients must use the information that is contained in RA messages.", "Clients must use all configuration information that is provided by a DHCPv6 server.", "Clients must use the prefix and prefix length that are provided by a DHCPv6 server and generate a random interface ID.", "Clients must use the prefix and prefix length that are provided by RA messages and obtain additional information from a DHCPv6 server."],
      a: [1],
      why: "Under stateful DHCPv6 configuration, which is indicated by setting M flag as 1 (through the interface command ipv6 nd managed-config-flag), the dynamic IPv6 address assignments are managed by the DHCPv6 server. Clients must obtain all configuration information from a DHCPv6 server.",
    },
    {
      n: 27,
      q: "Match the FHRP protocols to the appropriate description.",
      match: [
        ["A Cisco proprietary FHRP that provides load sharing in addition to redundancy", "GLBP"],
        ["A Cisco proprietary FHRP that provides redundancy through use of an active device and standby device", "HSRP"],
        ["An open standard FHRP that provides redundancy through use of a virtual routers master and one or more backups", "VRRP"],
      ],
    },
    {
      n: 28,
      q: "A network engineer is configuring a LAN with a redundant first hop to make better use of the available network resources. Which protocol should the engineer implement?",
      o: ["FHRP", "GLBP", "HSRP", "VRRP"],
      a: [1],
      why: "Gateway Load Balancing Protocol (GLBP) provides load sharing between a group of redundant routers while also protecting data traffic from a failed router or circuit.",
    },
    {
      n: 29,
      q: "Which statement describes the behavior of a switch when the MAC address table is full?",
      o: ["It treats frames as unknown unicast and floods all incoming frames to all ports on the switch.", "It treats frames as unknown unicast and floods all incoming frames to all ports within the local VLAN.", "It treats frames as unknown unicast and floods all incoming frames to all ports within the collision domain.", "It treats frames as unknown unicast and floods all incoming frames to all ports across multiple switches."],
      a: [1],
      why: "When the MAC address table is full, the switch treats the frame as an unknown unicast and begins to flood all incoming traffic to all ports only within the local VLAN.",
    },
    {
      n: 30,
      q: "Which term describes the role of a Cisco switch in the 802.1X port-based access control?",
      o: ["agent", "supplicant", "authenticator", "authentication server"],
      a: [2],
      why: "802.1X port-based authentication defines specific roles for the devices in the network:\n• Client (Supplicant) - The device that requests access to LAN and switch services\n• Switch (Authenticator) - Controls physical access to the network based on the authentication status of the client\n• Authentication server - Performs the actual authentication of the client",
    },
    {
      n: 31,
      q: "Which Cisco solution helps prevent ARP spoofing and ARP poisoning attacks?",
      o: ["Port Security", "DHCP Snooping", "IP Source Guard", "Dynamic ARP Inspection"],
      a: [3],
      why: "Cisco provides solutions to help mitigate Layer 2 attacks. The solutions include the following:\n• IP Source Guard (IPSG) - prevents MAC and IP address spoofing attacks\n• Dynamic ARP Inspection (DAI) - prevents ARP spoofing and ARP poisoning attacks\n• DHCP Snooping - prevents DHCP starvation and DHCP spoofing attacks\n• Port Security - prevents many types of attacks including MAC table overflow attacks and DHCP starvation attacks",
    },
    {
      n: 32,
      q: "What is the best way to prevent a VLAN hopping attack?",
      o: ["Disable STP on all nontrunk ports.", "Use ISL encapsulation on all trunk links.", "Use VLAN 1 as the native VLAN on trunk ports.", "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports."],
      a: [3],
      why: "VLAN hopping attacks rely on the attacker being able to create a trunk link with a switch. Disabling DTP and configuring user-facing ports as static access ports can help prevent these types of attacks. Disabling the Spanning Tree Protocol (STP) will not eliminate VLAN hopping attacks.",
    },
    {
      n: 33,
      q: "After sticky learning of MAC addresses is enabled, what action is needed to prevent dynamically learned MAC addresses from being lost in the event that an associated interface goes down?",
      o: ["Shut down the interface then enable it again with the no shutdown command.", "Configure port security for violation protect mode.", "Reboot the switch.", "Copy the running configuration to the startup configuration."],
      a: [3],
      why: "When sticky learning is enabled, dynamically learned MAC addresses are stored in the running configuration in RAM and will be lost if the switch is rebooted or an interface goes down. To prevent the loss of learned MAC addresses, an administrator can save the running configuration into the startup configuration in NVRAM.",
    },
    {
      n: 34,
      q: "Refer to the exhibit. The administrator wants to enable port security on an interface on switch S1, but the command was rejected. Which conclusion can be drawn?",
      img: "images/pf-q34.png",
      alt: "S1(config)# interface fa0/1. S1(config-if)# switchport port-security. Command rejected: FastEthernet0/1 is a dynamic port.",
      o: ["The interface must be initially configured with the switchport mode trunk command.", "The interface needs to be configured initially with an IP address.", "The interface must be initially configured with the switchport mode access command.", "The interface needs to be previously configured with the no shutdown command."],
      a: [2],
      why: "To enable port security, use the switchport port-security interface configuration command on an access port. By default, Layer 2 switch ports are set to dynamic auto (trunking on); therefore, the port must be initially configured as an access port before port security can be enabled.",
    },
    {
      n: 35,
      q: "On which port should Dynamic ARP Inspection (DAI) be configured on a switch?",
      o: ["an uplink port to another switch", "any untrusted port", "access ports only", "on any port where DHCP snooping is disabled"],
      a: [0],
      why: "DHCP snooping must be enabled on a port where DAI is configured, because DAI requires the DHCP snooping table to operate. Only a trusted interface, such as an uplink port between switches, is configured to implement DAI. All access ports are untrusted.",
      note: "The wording is confusing. DAI is turned on per VLAN, and it inspects ARP on untrusted ports. The command you enter on a port is ip arp inspection trust, which goes on uplinks to other switches so they skip inspection. That is the port the exam is asking about.",
    },
    {
      n: 36,
      q: "Refer to the exhibit. A network administrator is configuring DAI on switch SW1. What is the result of entering the exhibited commands?",
      img: "images/pf-q36.png",
      alt: "SW1(config)# ip arp inspection validate ip. SW1(config)# ip arp inspection validate src-mac. SW1(config)# ip arp inspection validate dst-mac. SW1(config)# end.",
      o: ["DAI will validate only the IP addresses.", "DAI will validate only the destination MAC addresses.", "DAI will validate both source and destination MAC addresses as well as the IP addresses in the order specified. When one set of parameters are valid, the ARP packet is allowed to pass.", "DAI will validate both source and destination MAC addresses as well as the IP addresses in the order specified. If all parameters are valid then the ARP packet is allowed to pass."],
      a: [1],
      why: "DAI can be configured to check for destination MAC, source MAC, and IP addresses. However, only one ip arp inspection validate command can be configured. Entering multiple ip arp inspection validate commands overwrites the previous command.",
    },
    {
      n: 37,
      q: "Which combination of WLAN authentication and encryption is recommended as a best practice for home users?",
      o: ["WEP and TKIP", "WPA2 and AES", "EAP and AES", "WPA and PSK", "WEP and RC4"],
      a: [1],
      why: "WPA2 is the Wi-Fi alliance version of 802.11i, the industry standard for authentication. Neither WEP nor WPA possess the level of authentication provided by WPA2. AES aligns with WPA2 as an encryption standard, and is stronger than TKIP or RC4. PSK refers to pre-shared passwords, an authentication method that can be used by either WPA or WPA2. EAP is intended for use with enterprise networks which use a RADIUS server.",
    },
    {
      n: 38,
      q: "What are the two methods that a wireless NIC can use to discover an AP? (Choose two.)",
      o: ["sending an ARP request broadcast", "sending a multicast frame", "transmitting a probe request", "initiating a three-way handshake", "receiving a broadcast beacon frame"],
      a: [2, 4],
      why: "Two methods can be used by a wireless device to discover and register with an access point: passive mode and active mode. In passive mode, the AP sends a broadcast beacon frame that contains the SSID and other wireless settings. In active mode, the wireless device must be manually configured for the SSID, and then the device broadcasts a probe request.",
    },
    {
      n: 39,
      q: "What is the reason for disabling SSID broadcasting and changing the default SSID on a wireless access point?",
      o: ["Anyone with the default SSID can gain access to the access point and change the configuration.", "Disabling SSID broadcasting frees up radio frequency bandwidth and increases the data throughput of the access point.", "The access point stops broadcasting its own MAC address, thus preventing unauthorized wireless clients from connecting to the network.", "Wireless clients must then have the SSID manually configured to connect to the wireless network."],
      a: [3],
      why: "The SSID is the name of the wireless network. Changing the default SSID forces device users to manually enter the SSID in order to gain access to the network. Broadcasting the SSID does not allow other devices to access the configuration, or to discover the MAC address of the device. SSID broadcasts do not affect radio frequency bandwidth.",
    },
    {
      n: 40,
      q: "An employee connects wirelessly to the company network using a cell phone. The employee then configures the cell phone to act as a wireless access point that will allow new employees to connect to the company network. Which type of security threat best describes this situation?",
      o: ["cracking", "denial of service", "rogue access point", "spoofing"],
      a: [2],
      why: "Configuring the cell phone to act as a wireless access point means that the cell phone is now a rogue access point. The employee unknowingly breached the security of the company network by allowing a user to access the network without connecting through the company access point. Cracking is the process of obtaining passwords from data stored or transmitted on a network. Denial of service attacks refer to sending large amounts of data to a networked device, such as a server, to prevent legitimate access to the server. Spoofing refers to access gained to a network or data by an attacker appearing to be a legitimate network device or user.",
    },
    {
      n: 41,
      q: "A network administrator is configuring a WLC to provide WLAN access to users in an office building. When testing the newly created WLAN, the administrator does not see the SSID from a wireless device. What is a possible cause?",
      o: ["The new WLAN needs to be enabled.", "The RADIUS server is not operational.", "The WLAN security setting is incorrect.", "The APs have not been configured for the new WLAN."],
      a: [0],
      why: "After a new WLAN is created and configured on a WLC, it should be enabled before it can be accessed by users.",
    },
    {
      n: 42,
      q: "What is a potential issue when using the WLC to upgrade and deploy the latest firmware image to all APs?",
      o: ["Users will not be able to use the WLAN.", "Only one of the two bands would work at a time.", "Old 802.11 standards may not be supported anymore.", "Usernames and passwords must be manually entered into the AP so that WLAN authentication continues during the upgrade."],
      a: [0],
      why: "When APs are performing a firmware upgrade, users will be disconnected from the WLAN and the internet until the upgrade finishes. The wireless router may need to reboot several times before normal network operations are restored.",
    },
    {
      n: 43,
      q: "A network administrator of a college is configuring WLAN security with WPA2 Enterprise authentication. Which server is required when deploying this type of authentication?",
      o: ["AAA", "DHCP", "SNMP", "RADIUS"],
      a: [3],
      why: "WPA2 Enterprise provides stronger secure user authentication than WPA2 PSK does. Instead of using a pre-shared key for all users to access a WLAN, WPA2 Enterprise requires that users enter their own username and password credentials to be authenticated before they can access the WLAN. The RADIUS server is required for deploying WPA2 Enterprise authentication.",
    },
    {
      n: 44,
      q: "Match the dynamic routing protocol component to the characteristic.",
      match: [
        ["Tables or databases that are stored in RAM", "Data structures"],
        ["Exchanges routing information and maintains accurate information about networks", "Routing protocol messages"],
        ["A finite list of steps used to determine the best path", "Algorithm"],
      ],
    },
    {
      n: 45,
      q: "What are two characteristics of Cisco Express Forwarding (CEF)? (Choose two.)",
      o: ["Packets are forwarded based on information in the FIB and an adjacency table.", "When a packet arrives on a router interface, it is forwarded to the control plane where the CPU matches the destination address with a matching routing table entry.", "When a packet arrives on a router interface, it is forwarded to the control plane where the CPU searches for a match in the fast-switching cache.", "With this switching method, flow information for a packet is stored in the fast-switching cache to forward future packets to the same destination without CPU intervention.", "This is the fastest forwarding mechanism on Cisco routers and multilayer switches."],
      a: [0, 4],
      why: "Cisco Express Forwarding (CEF) builds a forwarding information base (FIB) and an adjacency table to be able to route packets quicker than traditional packet forwarding methods can.",
    },
    {
      n: 46,
      q: "Refer to the exhibit. Match the description with the routing table entries.",
      img: "images/pf-q46.png",
      alt: "Output of show ip route on R3. 172.16.0.0/24 is subnetted, 3 subnets. C 172.16.0.0 on Serial0/1/0. D 172.16.1.0 [90/21024000] via 172.16.0.1, 00:22:15, Serial0/1/0. C 172.16.2.0 on Serial0/1/1. 10.0.0.0/24 is subnetted, 1 subnets. S 10.2.0.0 [1/0] via 172.16.2.2. C 10.3.0.0 on FastEthernet0/0.",
      match: [
        ["172.16.2.2", "Next hop"],
        ["10.3.0.0", "Destination network"],
        ["21024000", "Metric"],
        ["1", "Administrative distance"],
        ["00:22:15", "Route timestamp"],
        ["D", "Route source protocol"],
      ],
    },
    {
      n: 47,
      q: "What address and prefix length is used when configuring an IPv6 default static route?",
      o: ["::/0", "::1/128", "0.0.0.0/0", "FF02::1/8"],
      a: [0],
      why: "The IPv6 address and prefix for a default static route is ::/0. This represents all zeros in the address and a prefix length of zero.",
    },
    {
      n: 48,
      q: "172.18.109.0/26 is variously subnetted, 7 subnets, 3 masks\nO 172.18.109.0/26 [110/10] via 172.18.32.1, 00:00:24, Serial0/0/0\nO 172.18.109.64/26 [110/20] via 172.18.32.6, 00:00:56, Serial0/0/1\nO 172.18.109.128/26 [110/10] via 172.18.32.1, 00:00:24, Serial0/0/0\nC 172.18.109.192/27 is directly connected, GigabitEthernet0/0\nL 172.18.109.193/27 is directly connected, GigabitEthernet0/0\nC 172.18.109.224/27 is directly connected, GigabitEthernet0/1\nL 172.18.109.225/27 is directly connected, GigabitEthernet0/1\n172.18.32.0/24 is variably subnetted, 4 subnets, 2 masks\nC 172.18.32.0/30 is directly connected, Serial0/0/0\nL 172.18.32.2/32 is directly connected, Serial0/0/0\nC 172.18.32.4/30 is directly connected, Serial0/0/1\nL 172.18.32.5/32 is directly connected, Serial0/0/1\nS 172.18.33.0/26 [1/0] via 172.18.32.1, 00:00:24, Serial0/0/0\nR1#\n\nRefer to the exhibit. Which interface will be the exit interface to forward a data packet that has the destination IP address 172.18.109.152?",
      o: ["Serial0/0/0", "GigabitEthernet0/0", "GigabitEthernet0/1", "None, the packet will be dropped"],
      a: [0],
    },
    {
      n: 49,
      q: "Which command would create a valid IPv6 default route?",
      o: ["ipv6 route ::/0 fe80::1", "ipv6 route 2001:db8:acad:1::/64 ::1", "ipv6 route ::/0 2001:db8:acad:2::a", "ipv6 route ::/128 2001:db8:acad:1::1"],
      a: [2],
      why: "The correct prefix and prefix length for a default route is ::/0, which matches any address. ::/128 matches only the specific address of all zeros. When creating a static route that uses a link-local address as the next hop, an exit interface must also be specified for the route to be valid.",
    },
    {
      n: 50,
      q: "Gateway of last resort is not set\n\n10.0.0.0/30 is subnetted, 2 subnets\nC 10.0.0.0 is directly connected, Serial0/0/0\nC 10.0.0.4 is directly connected, Serial0/0/1\n192.168.10.0/26 is subnetted, 3 subnets\nS 192.168.10.0 is directly connected, Serial0/0/0\nC 192.168.10.64 is directly connected, FastEthernet0/0\nS 192.168.10.128 [1/0] via 10.0.0.6\n\nWhat will router R2 do with a packet destined for 192.168.10.129?",
      img: "images/pf-q50.png",
      alt: "R2 connects to R1 over S0/0/0 (R1 is 10.0.0.1/30, R2 is 10.0.0.2/30) and to R3 over S0/0/1 (R2 is 10.0.0.5/30, R3 is 10.0.0.6/30). The Fa0/0 LANs are 192.168.10.0/26 on R1, 192.168.10.64/26 on R2 and 192.168.10.128/26 on R3.",
      o: ["drop the packet", "send the packet out interface Serial0/0/0", "send the packet out interface Serial0/0/1", "send the packet out interface FastEthernet0/0"],
      a: [2],
      why: "When a static route is configured with the next hop address (as in the case of the 192.168.10.128 network), the output of the show ip route command lists the route as \"via\" a particular IP address. The router has to look up that IP address to determine which interface to send the packet out. Because the IP address of 10.0.0.6 is part of network 10.0.0.4, the router sends the packet out interface Serial0/0/1.",
    },
    {
      n: 51,
      q: "Consider the following command:\n\nip route 192.168.10.0 255.255.255.0 10.10.10.2 5\n\nWhat does the 5 at the end of the command signify?",
      o: ["metric", "exit interface", "administrative distance", "maximum number of hops to the 192.168.10.0/24 network"],
      a: [2],
      why: "The 5 at the end of the command signifies administrative distance. This value is added to floating static routes or routes that only appear in the routing table when the preferred route has gone down. The 5 at the end of the command signifies administrative distance configured for the static route. This value indicates that the floating static route will appear in the routing table when the preferred route (with an administrative distance less than 5) is down.",
    },
    {
      n: 52,
      q: "Refer to the exhibit. Router R1 has an OSPF neighbor relationship with the ISP router over the 192.168.0.32 network. The 192.168.0.36 network link should serve as a backup when the OSPF link goes down. The floating static route command ip route 0.0.0.0 0.0.0.0 S0/0/1 100 was issued on R1 and now traffic is using the backup link even when the OSPF link is up and functioning. Which change should be made to the static route command so that traffic will only use the OSPF link when it is up?",
      img: "images/pf-q52.png",
      alt: "R1 and ISP are joined by two serial links. The S0/0/0 link is 192.168.0.32/30 and runs OSPF (R1 is .33, ISP is .34). The S0/0/1 link is 192.168.0.36/30 (R1 is .37, ISP is .38). ISP is inside the Internet cloud.",
      o: ["Add the next hop neighbor address of 192.168.0.36.", "Change the administrative distance to 1.", "Change the destination network to 192.168.0.34.", "Change the administrative distance to 120."],
      a: [3],
      why: "The problem with the current floating static route is that the administrative distance is set too low. The administrative distance will need to be higher than that of OSPF, which is 110, so that the router will only use the OSPF link when it is up.",
    },
    {
      n: 53,
      q: "Refer to the exhibit. When a packet arrives on interface Serial0/0/0 on R1, with a destination IP address of PC1, which two events occur? (Choose two)",
      img: "images/pf-q53.png",
      alt: "PC1 (192.168.10.2/24) connects through SW1 to R1 Gig0/1. PC2 (192.168.11.2/24) connects through SW2 to R1 Gig0/0. R1 S0/0/0 connects to R2 S0/0/1 over a PPP link, 10.0.0.0/30. show ip route on R1: gateway of last resort is 0.0.0.0 to network 0.0.0.0. C 10.0.0.0/30 and L 10.0.0.1/32 on Serial0/0/0. C 192.168.10.0/24 and L 192.168.10.1/32 on GigabitEthernet0/1. C 192.168.11.0/24 and L 192.168.11.1/32 on GigabitEthernet0/0. S* 0.0.0.0/0 on Serial0/0/0.",
      o: ["Router R1 will forward the packet out Gig0/0.", "Router R1 will forward the packet out Gig0/1.", "Router R1 will forward the packet out S0/0/0.", "Router R1 will de-encapsulate the packet and encapsulate it in a PPP frame.", "Router R1 will de-encapsulate the packet and encapsulate it in an Ethernet frame."],
      a: [1, 4],
      why: "A router will look in the routing table for a destination network and locate an exit interface to forward a packet to a destination. After the exit interface is determined, the router will encapsulate a packet into the correct frame type.",
    },
    {
      n: 54,
      q: "A junior technician was adding a route to a LAN router. A traceroute to a device on the new network revealed a wrong path and unreachable status. What should be done or checked?",
      o: ["Check the configuration of the exit interface on the new static route.", "Verify that the static route to the server is present in the routing table.", "Check the configuration on the floating static route and adjust the AD.", "Create a floating static route to that network."],
      a: [0],
    },
    {
      n: 55,
      q: "Refer to the exhibit. How was the host route 2001:DB8:CAFE:4::1/128 installed in the routing table?",
      img: "images/pf-q55.png",
      alt: "Output of show ipv6 route on R1. S ::/0 [1/0] via Serial0/0/0. C 2001:DB8:CAFE:1::/64 and L 2001:DB8:CAFE:1::1/128 via GigabitEthernet0/1. C 2001:DB8:CAFE:2::/64 and L 2001:DB8:CAFE:2::1/128 via GigabitEthernet0/0. C 2001:DB8:CAFE:3::/64 and L 2001:DB8:CAFE:3::1/128 via Serial0/0/0. S 2001:DB8:CAFE:4::1/128 [1/0] via Serial0/0/0. L FF00::/8 via Null0.",
      o: ["The route was automatically installed when an IP address was configured on an active interface.", "The route was dynamically learned from another router.", "The route was manually entered by an administrator.", "The route was dynamically created by router R1."],
      a: [2],
      why: "A host route is an IPv6 route with a 128-bit mask. A host route can be installed in a routing table automatically when an IP address is configured on a router interface or manually if a static route is created.",
    },
  ],
});

addExam(9, {
  module: "Available and Reliable Networks Exam",
  title: "Available and Reliable Networks Exam",
  questions: [
    {
      n: 1,
      q: "Match the DHCP message types to the order of the DHCPv4 process.",
      match: [
        ["DHCPACK", "Step 4"],
        ["DHCPREQUEST", "Step 3"],
        ["DHCPDISCOVER", "Step 1"],
        ["DHCPOFFER", "Step 2"],
      ],
    },
    {
      n: 2,
      q: "Open the PT Activity. Perform the tasks in the activity instructions and then answer the question.\n\nWhat is the keyword that is displayed on www.netacad.com?",
      file: "files/ar-q2-dhcpv6.pka",
      o: ["DHCP", "IPv6", "Cisco", "Router", "switch", "networking"],
      a: [3],
      why: "In order for the host to receive the address of the DNS server, the host must use stateless DHCPv6. The router is configured with the correct DHCPv6 pool, but is missing the command ipv6 nd other-config-flag that signals to the host that it should use DHCPv6 to get additional address information. This command should be added to the interface Gigabit0/0 configuration on the router.",
      note: "The exam screenshot didn't show the right answer. This one comes from an unofficial answer site, so complete the PT Activity to confirm the keyword.",
    },
    {
      n: 3,
      q: "Which statement describes HSRP?",
      o: ["If the virtual router master fails, one router is elected as the virtual router master with the other routers acting as backups.", "It is an open standard protocol.", "It uses ICMP to allow IPv4 hosts to locate routers that provide IPv4 connectivity to remote IP networks.", "It is used within a group of routers for selecting an active device and a standby device to provide gateway services to a LAN."],
      a: [3],
      why: "It is VRRP that elects one router as the virtual router master, with the other routers acting as backups in case the virtual router master fails. HSRP is a Cisco-proprietary protocol. IRDP uses ICMP messages to allow IPv4 hosts to locate routers that provide IPv4 connectivity to other (nonlocal) IP networks. HSRP selects active and standby routers to provide gateway services to hosts on a LAN.",
    },
    {
      n: 4,
      q: "After a host has generated an IPv6 address by using the DHCPv6 or SLAAC process, how does the host verify that the address is unique and therefore usable?",
      o: ["The host sends an ICMPv6 echo request message to the DHCPv6 or SLAAC-learned address and if no reply is returned, the address is considered unique.", "The host sends an ICMPv6 neighbor solicitation message to the DHCP or SLAAC-learned address and if no neighbor advertisement is returned, the address is considered unique.", "The host checks the local neighbor cache for the learned address and if the address is not cached, it is considered unique.", "The host sends an ARP broadcast to the local link and if no hosts send a reply, the address is considered unique."],
      a: [1],
      why: "Before a host can actually configure and use an IPv6 address learned through SLAAC or DHCP, the host must verify that no other host is already using that address. To verify that the address is indeed unique, the host sends an ICMPv6 neighbor solicitation to the address. If no neighbor advertisement is returned, the host considers the address to be unique and configures it on the interface.",
    },
    {
      n: 5,
      q: "Which statement is true about DHCP operation?",
      o: ["If the client receives several DHCPOFFER messages from different servers, it sends a unicast DHCPREQUEST message to the server from which it chooses to obtain the IP information.", "A client must wait for lease expiration before it sends another DHCPREQUEST message.", "When a device that is configured to use DHCP boots, the client broadcasts a DHCPDISCOVER message to identify any available DHCP servers on the network.", "The DHCPDISCOVER message contains the IP address and subnet mask to be assigned, the IP address of the DNS server, and the IP address of the default gateway."],
      a: [2],
      why: "The client broadcasts a DHCPDISCOVER message to identify any available DHCP servers on the network. A DHCP server replies with a DHCPOFFER message. This message offers to the client a lease that contains such information as the IP address and subnet mask to be assigned, the IP address of the DNS server, and the IP address of the default gateway. After the client receives the lease, the received information must be renewed through another DHCPREQUEST message prior to the lease expiration.",
    },
    {
      n: 6,
      q: "Which DHCPv4 message will a client send to accept an IPv4 address that is offered by a DHCP server?",
      o: ["unicast DHCPACK", "broadcast DHCPACK", "unicast DHCPREQUEST", "broadcast DHCPREQUEST"],
      a: [3],
      why: "When a DHCP client receives DHCPOFFER messages, it will send a broadcast DHCPREQUEST message for two purposes. First, it indicates to the offering DHCP server that it would like to accept the offer and bind the IP address. Second, it notifies any other responding DHCP servers that their offers are declined.",
    },
    {
      n: 7,
      q: "A host PC is attempting to lease an address through DHCP. What message is sent by the server to let the client know it is able to use the provided IP information?",
      o: ["DHCPDISCOVER", "DHCPOFFER", "DHCPREQUEST", "DHCPACK", "DHCPNACK"],
      a: [3],
      why: "When a host uses DHCP to automatically configure an IP address, it typically sends two messages: the DHCPDISCOVER message and the DHCPREQUEST message. These two messages are usually sent as broadcasts to ensure that all DHCP servers receive them. The servers respond to these messages using DHCPOFFER, DHCPACK, and DHCPNACK messages, depending on the circumstance.",
    },
    {
      n: 8,
      q: "Which protocol automates assignment of IP addresses on a network, and which port number does it use? (Choose two.)",
      o: ["DHCP", "DNS", "SMB", "53", "67", "80"],
      a: [0, 4],
      why: "DNS uses port 53 and translates URLs to IP addresses. SMB provides shared access to files and printers and uses port 445. Port 80 is used by HTTP. HTTP is a protocol used to communicate between a web browser and a server.",
    },
    {
      n: 9,
      q: "Which command, when issued in the interface configuration mode of a router, enables the interface to acquire an IPv4 address automatically from an ISP, when that link to the ISP is enabled?",
      o: ["ip dhcp pool", "ip address dhcp", "service dhcp", "ip helper-address"],
      a: [1],
      why: "The ip address dhcp interface configuration command configures an Ethernet interface as a DHCP client. The service dhcp global configuration command enables the DHCPv4 server process on the router. The ip helper-address command is issued to enable DHCP relay on the router. The ip dhcp pool command creates the name of a pool of addresses that the server can assign to hosts.",
    },
    {
      n: 10,
      q: "Which set of commands will configure a router as a DHCP server that will assign IPv4 addresses to the 192.168.100.0/23 LAN while reserving the first 10 and the last addresses for static assignment?",
      o: ["ip dhcp excluded-address 192.168.100.1 192.168.100.10\nip dhcp excluded-address 192.168.100.254\nip dhcp pool LAN-POOL-100\nnetwork 192.168.100.0 255.255.255.0\nip default-gateway 192.168.100.1", "ip dhcp excluded-address 192.168.100.1 192.168.100.10\nip dhcp excluded-address 192.168.101.254\nip dhcp pool LAN-POOL-100\nnetwork 192.168.100.0 255.255.254.0\ndefault-router 192.168.100.1", "dhcp pool LAN-POOL-100\nip dhcp excluded-address 192.168.100.1 192.168.100.9\nip dhcp excluded-address 192.168.100.254\nnetwork 192.168.100.0 255.255.254.0\ndefault-router 192.168.101.1", "ip dhcp excluded-address 192.168.100.1 192.168.100.9\nip dhcp excluded-address 192.168.101.254\nip dhcp pool LAN-POOL-100\nip network 192.168.100.0 255.255.254.0\nip default-gateway 192.168.100.1"],
      a: [1],
      why: "The /23 prefix is equivalent to a network mask of 255.255.254.0. The network usable IPv4 address range is 192.168.100.1 to 192.168.101.254 inclusive. The commands dhcp pool, ip default-gateway, and ip network are not valid DHCP configuration commands.",
    },
    {
      n: 11,
      q: "What is a result when the DHCP servers are not operational in a network?",
      o: ["Workstations are assigned with the IP address 0.0.0.0.", "Workstations are assigned with the IP address 127.0.0.1.", "Workstations are assigned with IP addresses in the 10.0.0.0/8 network.", "Workstations are assigned with IP addresses in the 169.254.0.0/16 network."],
      a: [3],
      why: "When workstations are configured with obtaining IP address automatically but DHCP servers are not available to respond to the requests, a workstation can assign itself an IP addresses from the 169.254.0.0/16 network.",
    },
    {
      n: 12,
      q: "A small coffee shop is offering free Wi-Fi to customers. The network includes a wireless router and a DSL modem that is connected to the local phone company. What method is typically used to configure the connection to the phone company?",
      o: ["Set the WAN connection in the wireless router as a DHCP client.", "Set the DSL modem as a DHCP client to get a public IP address from the wireless router.", "Set the connection between the wireless router and the DSL modem as a private IP network.", "Set the DSL modem as a DHCP client to the phone company and a DHCP server for the internal connection."],
      a: [0],
      why: "In a SOHO environment, a wireless router connects to an ISP via a DSL or cable modem. The IP address between the wireless router and ISP site is typically assigned by the ISP through DHCP. The DSL modem does not manage IP address allocation.",
    },
    {
      n: 13,
      q: "A client device on an Ethernet segment needs an IP address in order to communicate on the network. A DHCP server with IP address 192.168.1.1 has been configured and enabled on the network. How will a client device obtain a usable IP address for this network?",
      o: ["Send a DHCPREQUEST packet to IP address 255.255.255.255.", "Send a DHCPACK packet to the default gateway address.", "Send a DHCPDISCOVER message to physical address FF-FF-FF-FF-FF-FF.", "Use a statically configured IP address from the pool of IP addresses that is offered by the DHCP server."],
      a: [2],
      why: "Like IP addressing, there is also a special MAC address for broadcast purposes: FF-FF-FF-FF-FF-FF. When a DHCP client needs to send a DHCP Discover message in order to seek DHCP servers, the client will use this MAC address as the destination MAC address in the Ethernet frame. It does this because it has no knowledge of the IP and MAC addresses of DHCP servers.",
    },
    {
      n: 14,
      q: "What is the reason that an ISP commonly assigns a DHCP address to a wireless router in a SOHO environment?",
      o: ["better connectivity", "better network performance", "easy IP address management", "easy configuration on ISP firewall"],
      a: [2],
      why: "In a SOHO environment, a wireless router connects to the ISP via a DSL or cable modem. The IP address between the wireless router and ISP site is typically assigned by the ISP through DHCP. This method facilitates the IP addressing management in that IP addresses for clients are dynamically assigned so that if a client is dropped, the assigned IP address can be easily reassigned to another client.",
    },
    {
      n: 15,
      q: "What is one indication that a Windows computer did not receive an IPv4 address from a DHCP server?",
      o: ["The computer cannot ping 127.0.0.1.", "Windows displays a DHCP timeout message.", "The computer receives an IP address that starts with 169.254.", "The computer cannot ping other devices on the same network with IP addresses in the 169.254.0.0/16 range."],
      a: [2],
      why: "When a Windows PC cannot communicate with an IPv4 DHCP server, the computer automatically assigns an IP address in the 169.254.0.0/16 range. Any other device on the same network that receives an address in the same range is reachable.",
    },
    {
      n: 16,
      q: "Refer to the exhibit. PC1 is configured to obtain a dynamic IP address from the DHCP server. PC1 has been shut down for two weeks. When PC1 boots and tries to request an available IP address, which destination IP address will PC1 place in the IP header?",
      img: "images/ar-q16.png",
      alt: "A switch connects a DHCP server (192.168.1.8/24), PC1 (192.168.1.130/24), and router R1 on Fa0/1 (192.168.1.1/24).",
      o: ["192.168.1.1", "192.168.1.8", "192.168.1.255", "255.255.255.255"],
      a: [3],
      why: "When a host boots and has been configured for dynamic IP addressing, the device tries to obtain a valid IP address. It sends a DHCPDISCOVER message. This is a broadcast message because the DHCP server address is unknown (by design). The destination IP address in the IP header is 255.255.255.255 and the destination MAC address is FF:FF:FF:FF:FF:FF.",
    },
    {
      n: 17,
      q: "Which message does an IPv4 host use to reply when it receives a DHCPOFFER message from a DHCP server?",
      o: ["DHCPACK", "DHCPDISCOVER", "DHCPOFFER", "DHCPREQUEST"],
      a: [3],
      why: "When the client receives the DHCPOFFER from the server, it sends back a DHCPREQUEST broadcast message. On receiving the DHCPREQUEST message, the server replies with a unicast DHCPACK message.",
    },
    {
      n: 18,
      q: "Which kind of message is sent by a DHCP client when its IP address lease has expired?",
      o: ["a DHCPDISCOVER broadcast message", "a DHCPREQUEST broadcast message", "a DHCPREQUEST unicast message", "a DHCPDISCOVER unicast message"],
      a: [0],
      note: "This is graded by the real answer, not the exam's key, which looks wrong. The exam's answer is \"a DHCPREQUEST unicast message\". A client sends that to its original server to renew a lease before it expires. Once the lease has expired, the client gives up the address and starts over with a DHCPDISCOVER broadcast.",
    },
    {
      n: 19,
      q: "What is an advantage of configuring a Cisco router as a relay agent?",
      o: ["It will allow DHCPDISCOVER messages to pass without alteration.", "It can forward both broadcast and multicast messages on behalf of clients.", "It can provide relay services for multiple UDP services.", "It reduces the response time from a DHCP server."],
      a: [2],
      why: "By default, the ip helper-address command forwards the following eight UDP services:\n• Port 37: Time\n• Port 49: TACACS\n• Port 53: DNS\n• Port 67: DHCP/BOOTP client\n• Port 68: DHCP/BOOTP server\n• Port 69: TFTP\n• Port 137: NetBIOS name service\n• Port 138: NetBIOS datagram service",
      note: "The exam's explanation has two ports swapped. Port 67 is the DHCP/BOOTP server and port 68 is the client.",
    },
    {
      n: 20,
      q: "A company uses the SLAAC method to configure IPv6 addresses for the employee workstations. Which address will a client use as its default gateway?",
      o: ["the all-routers multicast address", "the link-local address of the router interface that is attached to the network", "the unique local address of the router interface that is attached to the network", "the global unicast address of the router interface that is attached to the network"],
      a: [1],
      why: "When a PC is configured to use the SLAAC method for configuring IPv6 addresses, it will use the prefix and prefix-length information that is contained in the RA message, combined with a 64-bit interface ID (obtained by using the EUI-64 process or by using a random number that is generated by the client operating system), to form an IPv6 address. It uses the link-local address of the router interface that is attached to the LAN segment as its IPv6 default gateway address.",
    },
    {
      n: 21,
      q: "Match the descriptions to the corresponding DHCPv6 server type.",
      match: [
        ["Enabled in RA messages with the ipv6 nd other-config-flag command", "Stateless DHCPv6"],
        ["Clients send only DHCPv6 INFORMATION-REQUEST messages to the server", "Stateless DHCPv6"],
        ["Enabled on the client with the ipv6 address autoconfig command", "Stateless DHCPv6"],
        ["The M flag is set to 1 in RA messages", "Stateful DHCPv6"],
        ["Uses the address command to create a pool of addresses for clients", "Stateful DHCPv6"],
        ["Enabled on the client with the ipv6 address dhcp command", "Stateful DHCPv6"],
      ],
    },
    {
      n: 22,
      q: "Refer to the exhibit. A network administrator is implementing the stateless DHCPv6 operation for the company. Clients are configuring IPv6 addresses as expected. However, the clients are not getting the DNS server address and the domain name information configured in the DHCP pool. What could be the cause of the problem?",
      img: "images/ar-q22.png",
      alt: "Commands entered on R1: ipv6 unicast-routing; ipv6 dhcp pool ACAD_NET; dns-server 2001:db8:acad:a1::10; domain-name netacad.net; exit; interface gigabitEthernet 0/0; ipv6 address 2001:db8:acad:1::1/64; ipv6 dhcp server ACAD_NET; end. show ipv6 dhcp pool: DHCPv6 pool ACAD_NET, DNS server 2001:DB8:ACAD:A1::10, Domain name netacad.net, Active clients 0.",
      o: ["The GigabitEthernet interface is not activated.", "The router is configured for SLAAC operation.", "The DNS server address is not on the same network as the clients are on.", "The clients cannot communicate with the DHCPv6 server, evidenced by the number of active clients being 0."],
      a: [1],
      why: "The router is configured for SLAAC operation because there is no configuration command to change the RA M and O flag value. By default, both M and O flags are set to 0. In order to permit stateless DHCPv6 operation, the interface command ipv6 nd other-config-flag should be issued. The GigabitEthernet interface is in working condition because clients can get RA messages and configure their IPv6 addresses as expected. Also, the fact that R1 is the DHCPv6 server and clients are getting RA messages indicates that clients can communicate with the DHCP server. The number of active clients is 0 because the DHCPv6 server does not maintain the state of clients IPv6 addresses (it is not configured for stateful DHCPv6 operation). The DNS server address issue is not relevant to the problem.",
    },
    {
      n: 23,
      q: "Match the DHCP message types to the order of the stateful DHCPv6 process when a client first connects to an IPv6 network.",
      match: [
        ["DHCPv6 REQUEST", "Step 3"],
        ["DHCPv6 SOLICIT", "Step 1"],
        ["DHCPv6 REPLY", "Step 4"],
        ["DHCPv6 ADVERTISE", "Step 2"],
      ],
    },
    {
      n: 24,
      q: "Refer to the exhibit. Based on the output that is shown, what kind of IPv6 addressing is being configured?",
      img: "images/ar-q24.png",
      alt: "R1 show running-config: ipv6 dhcp pool IPV6 with dns-server 2001:DB8:1234:5678::100 and domain-name netacad.com. interface FastEthernet0/0 with ipv6 nd other-config-flag and ipv6 dhcp server IPV6. Other output is omitted.",
      o: ["SLAAC", "stateful DHCPv6", "stateless DHCPv6", "static link-local"],
      a: [2],
      why: "Stateful DHCPv6 pools are configured with address prefixes for hosts via the address command, whereas stateless DHCPv6 pools typically only contain information such as DNS server addresses and the domain name. RA messages that are sent from routers that are configured as stateful DHCPv6 servers have the M flag set to 1 with the command ipv6 nd managed-config-flag, whereas stateless DHCPv6 servers are indicated by setting the O flag to 1 with the ipv6 nd other-config-flag command.",
    },
    {
      n: 25,
      q: "Refer to the exhibit. What should be done to allow PC-A to receive an IPv6 address from the DHCPv6 server?",
      img: "images/ar-q25.png",
      alt: "RTR1 Fa0/0 (::1) connects through SW1 to PC-A on 2001:DB8:1234:5678::/64. RTR1 Fa0/1 (::1) connects through SW2 to a DHCPv6 server, 2001:DB8:1234:ABCD::10/64, on 2001:DB8:1234:ABCD::/64. RTR1 show running-config: interface FastEthernet0/0 has ip address dhcp, duplex auto, speed auto, ipv6 address 2001:DB8:1234:5678::1/64, ipv6 nd managed-config-flag. interface FastEthernet0/1 has no ip address, duplex auto, speed auto, ipv6 address 2001:DB8:1234:ABCD::1/64.",
      o: ["Add the ipv6 dhcp relay command to interface Fa0/0.", "Configure the ipv6 nd managed-config-flag command on interface Fa0/1.", "Change the ipv6 nd managed-config-flag command to ipv6 nd other-config-flag.", "Add the IPv6 address 2001:DB8:1234:5678::10/64 to the interface configuration of the DHCPv6 server."],
      a: [0],
      why: "Client DHCPv6 messages are sent to a multicast address with link-local scope, which means that the messages will not be forwarded by routers. Because the client and server are on different subnets on different interfaces, the message will not reach the server. The router can be configured to relay the DHCPv6 messages from the client to the server by configuring the ipv6 dhcp relay command on the interface that is connected to the client.",
    },
    {
      n: 26,
      q: "Match the step number to the sequence of stages that occur during the HSRP failover process.",
      match: [
        ["The new forwarding router assumes both the IP and MAC addresses of the virtual router.", "Step 4"],
        ["The standby router assumes the role of the forwarding router.", "Step 3"],
        ["The forwarding router fails.", "Step 1"],
        ["The standby router stops seeing hello messages from the forwarding router.", "Step 2"],
      ],
    },
    {
      n: 27,
      q: "Refer to the exhibit. Which destination MAC address is used when frames are sent from the workstation to the default gateway?",
      img: "images/ar-q27.png",
      alt: "A workstation connects through a switch to a forwarding router and a standby router, which both connect to the core. A virtual router is shown between them. The workstation's traffic path goes through the forwarding router to the core.",
      o: ["MAC address of the forwarding router", "MAC addresses of both the forwarding and standby routers", "MAC address of the standby router", "MAC address of the virtual router"],
      a: [3],
      why: "The IP address of the virtual router acts as the default gateway for all the workstations. Therefore, the MAC address that is returned by the Address Resolution Protocol to the workstation will be the MAC address of the virtual router.",
    },
    {
      n: 28,
      q: "Match the FHRP protocols to the appropriate description.",
      match: [
        ["A Cisco proprietary FHRP that provides load sharing in addition to redundancy", "GLBP"],
        ["A Cisco proprietary FHRP that provides redundancy through use of an active device and standby device", "HSRP"],
        ["An open standard FHRP that provides redundancy through use of a virtual routers master and one or more backups", "VRRP"],
      ],
    },
    {
      n: 29,
      q: "Refer to the exhibit. What protocol can be configured on gateway routers R1 and R2 that will allow traffic from the internal LAN to be load balanced across the two gateways to the Internet?",
      img: "images/ar-q29.png",
      alt: "An internal LAN connects to two switches. Each switch connects to both routers, R1 and R2, and each router has its own serial link to the Internet.",
      o: ["STP", "PVST", "PVST+", "GLBP"],
      a: [3],
      why: "GLBP, or Group Load Balancing Protocol, allows multiple routers to act as a single default gateway for hosts. GLBP load balances the traffic across the individual routers on a per host basis.",
      note: "The exam's explanation gets the name slightly wrong. GLBP stands for Gateway Load Balancing Protocol.",
    },
    {
      n: 30,
      q: "A network administrator is analyzing the features that are supported by different first-hop router redundancy protocols. Which statement describes a feature that is associated with HSRP?",
      o: ["HSRP uses active and standby routers.", "It uses ICMP messages in order to assign the default gateway to hosts.", "It allows load balancing between a group of redundant routers.", "HSRP is nonproprietary."],
      a: [0],
      why: "The HSRP first-hop router redundancy protocol is Cisco proprietary and supports standby and active devices. VRRPv2 and VRRPv3 are nonproprietary. GLBP is Cisco proprietary and supports load balancing between a group of redundant routers.",
    },
    {
      n: 31,
      q: "Refer to the exhibit. A network engineer is troubleshooting host connectivity on a LAN that uses a first hop redundancy protocol. Which IPv4 gateway address should be configured on the host?",
      img: "images/ar-q31.png",
      alt: "FastEthernet0/1 - Group 1. State is Active. Virtual IP address is 192.168.2.100. Hello time 3 sec, hold time 10 sec. Preemption disabled. Active is local. Standby is 192.168.2.2, priority 100. Priority 100 (default). Weighting 100 (default 100). Load balancing: round-robin. Group members: 001e.7aa3.5e71 (192.168.2.1) local, 001e.7aa3.5f31 (192.168.2.2). There are 2 forwarders (1 active). Forwarder 1: State is Active, MAC address is 0007.b400.0101 (default), Owner ID is 001e.7aa3.5e71, Redirection enabled.",
      o: ["192.168.2.0", "192.168.2.1", "192.168.2.2", "192.168.2.100"],
      a: [3],
      why: "The host default gateway address should be the FHRP (in this case GLBP) virtual IP address.",
    },
    {
      n: 32,
      q: "Which FHRP implementation is a Cisco-proprietary protocol that supports IPv4 load sharing?",
      o: ["GLBP", "VRRPv3", "GLBP for IPv6", "VRRPv2"],
      a: [0],
    },
    {
      n: 33,
      q: "The address pool of a DHCP server is configured with 10.19.44.0/24. The network administrator reserves 3 IP addresses for servers. How many IP addresses are left in the pool to be assigned to other hosts?",
      o: ["251", "249", "241", "255", "252"],
      a: [0],
      why: "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts",
    },
  ],
});

// ---------- ENSA additions (synced from NetAcad) ----------
const addEnsaExam = (after, exam) => {
  const { quizzes } = COURSES.find(c => c.course === "ENSA");
  const next = quizzes.findIndex(z => z.module.startsWith(`Module ${after + 1}:`));
  quizzes.splice(next < 0 ? quizzes.length : next, 0, exam);
};

// Insert 2.2.3 Check Your Understanding - The Wildcard Masks inside Module 2 (before 2.7 Module Quiz).
(() => {
  const { quizzes } = COURSES.find(c => c.course === "ENSA");
  const idx = quizzes.findIndex(z => z.title.startsWith("2.7"));
  quizzes.splice(idx < 0 ? quizzes.length : idx, 0, {
  "module": "Module 2: Single-Area OSPFv2 Configuration",
  "title": "2.2.3 Check Your Understanding - The Wildcard Masks",
  "questions": [
    {
      "n": 1,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for the network 10.0.0.0/8.",
      "o": [
        "255.0.0.0 and 0.255.255.255",
        "255.0.0.0 and 0.0.0.255",
        "255.255.0.0 and 0.0.255.255",
        "255.255.255.0 and 0.0.0.255"
      ],
      "a": [
        0
      ],
      "why": "A /8 prefix has subnet mask 255.0.0.0. Subtracting from 255.255.255.255 gives wildcard mask 0.255.255.255."
    },
    {
      "n": 2,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for the network 172.16.0.0/16.",
      "o": [
        "255.255.0.0 and 0.0.255.255",
        "255.255.0.0 and 0.255.255.255",
        "255.255.255.0 and 0.0.0.255",
        "255.255.128.0 and 0.0.127.255"
      ],
      "a": [
        0
      ],
      "why": "A /16 prefix has subnet mask 255.255.0.0. Subtracting from 255.255.255.255 gives wildcard mask 0.0.255.255."
    },
    {
      "n": 3,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for the network 192.168.10.0/24.",
      "o": [
        "255.255.255.0 and 0.0.0.255",
        "255.255.255.0 and 0.0.0.0",
        "255.255.255.128 and 0.0.0.127",
        "255.255.255.255 and 0.0.0.0"
      ],
      "a": [
        0
      ],
      "why": "A /24 prefix has subnet mask 255.255.255.0. Subtracting from 255.255.255.255 gives wildcard mask 0.0.0.255."
    },
    {
      "n": 4,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for the network 192.168.1.64/26.",
      "o": [
        "255.255.255.192 and 0.0.0.63",
        "255.255.255.192 and 0.0.0.64",
        "255.255.255.224 and 0.0.0.31",
        "255.255.255.128 and 0.0.0.127"
      ],
      "a": [
        0
      ],
      "why": "A /26 prefix has subnet mask 255.255.255.192. Subtracting 192 from 255 gives 63, so the wildcard mask is 0.0.0.63."
    },
    {
      "n": 5,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for the network 172.16.10.32/27.",
      "o": [
        "255.255.255.224 and 0.0.0.31",
        "255.255.255.224 and 0.0.0.32",
        "255.255.255.240 and 0.0.0.15",
        "255.255.255.192 and 0.0.0.63"
      ],
      "a": [
        0
      ],
      "why": "A /27 prefix has subnet mask 255.255.255.224. Subtracting 224 from 255 gives 31, so the wildcard mask is 0.0.0.31."
    },
    {
      "n": 6,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for the network 10.1.1.16/28.",
      "o": [
        "255.255.255.240 and 0.0.0.15",
        "255.255.255.240 and 0.0.0.16",
        "255.255.255.248 and 0.0.0.7",
        "255.255.255.224 and 0.0.0.31"
      ],
      "a": [
        0
      ],
      "why": "A /28 prefix has subnet mask 255.255.255.240. Subtracting 240 from 255 gives 15, so the wildcard mask is 0.0.0.15."
    },
    {
      "n": 7,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for the point-to-point link 10.10.10.4/30.",
      "o": [
        "255.255.255.252 and 0.0.0.3",
        "255.255.255.252 and 0.0.0.4",
        "255.255.255.248 and 0.0.0.7",
        "255.255.255.255 and 0.0.0.0"
      ],
      "a": [
        0
      ],
      "why": "A /30 prefix has subnet mask 255.255.255.252. Subtracting 252 from 255 gives 3, so the wildcard mask is 0.0.0.3."
    },
    {
      "n": 8,
      "q": "Calculate the decimal subnet mask and OSPF wildcard mask for a single host interface 192.168.1.1/32.",
      "o": [
        "255.255.255.255 and 0.0.0.0",
        "255.255.255.255 and 0.0.0.1",
        "255.255.255.0 and 0.0.0.255",
        "0.0.0.0 and 255.255.255.255"
      ],
      "a": [
        0
      ],
      "why": "A /32 host route has subnet mask 255.255.255.255 and wildcard mask 0.0.0.0 (matching all 32 bits exactly)."
    }
  ]
});
})();

addEnsaExam(2, {
  "module": "OSPF Concepts and Configuration Exam",
  "title": "OSPF Concepts and Configuration Exam",
  "questions": [
    {
      "n": 1,
      "q": "What will an OSPF router prefer to use first as a router ID?",
      "o": [
        "any IP address that is configured using the router-id command",
        "a loopback interface that is configured with the highest IP address on the router",
        "the highest active interface IP that is configured on the router",
        "the highest active interface that participates in the routing process because of a specifically configured network statement"
      ],
      "a": [
        0
      ],
      "why": "The first preference for an OSPF router ID is an explicitly configured 32-bit address. This address is not included in the routing table and is not defined by the network command. If a router ID that is configured through the router-id command is not available, OSPF routers next use the highest IP address available on a loopback interface, as loopbacks used as router IDs are also not routable addresses. Lacking either of these alternatives, an OSPF router will use the highest IP address from its active physical interfaces."
    },
    {
      "n": 2,
      "q": "Match the description to the term.",
      "match": [
        [
          "This is where the details of the neighboring routers can be found.",
          "Adjacency database"
        ],
        [
          "This is the algorithm used by OSPF.",
          "Shortest Path First"
        ],
        [
          "All the routers are in the backbone area.",
          "Single-area OSPF"
        ],
        [
          "This is where you can find the topology table.",
          "Link-state database"
        ]
      ]
    },
    {
      "n": 3,
      "q": "Match the OSPF state with the order in which it occurs.",
      "match": [
        [
          "second state",
          "Init state"
        ],
        [
          "seventh state",
          "Full state"
        ],
        [
          "fifth state",
          "Exchange state"
        ],
        [
          "first state",
          "Down state"
        ],
        [
          "fourth state",
          "Exstart state"
        ],
        [
          "third state",
          "Two-way state"
        ],
        [
          "sixth state",
          "Loading state"
        ]
      ]
    },
    {
      "n": 4,
      "q": "What are the two purposes of an OSPF router ID? (Choose two.)",
      "o": [
        "to facilitate the establishment of network convergence",
        "to uniquely identify the router within the OSPF domain",
        "to facilitate the transition of the OSPF neighbor state to Full",
        "to facilitate router participation in the election of the designated router",
        "to enable the SPF algorithm to determine the lowest cost path to remote networks"
      ],
      "a": [
        1,
        3
      ],
      "why": "OSPF router ID does not contribute to SPF algorithm calculations, nor does it facilitate the transition of the OSPF neighbor state to Full. Although the router ID is contained within OSPF messages when router adjacencies are being established, it has no bearing on the actual convergence process."
    },
    {
      "n": 5,
      "q": "In an OSPFv2 configuration, what is the effect of entering the command network 192.168.1.1 0.0.0.0 area 0?",
      "o": [
        "It changes the router ID of the router to 192.168.1.1.",
        "It enables OSPF on all interfaces on the router.",
        "It tells the router which interface to turn on for the OSPF routing process.",
        "It allows all 192.168.1.0 networks to be advertised."
      ],
      "a": [
        2
      ],
      "why": "Entering the command network 192.168.1.1 0.0.0.0 area 0 will turn on only the interface with that IP address for OSPF routing. It does not change the router ID. Instead, OSPF will use the network that is configured on that interface."
    },
    {
      "n": 6,
      "q": "What is the reason for a network engineer to alter the default reference bandwidth parameter when configuring OSPF?",
      "o": [
        "to more accurately reflect the cost of links greater than 100 Mb/s",
        "to increase the speed of the link",
        "to force that specific link to be used in the destination route",
        "to enable the link for OSPF routing"
      ],
      "a": [
        0
      ],
      "why": "By default, Fast Ethernet, Gigabit, and 10 Gigabit Ethernet interfaces all have a cost of 1. Altering the default reference bandwidth alters the cost calculation, allowing each speed to be more accurately reflected in the cost."
    },
    {
      "n": 7,
      "q": "A network engineer has manually configured the hello interval to 15 seconds on an interface of a router that is running OSPFv2. By default, how will the dead interval on the interface be affected?",
      "o": [
        "The dead interval will now be 15 seconds.",
        "The dead interval will now be 30 seconds.",
        "The dead interval will now be 60 seconds.",
        "The dead interval will not change from the default value."
      ],
      "a": [
        2
      ],
      "why": "Cisco IOS automatically modifies the dead interval to four times the hello interval."
    },
    {
      "n": 8,
      "q": "Refer to the exhibit. A network administrator has configured the OSPF timers to the values that are shown in the graphic. What is the result of having those manually configured timers?",
      "img": "images/ensa-cp1-q8.png",
      "alt": "Exhibit for question 8",
      "o": [
        "The R1 dead timer expires between hello packets from R2.",
        "R1 automatically adjusts its own timers to match the R2 timers.",
        "The hello timer on R2 expires every ten seconds.",
        "The neighbor adjacency has formed."
      ],
      "a": [
        0
      ],
      "why": "The dead timer (20 seconds) on R1 expires before the next hello packet from R2 (25 seconds)."
    },
    {
      "n": 9,
      "q": "Refer to the exhibit. Which three statements describe the results of the OSPF election process of the topology that is shown in the exhibit? (Choose three.)",
      "img": "images/ensa-cp1-q9.png",
      "alt": "Exhibit for question 9",
      "o": [
        "R2 will be elected DR.",
        "R1 will be elected BDR.",
        "R3 will be elected BDR.",
        "The R4 router ID is 172.16.1.1.",
        "The R4 FastEthernet 0/0 priority is 128.",
        "The router ID on R2 is the loopback interface."
      ],
      "a": [
        0,
        2,
        3
      ],
      "why": "R2 will be elected DR because it has the highest priority of 255, all of the others have a priority of 1. R3 will be elected BDR because it has the numerically highest router-ID of 192.168.1.4. The R4 router-ID is 172.16.1.1 because it is the IPv4 address attached to the loopback 0 interface."
    },
    {
      "n": 10,
      "q": "By default, what is the OSPF cost for any link with a bandwidth of 100 Mb/s or greater?",
      "o": [
        "1",
        "100",
        "10000",
        "100000000"
      ],
      "a": [
        0
      ],
      "why": "OSPF uses the formula: Cost = 100,000,000 / bandwidth. Because OSPF will only use integers as cost, any bandwidth of 100 Mb/s or greater will all equal a cost of 1."
    },
    {
      "n": 11,
      "q": "Refer to the exhibit. Suppose that routers B, C, and D have a default priority, and router A has a priority 0. Which conclusion can be drawn from the DR/BDR election process?​",
      "img": "images/ensa-cp1-q11.png",
      "alt": "Exhibit for question 11",
      "o": [
        "Router A will become the DR and router D will become the BDR.​",
        "If the DR fails, the new DR will be router B.",
        "If a new router with a higher priority is added to this network, it will become the DR.",
        "If the priority of router C is changed to 255, then it will become the DR."
      ],
      "a": [
        1
      ],
      "why": "If the priority is set to 0, the router is not capable of becoming the DR, so router A cannot be the DR. OSPF DR and BDR elections are not preemptive. If a new router with a higher priority or higher router ID is added to the network after the DR and BDR election, the newly added router does not take over the DR or the BDR role.​"
    },
    {
      "n": 12,
      "q": "What is used to facilitate hierarchical routing in OSPF?",
      "o": [
        "autosummarization",
        "the use of multiple areas",
        "frequent SPF calculations",
        "the election of designated routers"
      ],
      "a": [
        1
      ],
      "why": "OSPF supports the concept of areas to prevent larger routing tables, excessive SPF calculations, and large LSDBs. Only routers within an area share link-state information. This allows OSPF to scale in a hierarchical fashion with all areas that connect to a backbone area."
    },
    {
      "n": 13,
      "q": "Refer to the exhibit. If no router ID was manually configured, what would router Branch1 use as its OSPF router ID?",
      "img": "images/ensa-cp1-q13.gif",
      "alt": "Exhibit for question 13",
      "o": [
        "10.0.0.1",
        "10.1.0.1",
        "192.168.1.100",
        "209.165.201.1"
      ],
      "a": [
        2
      ],
      "why": "In OSPFv2, a Cisco router uses a three-tier method to derive its router ID. The first choice is the manually configured router ID with the router-id command. If the router ID is not manually configured, the router will choose the highest IPv4 address of the configured loopback interfaces. Finally if no loopback interfaces are configured, the router chooses the highest active IPv4 address of its physical interfaces."
    },
    {
      "n": 14,
      "q": "An OSPF router has three directly connected networks; 172.16.0.0/16, 172.16.1.0/16, and 172.16.2.0/16. Which OSPF network command would advertise only the 172.16.1.0 network to neighbors?",
      "o": [
        "router(config-router)# network 172.16.1.0 0.0.255.255 area 0",
        "router(config-router)# network 172.16.0.0 0.0.15.255 area 0",
        "router(config-router)# network 172.16.1.0 255.255.255.0 area 0",
        "router(config-router)# network 172.16.1.0 0.0.0.0 area 0"
      ],
      "a": [
        2
      ],
      "why": "To advertise only the 172.16.1.0/16 network the wildcard mask used in the network command must match the first 16-bits exactly. To match bits exactly, a wildcard mask uses a binary zero. This means that the first 16-bits of the wildcard mask must be zero. The low order 16-bits can all be set to 1."
    },
    {
      "n": 15,
      "q": "Refer to the exhibit. If the switch reboots and all routers have to re-establish OSPF adjacencies, which routers will become the new DR and BDR?",
      "img": "images/ensa-cp1-q15.gif",
      "alt": "Exhibit for question 15",
      "o": [
        "Router R4 will become the DR and router R1 will become the BDR.",
        "Router R2 will become the DR and router R3 will become the BDR.",
        "Router R1 will become the DR and router R2 will become the BDR.",
        "Router R4 will become the DR and router R3 will become the BDR."
      ],
      "a": [
        0
      ],
      "why": "OSPF elections of a DR are based on the following in order of precedence:\n- highest pritority from 1 -255 (0 = never a DR)\n- highest router ID\n- highest IP address of a loopback or active interface in the absence of a manually configured router ID. Loopback IP addresses take higher precedence than other interfaces.In this case routers R4 and R1 have the highest router priority. Between the two, R3 has the higher router ID. Therefore, R4 will become the DR and R1 will become the BDR."
    },
    {
      "n": 16,
      "q": "Refer to the exhibit. What is the OSPF cost to reach the router A LAN 172.16.1.0/24 from B?",
      "img": "images/ensa-cp1-q16.png",
      "alt": "Exhibit for question 16",
      "o": [
        "782",
        "74",
        "128",
        "65"
      ],
      "a": [
        3
      ],
      "why": "The formula used to calculate the OSPF cost is as follows:\nCost = reference bandwidth / interface bandwidth\nThe default reference bandwidth is 10^8 (100,000,000); therefore, the formula is\nCost = 100,000,000 bps / interface bandwidth in bps\nThus the cost to reach the A LAN 172.16.1.0/24 from B is as follows:\nSerial link (1544 Kbps) from B to A cost => 100,000,000 / 1,544,000 = 64\nGigabit Ethernet link on A cost => 100,000,000 / 1,000,000,000 = 1\nTotal cost to reach 172.16.1.0/24 = 64 + 1 = 65"
    },
    {
      "n": 17,
      "q": "What command would be used to determine if a routing protocol-initiated relationship had been made with an adjacent router?",
      "o": [
        "ping",
        "show ip protocols",
        "show ip ospf neighbor",
        "show ip interface brief"
      ],
      "a": [
        2
      ],
      "why": "While the show ip interface brief and ping commands can be used to determine if Layer 1, 2, and 3 connectivity exists, neither command can be used to determine if a particular OSPF or EIGRP-initiated relationship has been made. The show ip protocols command is useful in determining the routing parameters such as timers, router ID, and metric information associated with a specific routing protocol. The show ip ospf neighbor command shows if two adjacent routers have exchanged OSPF messages in order to form a neighbor relationship."
    },
    {
      "n": 18,
      "q": "After modifying the router ID on an OSPF router, what is the preferred method to make the new router ID effective?",
      "o": [
        "HQ# copy running-config startup-config",
        "HQ# clear ip ospf process",
        "HQ# clear ip route *",
        "HQ# resume"
      ],
      "a": [
        1
      ],
      "why": "To modify a router-id on an OSPF-enabled router, it is necessary to reset the OSPF routing process by entering either the clear ip ospf process command or the reload command."
    },
    {
      "n": 19,
      "q": "A network technician issues the following commands when configuring a router:\nR1(config)# router ospf 11\nR1(config-router)# network 10.10.10.0 0.0.0.255 area 0\nWhat does the number 11 represent?",
      "o": [
        "the autonomous system number to which R1 belongs",
        "the area number where R1 is located",
        "the cost of the link to R1",
        "the OSPF process ID on R1",
        "the administrative distance that is manually assigned to R1"
      ],
      "a": [
        3
      ],
      "why": "There is no autonomous system number to configure on OSPF. The area number is located at the end of the network statement. The cost of a link can be modified in the interface configuration mode. The process ID is local to the router."
    },
    {
      "n": 20,
      "q": "Refer to the exhibit. On which router or routers would a default route be statically configured in a corporate environment that uses single area OSPF as the routing protocol?",
      "img": "images/ensa-cp1-q20.png",
      "alt": "Exhibit for question 20",
      "o": [
        "ISP",
        "R0-A",
        "ISP and R0-A",
        "R0-A, R0-B, and R0-C",
        "R0-B and R0-C",
        "ISP, R0-A, R0-B, and R0-C"
      ],
      "a": [
        1
      ],
      "why": "The default route is applied to the router that connects to the Internet, or R0-A. R0-A then distributes that default route using the OSPF routing protocol."
    },
    {
      "n": 21,
      "q": "Refer to the exhibit. Which command did an administrator issue to produce this output?",
      "img": "images/ensa-cp1-q21.jpg",
      "alt": "Exhibit for question 21",
      "o": [
        "R1# show ip ospf",
        "R1# show ip ospf neighbor",
        "R1# show ip ospf interface serial0/0/1",
        "R1# show ip route ospf"
      ],
      "a": [
        2
      ]
    },
    {
      "n": 22,
      "q": "Which command is used to verify that OSPF is enabled and also provides a list of the networks that are being advertised by the network?​",
      "o": [
        "show ip protocols",
        "show ip ospf interface",
        "show ip interface brief",
        "show ip route ospf"
      ],
      "a": [
        0
      ],
      "why": "The command show ip ospf interface verifies the active OSPF interfaces. The command show ip interface brief is used to check that the interfaces are operational. The command show ip route ospf displays the entries that are learned via OSPF in the routing table. The command show ip protocols checks that OSPF is enabled and lists the networks that are advertised."
    },
    {
      "n": 23,
      "q": "Which command will a network engineer issue to verify the configured hello and dead timer intervals on a point-to-point WAN link between two routers that are running OSPFv2?",
      "o": [
        "show ip ospf neighbor",
        "show ip ospf interface serial 0/0/0",
        "show ipv6 ospf interface serial 0/0/0",
        "show ip ospf interface fastethernet 0/1"
      ],
      "a": [
        1
      ],
      "why": "The show ip ospf interface serial 0/0/0 command will display the configured hello and dead timer intervals on a point-to-point serial WAN link between two OSPFv2 routers. The show ipv6 ospf interface serial 0/0/0 command will display the configured hello and dead timer intervals on a point-to-point serial link between two OSPFv3 routers. The show ip ospf interface fastethernet 0/1 command will display the configured hello and dead timer intervals on a multiaccess link between two (or more) OSPFv2 routers. The show ip ospf neighbor command will display the dead interval elapsed time since the last hello message was received, but does not show the configured value of the timer."
    },
    {
      "n": 24,
      "q": "What is a benefit of multiarea OSPF routing?",
      "o": [
        "Topology changes in one area do not cause SPF recalculations in other areas.",
        "Automatic route summarization occurs by default between areas.",
        "Routers in all areas share the same link-state database and have a complete picture of the entire network.",
        "A backbone area is not required."
      ],
      "a": [
        0
      ],
      "why": "With multiarea OSPF, only routers within an area share the same link-state database. Changes to the network topology in one area do not impact other areas, which reduces the number of SPF algorithm calculations and the of link-state databases."
    },
    {
      "n": 25,
      "q": "Refer to the exhibit. A network administrator has configured OSPFv2 on the two Cisco routers but PC1 is unable to connect to PC2. What is the most likely problem?",
      "img": "images/ensa-cp1-q25.png",
      "alt": "Exhibit for question 25",
      "o": [
        "Interface S0/0 is configured as a passive-interface on router R2.",
        "Interface s0/0 has not been activated for OSPFv2 on router R2.",
        "Interface Fa0/0 is configured as a passive-interface on router R2.",
        "Interface Fa0/0 has not been activated for OSPFv2 on router R2."
      ],
      "a": [
        3
      ],
      "why": "If a LAN network is not advertised using OSPFv2, a remote network will not be reachable. The output displays a successful neighbor adjacency between router R1 and R2 on the interface S0/0 of both routers."
    },
    {
      "n": 26,
      "q": "What indicates to a link-state router that a neighbor is unreachable?",
      "o": [
        "if the router no longer receives routing updates",
        "if the router no longer receives hello packets",
        "if the router receives an update with a hop count of 16",
        "if the router receives an LSP with previously learned information"
      ],
      "a": [
        1
      ],
      "why": "OSPF routers send hello packets to monitor the state of a neighbor. When a router stops receiving hello packets from a neighbor, that neighbor is considered unreachable and the adjacency is broken."
    },
    {
      "n": 27,
      "q": "Match each OSPF packet type to how it is used by a router.",
      "match": [
        [
          "establish and maintain adjacencies",
          "hello packet"
        ],
        [
          "advertise new information",
          "link-state update packet"
        ],
        [
          "compare local topology to that sent by another router",
          "database description packet"
        ],
        [
          "query another router for additional information",
          "link-state request packet"
        ]
      ]
    },
    {
      "n": 28,
      "q": "Which OSPF data structure is identical on all OSPF routers that share the same area?",
      "o": [
        "adjacency database",
        "link-state database",
        "routing table",
        "forwarding database"
      ],
      "a": [
        1
      ],
      "why": "Regardless of which OSPF area a router resides in, the adjacency database, routing table, and forwarding database are unique for each router. The link-state database lists information about all other routers within an area and is identical across all OSPF routers participating in that area."
    },
    {
      "n": 29,
      "q": "PT Activity\nOpen the PT Activity. Perform the tasks in the activity instructions and then answer the question.\nWhich task has to be performed on Router 1 for it to establish an OSPF adjacency with Router 2?",
      "file": "files/ensa-cp1-q29.pka",
      "o": [
        "Issue the clear ip ospf process command.",
        "Remove the passive interface command from interface FastEthernet 0/0.",
        "Add the network 10.0.1.0 0.0.0.255 area 0 command to the OSPF process.",
        "Change the subnet mask of interface FastEthernet 0/0 to 255.255.255.0."
      ],
      "a": [
        3
      ],
      "why": "Each interface on the link connecting the OSPF routers must be in the same subnet for an adjacency to be established. The IP address subnet mask on FastEthernet interface 0/0 must be changed to 255.255.255.0. The FastEthernet interface 0/0 is not passive. The 10.0.1.0/24 network is only connected to Router2 so should not be advertised by Router1. The clear ip ospf process command will start the OPSF process on Router1 but will not cause an adjacency to be established if the subnet mask mismatch on the connecting interfaces still exists."
    },
    {
      "n": 30,
      "q": "Which step does an OSPF-enabled router take immediately after establishing an adjacency with another router?",
      "o": [
        "chooses the best path",
        "builds the topology table",
        "executes the SPF algorithm",
        "exchanges link-state advertisements"
      ],
      "a": [
        3
      ],
      "why": "The OSPF operation steps are as follows:\n- Establish neighbor adjacencies\n- Exchange link-state advertisements\n- Build the topology table\n- Execute the SPF algorithm\n- Choose the best route"
    },
    {
      "n": 31,
      "q": "To establish a neighbor adjacency two OSPF routers will exchange hello packets. Which two values in the hello packets must match on both routers? (Choose two.)",
      "o": [
        "router ID",
        "hello interval",
        "dead interval",
        "router priority",
        "list of neighbors"
      ],
      "a": [
        1,
        2
      ],
      "why": "The hello and dead interval timers contained in a hello packet must be the same on neighboring routers in order to form an adjacency."
    },
    {
      "n": 32,
      "q": "Which three OSPF states are involved when two routers are forming an adjacency? (Choose three.)",
      "o": [
        "Init",
        "Down",
        "ExStart",
        "Loading",
        "Two-way",
        "Exchange"
      ],
      "a": [
        0,
        1,
        4
      ],
      "why": "OSPF operation progresses through 7 states for establishing neighboring router adjacency, exchanging routing information, calculating the best routes, and reaching convergence. The Down, Init, and Two-way states are involved in the phase of neighboring router adjacency establishment."
    },
    {
      "n": 33,
      "q": "What is the format of the router ID on an OSPF-enabled router?",
      "o": [
        "a character string with no space",
        "a 32-bit number formatted like an IPv4 address",
        "a unique phrase with no more than 16 characters",
        "a unique router host name that is configured on the router",
        "an 8-bit number with a decimal value between 0 and 255"
      ],
      "a": [
        1
      ],
      "why": "A router ID is a 32-bit number formatted like an IPv4 address and assigned in order to uniquely identify a router among OSPF peers."
    },
    {
      "n": 34,
      "q": "In an OSPF network when are DR and BDR elections required?",
      "o": [
        "when all the routers in an OSPF area cannot form adjacencies",
        "when the two adjacent neighbors are in two different networks",
        "when the routers are interconnected over a common Ethernet network",
        "when the two adjacent neighbors are interconnected over a point-to-point link"
      ],
      "a": [
        2
      ],
      "why": "When the routers are interconnected over a common Ethernet network, then a designated router (DR) and a backup DR (BDR) must be elected."
    },
    {
      "n": 35,
      "q": "What is the default router priority value for all Cisco OSPF routers?",
      "o": [
        "0",
        "1",
        "10",
        "255"
      ],
      "a": [
        1
      ],
      "why": "The router priority value is used in a DR/BDR election. The default priority for all OSPF routers is 1 but it can be manually altered to any value 0 to 255."
    },
    {
      "n": 36,
      "q": "Which type of OSPFv2 packet contains an abbreviated list of the LSDB of a sending router and is used by receiving routers to check against the local LSDB?",
      "o": [
        "link-state update",
        "link-state request",
        "database description",
        "link-state acknowledgment"
      ],
      "a": [
        2
      ],
      "why": "The database description (DBD) packet contains an abbreviated list of the LSDB sent by a neighboring router and is used by receiving routers to check against the local LSDB."
    },
    {
      "n": 37,
      "q": "When an OSPF network is converged and no network topology change has been detected by a router, how often will LSU packets be sent to neighboring routers?",
      "o": [
        "every 5 minutes",
        "every 10 minutes",
        "every 30 minutes",
        "every 60 minutes"
      ],
      "a": [
        2
      ],
      "why": "After all LSRs have been satisfied for a given router, the adjacent routers are considered synchronized and in a full state. Updates (LSUs) are sent to neighbors only under the following conditions:\n- when a network topology change is detected (incremental updates)\n- every 30 minutes"
    },
    {
      "n": 38,
      "q": "What is the recommended Cisco best practice for configuring an OSPF-enabled router so that each router can be easily identified when troubleshooting routing issues?",
      "o": [
        "Use the highest IP address assigned to an active interface participating in the routing process.",
        "Configure a value using the router-id command.",
        "Use the highest active interface IP address that is configured on the router.",
        "Use a loopback interface configured with the highest IP address on the router."
      ],
      "a": [
        1
      ],
      "why": "A Cisco router is assigned a router ID to uniquely identify it. It can be automatically assigned and take the value of the highest configured IP address on any interface, the value of a specifically-configured loopback address, or the value assigned (which is in the exact form of an IP address) using the router-id command. Cisco recommends using the router-id command."
    },
    {
      "n": 39,
      "q": "Which step in the link-state routing process is described by a router running an algorithm to determine the best path to each destination?",
      "o": [
        "executing the SPF algorithm",
        "choosing the best route",
        "load balancing equal-cost paths",
        "declaring a neighbor to be inaccessible"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 40,
      "q": "Which step in the link-state routing process is described by a router inserting best paths into the routing table?",
      "o": [
        "choosing the best route",
        "executing the SPF algorithm",
        "load balancing equal-cost paths",
        "declaring a neighbor to be inaccessible"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 41,
      "q": "Which step in the link-state routing process is described by a router sending Hello packets out all of the OSPF-enabled interfaces?",
      "o": [
        "establishing neighbor adjacencies",
        "exchanging link-state advertisements",
        "electing the designated router",
        "injecting the default route"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 42,
      "q": "Which step in the link-state routing process is described by a router flooding link-state and cost information about each directly connected link?",
      "o": [
        "exchanging link-state advertisements",
        "building the topology table",
        "injecting the default route",
        "selecting the router ID"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 43,
      "q": "Which step in the link-state routing process is described by a router flooding link-state and cost information about each directly connected link?",
      "o": [
        "exchanging link-state advertisements",
        "establishing neighbor adjacencies",
        "electing the designated router",
        "injecting the default route"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 44,
      "q": "Which step in the link-state routing process is described by a router building a link-state database based on received LSAs?",
      "o": [
        "building the topology table",
        "executing the SPF algorithm",
        "selecting the router ID",
        "declaring a neighbor to be inaccessible"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 45,
      "q": "Which step in the link-state routing process is described by a router building a link-state database based on received LSAs?",
      "o": [
        "building the topology table",
        "executing the SPF algorithm",
        "load balancing equal-cost paths",
        "declaring a neighbor to be inaccessible"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 46,
      "q": "Which step in the link-state routing process is described by a router running an algorithm to determine the best path to each destination?",
      "o": [
        "executing the SPF algorithm",
        "choosing the best route",
        "declaring a neighbor to be inaccessible",
        "electing the designated router"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 47,
      "q": "Which step in the link-state routing process is described by a router building a link-state database based on received LSAs?",
      "o": [
        "building the topology table",
        "exchanging link-state advertisements",
        "selecting the router ID",
        "injecting the default route"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 48,
      "q": "Which step in the link-state routing process is described by a router running an algorithm to determine the best path to each destination?",
      "o": [
        "executing the SPF algorithm",
        "building the topology table",
        "declaring a neighbor to be inaccessible",
        "selecting the router ID"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 49,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 64.102.0.0 255.255.255.128. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.0.127",
        "0.0.0.63",
        "0.0.0.31",
        "0.0.0.15"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 50,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 64.102.0.0 255.255.255.128. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.0.127",
        "0.0.0.63",
        "0.0.63.255",
        "0.0.31.255"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 51,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 128.107.0.0 255.255.252.0. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.3.255",
        "0.0.0.3",
        "0.0.0.7",
        "0.0.63.255"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 52,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 192.168.223.0 255.255.254.0. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.1.255",
        "0.0.7.255",
        "0.0.15.255",
        "0.0.31.255"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 53,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 192.168.181.0 255.255.254.0. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.1.255",
        "0.0.31.255",
        "0.0.63.255",
        "0.0.15.255"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 54,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 198.19.0.0 255.255.252.0. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.3.255",
        "0.0.31.255",
        "0.0.63.255",
        "0.0.15.255"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 55,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 198.19.0.0 255.255.252.0. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.3.255",
        "0.0.31.255",
        "0.0.63.255",
        "0.0.0.255"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 56,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 64.100.0.0 255.255.255.0. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.0.255",
        "0.0.0.127",
        "0.0.0.63",
        "0.0.0.31"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 57,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 128.107.0.0 255.255.255.192. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.0.63",
        "0.0.0.3",
        "0.0.0.7",
        "0.0.63.255"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 58,
      "q": "An administrator is configuring single-area OSPF on a router. One of the networks that must be advertised is 128.107.0.0 255.255.255.192. What wildcard mask would the administrator use in the OSPF network statement?",
      "o": [
        "0.0.0.63",
        "0.0.0.15",
        "0.0.0.31",
        "0.0.0.7"
      ],
      "a": [
        0
      ]
    }
  ]
});

addEnsaExam(5, {
  "module": "Network Security Exam",
  "title": "Network Security Exam",
  "questions": [
    {
      "n": 1,
      "q": "What effect would the Router1(config-ext-nacl)# permit tcp 172.16.4.0 0.0.0.255 any eq www command have when implemented inbound on the f0/0 interface?",
      "o": [
        "All TCP traffic is permitted, and all other traffic is denied.",
        "The command is rejected by the router because it is incomplete.",
        "All traffic from 172.16.4.0/24 is permitted anywhere on any port.",
        "Traffic originating from 172.16.4.0/24 is permitted to all TCP port 80 destinations."
      ],
      "a": [
        3
      ]
    },
    {
      "n": 2,
      "q": "Refer to the exhibit. The named ACL \"Managers\" already exists on the router. What will happen when the network administrator issues the commands that are shown in the exhibit?",
      "img": "images/ensa-cp2-q2.jpg",
      "alt": "Exhibit for question 2",
      "o": [
        "The commands overwrite the existing Managers ACL.",
        "The commands are added at the end of the existing Managers ACL.",
        "The commands are added at the beginning of the existing Managers ACL.",
        "The network administrator receives an error that states that the ACL already exists."
      ],
      "a": [
        1
      ]
    },
    {
      "n": 3,
      "q": "What is considered a best practice when configuring ACLs on vty lines?",
      "o": [
        "Use only extended access lists.",
        "Place identical restrictions on all vty lines.",
        "Apply the ip access-group command inbound.",
        "Remove the vty password since the ACL restricts access to trusted users."
      ],
      "a": [
        1
      ]
    },
    {
      "n": 4,
      "q": "A user receives a phone call from a person who claims to represent IT services and then asks that user for confirmation of username and password for auditing purposes. Which security threat does this phone call represent?",
      "o": [
        "DDoS",
        "Spam",
        "Social engineering",
        "Anonymous keylogging"
      ],
      "a": [
        2
      ],
      "why": "Social engineering attempts to gain the confidence of an employee and convince that person to divulge confidential and sensitive information, such as usernames and passwords. DDoS attacks, spam, and keylogging are all examples of software based security threats, not social engineering."
    },
    {
      "n": 5,
      "q": "Which set of access control entries would allow all users on the 192.168.10.0/24 network to access a web server that is located at 172.17.80.1, but would not allow them to use Telnet?",
      "o": [
        "access-list 103 deny tcp host 192.168.10.0 any eq 23\naccess-list 103 permit tcp host 192.168.10.1 eq 80",
        "access-list 103 permit 192.168.10.0 0.0.0.255 host 172.17.80.1\naccess-list 103 deny tcp 192.168.10.0 0.0.0.255 any eq telnet​​",
        "access-list 103 permit tcp 192.168.10.0 0.0.0.255 host 172.17.80.1 eq 80\naccess-list 103 deny tcp ​192.168.10.0 0.0.0.255 any eq 23",
        "access-list 103 permit tcp 192.168.10.0 0.0.0.255 any eq 80\naccess-list 103 deny tcp 192.168.10.0 0.0.0.255 any eq 23"
      ],
      "a": [
        2
      ],
      "why": "For an extended ACL to meet these requirements the following need to be included in the access control entries:\n- identification number in the range 100-199 or 2000-2699\n- permit or deny parameter\n- protocol\n- source address and wildcard\n- destination address and wildcard\n- port number or name"
    },
    {
      "n": 6,
      "q": "Refer to the exhibit. A network administrator is configuring a standard IPv4 ACL. What is the effect after the command no access-list 10 is entered?",
      "img": "images/ensa-cp2-q6.png",
      "alt": "Exhibit for question 6",
      "o": [
        "ACL 10 is disabled on Fa0/1.",
        "ACL 10 is removed from the running configuration.",
        "ACL 10 will be disabled and removed after R1 restarts.",
        "ACL 10 is removed from both the running configuration and the interface Fa0/1."
      ],
      "a": [
        1
      ],
      "why": "The R1(config)# no access-list <access-list number> command removes the ACL from the running-config immediately. However, to disable an ACL on an interface, the command R1(config-if)# no ip access-group should be entered."
    },
    {
      "n": 7,
      "q": "Refer to the exhibit. What can be determined from this output?",
      "img": "images/ensa-cp2-q7.png",
      "alt": "Exhibit for question 7",
      "o": [
        "The ACL is missing the deny ip any any ACE.",
        "Because there are no matches for line 10, the ACL is not working.",
        "The ACL is only monitoring traffic destined for 10.23.77.101 from three specific hosts.",
        "The router has not had any Telnet packets from 10.35.80.22 that are destined for 10.23.77.101."
      ],
      "a": [
        3
      ],
      "why": "ACL entry 10 in MyACL matches any Telnet packets between host 10.35.80.22 and 10.23.77.101. No matches have occurred on this ACE as evidenced by the lack of a \"(xxx matches)\" ACE. The deny ip any any ACE is not required because there is an implicit deny ACE added to every access control list. When no matches exist for an ACL, it only means that no traffic has matched the conditions that exist for that particular line. The ACL is monitoring traffic that matches three specific hosts going to very specific destination devices. All other traffic is not permitted by the implicit deny ip any any ACE."
    },
    {
      "n": 8,
      "q": "Refer to the exhibit. A network administrator configures an ACL on the router. Which statement describes the result of the configuration?",
      "img": "images/ensa-cp2-q8.png",
      "alt": "Exhibit for question 8",
      "o": [
        "An SSH connection is allowed from a workstation with IP 172.16.45.16 to a device with IP 192.168.25.18.",
        "An SSH connection is allowed from a workstation with IP 192.168.25.18 to a device with IP 172.16.45.16.",
        "A Telnet connection is allowed from a workstation with IP 172.16.45.16 to a device with IP 192.168.25.18.",
        "A Telnet connection is allowed from a workstation with IP 192.168.25.18 to a device with IP 172.16.45.16."
      ],
      "a": [
        1
      ],
      "why": "In an extended ACL, the first address is the source IP address and the second one is the destination IP address. TCP port number 22 is a well-known port number reserved for SSH connections. Telnet connections use TCP port number 23."
    },
    {
      "n": 9,
      "q": "What does the CLI prompt change to after entering the command ip access-list standard aaa from global configuration mode?",
      "o": [
        "Router(config)#",
        "Router(config-if)#",
        "Router(config-router)#",
        "Router(config-std-nacl)#",
        "Router(config-line)#"
      ],
      "a": [
        3
      ]
    },
    {
      "n": 10,
      "q": "Refer to the exhibit. A network administrator has configured ACL 9 as shown. Users on the 172.31.1.0 /24 network cannot forward traffic through router CiscoVille. What is the most likely cause of the traffic failure?",
      "img": "images/ensa-cp2-q10.png",
      "alt": "Exhibit for question 10",
      "o": [
        "The permit statement specifies an incorrect wildcard mask.",
        "The sequence of the ACEs is incorrect.",
        "The established keyword is not specified.",
        "The port number for the traffic has not been identified with the eq keyword."
      ],
      "a": [
        1
      ],
      "why": "When verifying an ACL, the statements are always listed in a sequential order. Even though there is an explicit permit for the traffic that is sourced from network 172.31.1.0 /24, it is being denied due to the previously implemented ACE of CiscoVille(config)# access-list 9 deny 172.31.0.0 0.0.255.255. The sequence of the ACEs must be modified to permit the specific traffic that is sourced from network 172.31.1.0 /24 and then to deny 172.31.0.0 /16."
    },
    {
      "n": 11,
      "q": "Refer to the exhibit. The Gigabit interfaces on both routers have been configured with subinterface numbers that match the VLAN numbers connected to them. PCs on VLAN 10 should be able to print to the P1 printer on VLAN 12. PCs on VLAN 20 should print to the printers on VLAN 22. What interface and in what direction should you place a standard ACL that allows printing to P1 from data VLAN 10, but stops the PCs on VLAN 20 from using the P1 printer? (Choose two.)",
      "img": "images/ensa-cp2-q11.png",
      "alt": "Exhibit for question 11",
      "o": [
        "R1 Gi0/1.12",
        "R1 S0/0/0",
        "R2 S0/0/1",
        "R2 Gi0/1.20",
        "inbound",
        "outbound"
      ],
      "a": [
        0,
        5
      ],
      "why": "A standard access list is commonly placed as close to the destination network as possible because access control expressions in a standard ACL do not include information about the destination network.\nThe destination in this example is printer VLAN 12 which has router R1 Gigabit subinterface 0/1/.12 as its gateway. A sample standard ACL that only allows printing from data VLAN 10 (192.168.10.0/24), for example, and no other VLAN would be as follows:\nR1(config)# access-list 1 permit 192.168.10.0 0.0.0.255\nR1(config)# access-list 1 deny any\nR1(config)# interface gigabitethernet 0/1.12\nR1(config-if)# ip access-group 1 out"
    },
    {
      "n": 12,
      "q": "Which two packet filters could a network administrator use on an IPv4 extended ACL? (Choose two.)",
      "o": [
        "destination MAC address",
        "ICMP message type",
        "computer type",
        "source TCP hello address",
        "destination UDP port number"
      ],
      "a": [
        1,
        4
      ],
      "why": "Extended access lists commonly filter on source and destination IPv4 addresses and TCP or UDP port numbers. Additional filtering can be provided for protocol types."
    },
    {
      "n": 13,
      "q": "Refer to the exhibit. The student on the H1 computer continues to launch an extended ping with expanded packets at the student on the H2 computer. The school network administrator wants to stop this behavior, but still allow both students access to web-based computer assignments. What would be the best plan for the network administrator?",
      "img": "images/ensa-cp2-q13.png",
      "alt": "Exhibit for question 13",
      "o": [
        "Apply an outbound extended ACL on R1 S0/0/1.",
        "Apply an outbound standard ACL on R2 S0/0/1.",
        "Apply an inbound standard ACL on R1 Gi0/0.",
        "Apply an inbound extended ACL on R2 Gi0/1.",
        "Apply an inbound extended ACL on R1 Gi0/0."
      ],
      "a": [
        4
      ],
      "why": "This access list must be an extended ACL in order to filter on specific source and destination host addresses. Commonly, the best place for an extended ACL is closest to the source, which is H1. Traffic from H1 travels into the switch, then out of the switch into the R1 Gi0/0 interface. This Gi0/0 interface would be the best location for this type of extended ACL. The ACL would be applied on the inbound interface since the packets from H1 would be coming into the R1 router."
    },
    {
      "n": 14,
      "q": "Which statement describes a characteristic of standard IPv4 ACLs?",
      "o": [
        "They are configured in the interface configuration mode.",
        "They filter traffic based on source IP addresses only.",
        "They can be created with a number but not with a name.",
        "They can be configured to filter traffic based on both source IP addresses and source ports."
      ],
      "a": [
        1
      ],
      "why": "A standard IPv4 ACL can filter traffic based on source IP addresses only. Unlike an extended ACL, it cannot filter traffic based on Layer 4 ports. However, both standard and extended ACLs can be identified with either a number or a name, and both are configured in global configuration mode."
    },
    {
      "n": 15,
      "q": "A network administrator needs to configure a standard ACL so that only the workstation of the administrator with the IP address 192.168.15.23 can access the virtual terminal of the main router. Which two configuration commands can achieve the task? (Choose two.)",
      "o": [
        "Router1(config)# access-list 10 permit host 192.168.15.23",
        "Router1(config)# access-list 10 permit 192.168.15.23 0.0.0.0",
        "Router1(config)# access-list 10 permit 192.168.15.23 0.0.0.255",
        "Router1(config)# access-list 10 permit 192.168.15.23 255.255.255.0",
        "Router1(config)# access-list 10 permit 192.168.15.23 255.255.255.255"
      ],
      "a": [
        0,
        1
      ],
      "why": "To permit or deny one specific IP address, either the wildcard mask 0.0.0.0 (used after the IP address) or the wildcard mask keyword host (used before the IP address) can be used."
    },
    {
      "n": 16,
      "q": "Which statement describes a difference between the operation of inbound and outbound ACLs?",
      "o": [
        "In contrast to outbound ALCs, inbound ACLs can be used to filter packets with multiple criteria.",
        "Inbound ACLs can be used in both routers and switches but outbound ACLs can be used only on routers.",
        "Inbound ACLs are processed before the packets are routed while outbound ACLs are processed after the routing is completed.",
        "On a network interface, more than one inbound ACL can be configured but only one outbound ACL can be configured."
      ],
      "a": [
        2
      ],
      "why": "With an inbound ACL, incoming packets are processed before they are routed. With an outbound ACL, packets are first routed to the outbound interface, then they are processed. Thus processing inbound is more efficient from the router perspective. The structure, filtering methods, and limitations (on an interface, only one inbound and one outbound ACL can be configured) are the same for both types of ACLs."
    },
    {
      "n": 17,
      "q": "Refer to the exhibit. A network administrator wants to permit only host 192.168.1.1 /24 to be able to access the server 192.168.2.1 /24. Which three commands will achieve this using best ACL placement practices? (Choose three.)",
      "img": "images/ensa-cp2-q17.png",
      "alt": "Exhibit for question 17",
      "o": [
        "R2(config)# access-list 101 permit ip host 192.168.1.1 host 192.168.2.1",
        "R2(config)# access-list 101 permit ip 192.168.1.0 255.255.255.0 192.168.2.0 255.255.255.0",
        "R2(config)# interface fastethernet 0/0",
        "R2(config-if)# ip access-group 101 out",
        "R2(config)# access-list 101 permit ip any any",
        "R2(config)# interface fastethernet 0/1",
        "R2(config-if)# ip access-group 101 in"
      ],
      "a": [
        0,
        2,
        6
      ],
      "why": "An extended ACL is placed as close to the source of the traffic as possible. In this case.it is placed in an inbound direction on interface fa0/0 on R2 for traffic entering the router from host with the IP address192.168.1.1 bound for the server with the IP address192.168.2.1."
    },
    {
      "n": 18,
      "q": "Which ACE will permit a packet that originates from any network and is destined for a web server at 192.168.1.1?",
      "o": [
        "access-list 101 permit tcp host 192.168.1.1 any eq 80",
        "access-list 101 permit tcp host 192.168.1.1 eq 80 any",
        "access-list 101 permit tcp any eq 80 host 192.168.1.1",
        "access-list 101 permit tcp any host 192.168.1.1 eq 80"
      ],
      "a": [
        3
      ]
    },
    {
      "n": 19,
      "q": "What is the best description of Trojan horse malware?",
      "o": [
        "It is the most easily detected form of malware.",
        "It is malware that can only be distributed over the Internet.",
        "It is software that causes annoying but not fatal computer problems.",
        "It appears as useful software but hides malicious code."
      ],
      "a": [
        3
      ],
      "why": "The best description of Trojan horse malware, and what distinguishes it from viruses and worms, is that it appears as useful software but hides malicious code. Trojan horse malware may cause annoying computer problems, but can also cause fatal problems. Some Trojan horses may be distributed over the Internet, but they can also be distributed by USB memory sticks and other means. Specifically targeted Trojan horse malware can be some of the most difficult malware to detect."
    },
    {
      "n": 20,
      "q": "Refer to the exhibit. An administrator has configured a standard ACL on R1 and applied it to interface serial 0/0/0 in the outbound direction. What happens to traffic leaving interface serial 0/0/0 that does not match the configured ACL statements?",
      "img": "images/ensa-cp2-q20.png",
      "alt": "Exhibit for question 20",
      "o": [
        "The resulting action is determined by the destination IP address.",
        "The resulting action is determined by the destination IP address and port number.",
        "The source IP address is checked and, if a match is not found, traffic is routed out interface serial 0/0/1.",
        "The traffic is dropped."
      ],
      "a": [
        3
      ],
      "why": "Any traffic that does not match one of the statements in an ACL has the implicit deny applied to it, which means the traffic is dropped."
    },
    {
      "n": 21,
      "q": "Refer to the exhibit. An administrator first configured an extended ACL as shown by the output of the show access-lists command. The administrator then edited this access-list by issuing the commands below.\nRouter(config)# ip access-list extended 101;\nRouter(config-ext-nacl)# no 20\nRouter(config-ext-nacl)# 5 permit tcp any any eq 22\nRouter(config-ext-nacl)# 20 deny udp any any\nWhich two conclusions can be drawn from this new configuration?​ (Choose two.)",
      "img": "images/ensa-cp2-q21.png",
      "alt": "Exhibit for question 21",
      "o": [
        "Ping packets will be permitted.",
        "Telnet packets will be permitted.",
        "All TCP and UDP packets will be denied.​",
        "SSH packets will be permitted.",
        "TFTP packets will be permitted.​"
      ],
      "a": [
        0,
        3
      ],
      "why": "After the editing, the final configuration is as follows:\nRouter# show access-lists\nExtended IP access list 101\n5 permit tcp any any eq ssh\n10 deny tcp any any\n20 deny udp any any\n30 permit icmp any any\nSo, only SSH packets and ICMP packets will be permitted."
    },
    {
      "n": 22,
      "q": "What wild card mask will match networks 172.16.0.0 through 172.19.0.0?",
      "o": [
        "0.0.3.255",
        "0.0.255.255",
        "0.252.255.255",
        "0.3.255.255"
      ],
      "a": [
        3
      ],
      "why": "The subnets 172.16.0.0 through 172.19.0.0 all share the same 14 high level bits. A wildcard mask in binary that matches 14 high order bits is 00000000.00000011.11111111.11111111. In dotted decimal this wild card mask is 0.3.255.255."
    },
    {
      "n": 23,
      "q": "Refer to the exhibit. A new network policy requires an ACL denying FTP and Telnet access to a Corp file server from all interns. The address of the file server is 172.16.1.15 and all interns are assigned addresses in the 172.18.200.0/24 network. After implementing the ACL, no one in the Corp network can access any of the servers. What is the problem?",
      "img": "images/ensa-cp2-q23.jpg",
      "alt": "Exhibit for question 23",
      "o": [
        "Inbound ACLs must be routed before they are processed.",
        "The ACL is implicitly denying access to all the servers.",
        "Named ACLs require the use of port numbers.",
        "The ACL is applied to the interface using the wrong direction."
      ],
      "a": [
        1
      ],
      "why": "Both named and numbered ACLs have an implicit deny ACE at the end of the list. This implicit deny blocks all traffic."
    },
    {
      "n": 24,
      "q": "Which statement accurately characterizes the evolution of threats to network security?",
      "o": [
        "Internal threats can cause even greater damage than external threats.",
        "Internet architects planned for network security from the beginning.",
        "Early Internet users often engaged in activities that would harm other users.",
        "Threats have become less sophisticated while the technical knowledge needed by an attacker has grown."
      ],
      "a": [
        0
      ],
      "why": "Internal threats can be intentional or accidental and cause greater damage than external threats because the internal user has direct access to the internal corporate network and corporate data."
    },
    {
      "n": 25,
      "q": "What commonly motivates cybercriminals to attack networks as compared to hactivists or state-sponsored hackers?",
      "o": [
        "fame seeking",
        "financial gain",
        "political reasons",
        "status among peers"
      ],
      "a": [
        1
      ],
      "why": "Cybercriminals are commonly motivated by money. Hackers are known to hack for status. Cyberterrorists are motivated to commit cybercrimes for religious or political reasons."
    },
    {
      "n": 26,
      "q": "Which requirement of secure communications is ensured by the implementation of MD5 or SHA hash generating algorithms?​",
      "o": [
        "confidentiality",
        "authentication",
        "integrity",
        "nonrepudiation"
      ],
      "a": [
        2
      ],
      "why": "Integrity is ensured by implementing either MD5 or SHA hash generating algorithms. Many modern networks ensure authentication with protocols, such as HMAC. Data confidentiality is ensured through symmetric encryption algorithms, including DES, 3DES, and AES. Data confidentiality can also be ensured using asymmetric algorithms, including RSA and PKI.​"
    },
    {
      "n": 27,
      "q": "If an asymmetric algorithm uses a public key to encrypt data, what is used to decrypt it?",
      "o": [
        "DH",
        "a private key",
        "a digital certificate",
        "a different public key"
      ],
      "a": [
        1
      ],
      "why": "When an asymmetric algorithm is used, public and private keys are used for the encryption. Either key can be used for encryption, but the complementary matched key must be used for the decryption. For example if the public key is used for encryption, then the private key must be used for the decryption."
    },
    {
      "n": 28,
      "q": "What type of ACL offers greater flexibility and control over network access?",
      "o": [
        "flexible",
        "named standard",
        "extended",
        "numbered standard"
      ],
      "a": [
        2
      ],
      "why": "The two types of ACLs are standard and extended. Both types can be named or numbered, but extended ACLs offer greater flexibility."
    },
    {
      "n": 29,
      "q": "What is a ping sweep?",
      "o": [
        "a network scanning technique that indicates the live hosts in a range of IP addresses.",
        "a software application that enables the capture of all network packets that are sent across a LAN.",
        "a scanning technique that examines a range of TCP or UDP port numbers on a host to detect listening services.",
        "a query and response protocol that identifies information about a domain, including the addresses that are assigned to that domain."
      ],
      "a": [
        0
      ],
      "why": "A ping sweep is a tool that is used during a reconnaissance attack. Other tools that might be used during this type of attack include a ping sweep, port scan, or Internet information query. A reconnaissance attack is used to gather information about a particular network, usually in preparation for another type of network attack."
    },
    {
      "n": 30,
      "q": "In what way are zombies used in security attacks?",
      "o": [
        "They are maliciously formed code segments used to replace legitimate applications.",
        "They target specific individuals to gain corporate or personal information.",
        "They are infected machines that carry out a DDoS attack.",
        "They probe a group of machines for open ports to learn which services are running."
      ],
      "a": [
        2
      ],
      "why": "Zombies are infected computers that make up a botnet. The zombies are used to deploy a distributed denial of service (DDoS) attack."
    },
    {
      "n": 31,
      "q": "Which two keywords can be used in an access control list to replace a wildcard mask or address and wildcard mask pair? (Choose two.)",
      "o": [
        "most",
        "host",
        "all",
        "any",
        "some",
        "gt"
      ],
      "a": [
        1,
        3
      ],
      "why": "The host keyword is used when using a specific device IP address in an ACL. For example, the deny host 192.168.5.5 command is the same is the deny 192.168.5.5 0.0.0.0 command. The any keyword is used to allow any mask through that meets the criteria. For example, the permit any command is the same as permit 0.0.0.0 255.255.255.255 command."
    },
    {
      "n": 32,
      "q": "Refer to the exhibit. Which two ACLs would permit only the two LAN networks attached to R1 to access the network that connects to R2 G0/1 interface? (Choose two.)",
      "img": "images/ensa-cp2-q32.png",
      "alt": "Exhibit for question 32",
      "o": [
        "access-list 1 permit 192.168.10.0 0.0.0.127",
        "access-list 2 permit host 192.168.10.9\naccess-list 2 permit host 192.168.10.69",
        "access-list 3 permit 192.168.10.128 0.0.0.63",
        "access-list 4 permit 192.168.10.0 0.0.0.255",
        "access-list 5 permit 192.168.10.0 0.0.0.63\naccess-list 5 permit 192.168.10.64 0.0.0.63"
      ],
      "a": [
        0,
        4
      ],
      "why": "The permit 192.168.10.0 0.0.0.127 command ignores bit positions 1 through 7, which means that addresses 192.168.10.0 through 192.168.10.127 are allowed through. The two ACEs of permit 192.168.10.0 0.0.0.63 and permit 192.168.10.64 0.0.0.63 allow the same address range through the router."
    },
    {
      "n": 33,
      "q": "Refer to the exhibit. Which command would be used in a standard ACL to allow only devices on the network attached to R2 G0/0 interface to access the networks attached to R1?",
      "img": "images/ensa-cp2-q33.png",
      "alt": "Exhibit for question 33",
      "o": [
        "access-list 1 permit 192.168.10.0 0.0.0.63",
        "access-list 1 permit 192.168.10.96 0.0.0.31",
        "access-list 1 permit 192.168.10.0 0.0.0.255",
        "access-list 1 permit 192.168.10.128 0.0.0.63"
      ],
      "a": [
        1
      ],
      "why": "Standard access lists only filter on the source IP address. In the design, the packets would be coming from the 192.168.10.96/27 network (the R2 G0/0 network). The correct ACL is access-list 1 permit 192.168.10.96 0.0.0.31."
    },
    {
      "n": 34,
      "q": "What is the quickest way to remove a single ACE from a named ACL?",
      "o": [
        "Use the no keyword and the sequence number of the ACE to be removed.",
        "Use the no access-list command to remove the entire ACL, then recreate it without the ACE.",
        "Copy the ACL into a text editor, remove the ACE, then copy the ACL back into the router.",
        "Create a new ACL with a different number and apply the new ACL to the router interface."
      ],
      "a": [
        0
      ],
      "why": "Named ACL ACEs can be removed using the no command followed by the sequence number."
    },
    {
      "n": 35,
      "q": "A network administrator is writing a standard ACL that will deny any traffic from the 172.16.0.0/16 network, but permit all other traffic. Which two commands should be used? (Choose two.)",
      "o": [
        "Router(config)# access-list 95 deny any",
        "Router(config)# access-list 95 deny 172.16.0.0 0.0.255.255",
        "Router(config)# access-list 95 deny 172.16.0.0 255.255.0.0",
        "Router(config)# access-list 95 permit any",
        "Router(config)# access-list 95 host 172.16.0.0",
        "Router(config)# access-list 95 172.16.0.0 255.255.255.255"
      ],
      "a": [
        1,
        3
      ],
      "why": "To deny traffic from the 172.16.0.0/16 network, the access-list 95 deny 172.16.0.0 0.0.255.255 command is used. To permit all other traffic, the access-list 95 permit any statement is added."
    },
    {
      "n": 36,
      "q": "Refer to the exhibit. A network administrator needs to add an ACE to the TRAFFIC-CONTROL ACL that will deny IP traffic from the subnet 172.23.16.0/20. Which ACE will meet this requirement?",
      "img": "images/ensa-cp2-q36.gif",
      "alt": "Exhibit for question 36",
      "o": [
        "15 deny 172.23.16.0 0.0.15.255",
        "5 deny 172.23.16.0 0.0.15.255",
        "30 deny 172.23.16.0 0.0.15.255",
        "5 deny 172.23.16.0 0.0.255.255"
      ],
      "a": [
        1
      ],
      "why": "The only filtering criteria specified for a standard access list is the source IPv4 address. The wild card mask is written to identify what parts of the address to match, with a 0 bit, and what parts of the address should be ignored, which a 1 bit. The router will parse the ACE entries from lowest sequence number to highest. If an ACE must be added to an existing access list, the sequence number should be specified so that the ACE is in the correct place during the ACL evaluation process."
    },
    {
      "n": 37,
      "q": "In what type of attack is a cybercriminal attempting to prevent legitimate users from accessing network services?",
      "o": [
        "DoS",
        "MITM",
        "Session hijacking",
        "Address spoofing"
      ],
      "a": [
        0
      ],
      "why": "In a DoS or denial-of-service attack, the goal of the attacker is to prevent legitimate users from accessing network services."
    },
    {
      "n": 38,
      "q": "Which protocol is attacked when a cybercriminal provides an invalid gateway in order to create a man-in-the-middle attack?",
      "o": [
        "DNS",
        "ICMP",
        "HTTP or HTTPS",
        "DHCP"
      ],
      "a": [
        3
      ],
      "why": "A cybercriminal could set up a rogue DHCP server that provides one or more of the following:\n- Wrong default gateway that is used to create a man-in-the-middle attack and allow the attacker to intercept data\n- Wrong DNS server that results in the user being sent to a malicious website\n- Invalid default gateway IP address that results in a denial of service attack on the DHCP client"
    },
    {
      "n": 39,
      "q": "In which TCP attack is the cybercriminal attempting to overwhelm a target host with half-open TCP connections?",
      "o": [
        "Reset attack",
        "Port scan attack",
        "SYN flood attack",
        "Session hijacking attack"
      ],
      "a": [
        2
      ],
      "why": "In a TCP SYN flood attack, the attacker sends to the target host a continuous flood of TCP SYN session requests with a spoofed source IP address. The target host responds with a TCP-SYN-ACK to each of the SYN session requests and waits for a TCP ACK that will never arrive. Eventually the target is overwhelmed with half-open TCP connections."
    },
    {
      "n": 40,
      "q": "Consider the following access list.\naccess-list 100 permit ip host 192.168.10.1 any\naccess-list 100 deny icmp 192.168.10.0 0.0.0.255 any echo\naccess-list 100 permit ip any any\nWhich two actions are taken if the access list is placed inbound on a router Gigabit Ethernet port that has the IP address 192.168.10.254 assigned? (Choose two.)",
      "o": [
        "A Telnet or SSH session is allowed from any device on the 192.168.10.0 into the router with this access list assigned.",
        "Devices on the 192.168.10.0/24 network are not allowed to reply to any ping requests.",
        "Only Layer 3 connections are allowed to be made from the router to any other network device.",
        "Only the network device assigned the IP address 192.168.10.1 is allowed to access the router.",
        "Devices on the 192.168.10.0/24 network can sucessfully ping devices on the 192.168.11.0 network."
      ],
      "a": [
        0,
        4
      ],
      "why": "The first ACE allows the 192.168.10.1 device to do any TCP/IP-based transactions with any other destination. The second ACE stops devices on the 192.168.10.0/24 network from issuing any pings to any other location. Everything else is permitted by the third ACE. Therefore, a Telnet/SSH session or ping reply is allowed from a device on the 192.168.10.0/24 network."
    },
    {
      "n": 41,
      "q": "What is a feature of an IPS?",
      "o": [
        "It can stop malicious packets.",
        "It has no impact on latency.",
        "It is deployed in offline mode.",
        "It is primarily focused on identifying possible incidents."
      ],
      "a": [
        0
      ],
      "why": "An advantage of an intrusion prevention systems (IPS) is that it can identify and stop malicious packets. However, because an IPS is deployed inline, it can add latency to the network."
    },
    {
      "n": 42,
      "q": "Refer to the exhibit. An ACL was configured on R1 with the intention of denying traffic from subnet 172.16.4.0/24 into subnet 172.16.3.0/24. All other traffic into subnet 172.16.3.0/24 should be permitted. This standard ACL was then applied outbound on interface Fa0/0. Which conclusion can be drawn from this configuration?​",
      "img": "images/ensa-cp2-q42.png",
      "alt": "Exhibit for question 42",
      "o": [
        "Only traffic from the 172.16.4.0/24 subnet is blocked, and all other traffic is allowed.​",
        "An extended ACL must be used in this situation.",
        "The ACL should be applied to the FastEthernet 0/0 interface of R1 inbound to accomplish the requirements.",
        "All traffic will be blocked, not just traffic from the 172.16.4.0/24 subnet.",
        "The ACL should be applied outbound on all interfaces of R1."
      ],
      "a": [
        3
      ],
      "why": "Because of the implicit deny at the end of all ACLs, the access-list 1 permit any command must be included to ensure that only traffic from the 172.16.4.0/24 subnet is blocked and that all other traffic is allowed."
    },
    {
      "n": 43,
      "q": "Which type of hacker is motivated to protest against political and social issues?",
      "o": [
        "script kiddie",
        "hacktivist",
        "vulnerability broker",
        "cybercriminal"
      ],
      "a": [
        1
      ],
      "why": "Hackers are categorized by motivating factors. Hacktivists are motivated by protesting political and social issues."
    },
    {
      "n": 44,
      "q": "In which type of attack is falsified information used to redirect users to malicious Internet sites?",
      "o": [
        "DNS cache poisoning",
        "ARP cache poisoning",
        "DNS amplification and reflection",
        "Domain generation"
      ],
      "a": [
        0
      ],
      "why": "In a DNS cache poisoning attack, falsified information is used to redirect users from legitimate to malicious internet sites."
    },
    {
      "n": 45,
      "q": "Which attack involves threat actors positioning themselves between a source and destination with the intent of transparently monitoring, capturing, and controlling the communication?",
      "o": [
        "DoS attack",
        "ICMP attack",
        "SYN flood attack",
        "Man-in-the-middle attack"
      ],
      "a": [
        3
      ],
      "why": "The man-in-the-middle attack is a common IP-related attack where threat actors position themselves between a source and destination to transparently monitor, capture, and control the communication."
    },
    {
      "n": 46,
      "q": "What is the term used to describe unethical criminals who compromise computer and network security for personal gain, or for malicious reasons?",
      "o": [
        "black hat hackers",
        "vulnerability broker",
        "hacktivists",
        "script kiddies"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 47,
      "q": "What is the term used to describe a mechanism that takes advantage of a vulnerability?",
      "o": [
        "exploit",
        "threat",
        "vulnerability",
        "mitigation"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 48,
      "q": "What is the term used to describe the same pre-shared key or secret key, known by both the sender and receiver to encrypt and decrypt data?",
      "o": [
        "symmetric encryption algorithm",
        "data integrity",
        "risk",
        "mitigation"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 49,
      "q": "What is the term used to describe the same pre-shared key or secret key, known by both the sender and receiver to encrypt and decrypt data?",
      "o": [
        "symmetric encryption algorithm",
        "data integrity",
        "risk",
        "exploit"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 50,
      "q": "What is the term used to describe a guarantee that the message is not a forgery and does actually come from whom it states?",
      "o": [
        "origin authentication",
        "mitigation",
        "exploit",
        "risk"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 51,
      "q": "What is the term used to describe a guarantee that the message is not a forgery and does actually come from whom it states?",
      "o": [
        "origin authentication",
        "mitigation",
        "exploit",
        "data non-repudiation"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 52,
      "q": "What is the term used to describe gray hat hackers who publicly protest organizations or governments by posting articles, videos, leaking sensitive information, and performing network attacks?",
      "o": [
        "hacktivists",
        "grey hat hackers",
        "white hat hackers",
        "state-sponsored hacker"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 53,
      "q": "What is the term used to describe gray hat hackers who publicly protest organizations or governments by posting articles, videos, leaking sensitive information, and performing network attacks?",
      "o": [
        "hacktivists",
        "grey hat hackers",
        "white hat hackers",
        "script kiddies"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 54,
      "q": "What is the term used to describe a potential danger to a company’s assets, data, or network functionality?",
      "o": [
        "threat",
        "vulnerability",
        "exploit",
        "asset"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 55,
      "q": "What is the term used to describe a potential danger to a company’s assets, data, or network functionality?",
      "o": [
        "threat",
        "vulnerability",
        "exploit",
        "asymmetric encryption algorithm"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 56,
      "q": "Refer to the exhibit. Network 192.168.30.0/24 contains all of the company servers. Policy dictates that traffic from the servers to both networks 192.168.10.0 and 192.168.11.0 be limited to replies for original requests. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q56.jpg",
      "alt": "Exhibit for question 56",
      "o": [
        "extended ACL inbound on R3 G0/0",
        "extended ACL inbound on R3 S0/0/1",
        "standard ACL inbound on R1 vty lines",
        "extended ACLs inbound on R1 G0/0 and G0/1"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 57,
      "q": "Refer to the exhibit. Network 192.168.30.0/24 contains all of the company servers. Policy dictates that traffic from the servers to both networks 192.168.10.0 and 192.168.11.0 be limited to replies for original requests. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q57.jpg",
      "alt": "Exhibit for question 57",
      "o": [
        "extended ACL inbound on R3 G0/0",
        "extended ACL inbound on R1 G0/0",
        "standard ACL inbound on R1 G0/1",
        "standard ACL inbound on R1 vty lines"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 58,
      "q": "Refer to the exhibit. The company has provided IP phones to employees on the 192.168.10.0/24 network and the voice traffic will need priority over data traffic. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q58.jpg",
      "alt": "Exhibit for question 58",
      "o": [
        "extended ACL inbound on R1 G0/0",
        "standard ACL inbound on R1 G0/1",
        "extended ACL inbound on R3 G0/0",
        "standard ACL inbound on R1 vty lines"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 59,
      "q": "Refer to the exhibit. The company has provided IP phones to employees on the 192.168.10.0/24 network and the voice traffic will need priority over data traffic. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q59.jpg",
      "alt": "Exhibit for question 59",
      "o": [
        "extended ACL inbound on R1 G0/0",
        "extended ACL outbound on R2 S0/0/1",
        "extended ACL outbound on R2 WAN interface towards the internet",
        "extended ACLs inbound on R1 G0/0 and G0/1"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 60,
      "q": "Refer to the exhibit. The network administrator has an IP address of 192.168.11.10 and needs access to manage R1. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q60.jpg",
      "alt": "Exhibit for question 60",
      "o": [
        "standard ACL inbound on R1 vty lines",
        "extended ACL outbound on R2 S0/0/1",
        "extended ACL outbound on R2 WAN interface towards the internet",
        "extended ACLs inbound on R1 G0/0 and G0/1"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 61,
      "q": "Refer to the exhibit. The network administrator has an IP address of 192.168.11.10 and needs access to manage R1. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q61.jpg",
      "alt": "Exhibit for question 61",
      "o": [
        "standard ACL inbound on R1 vty lines",
        "standard ACL inbound on R2 WAN interface connecting to the internet",
        "extended ACL inbound on R2 S0/0/0",
        "standard ACL outbound on R2 S0/0/0"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 62,
      "q": "Refer to the exhibit. The company CEO demands that one ACL be created to permit email traffic to the internet and deny FTP access. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q62.jpg",
      "alt": "Exhibit for question 62",
      "o": [
        "extended ACL outbound on R2 WAN interface towards the internet",
        "standard ACL inbound on R2 WAN interface connecting to the internet",
        "extended ACL inbound on R2 S0/0/0",
        "standard ACL outbound on R2 S0/0/0"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 63,
      "q": "Refer to the exhibit. Many employees are wasting company time accessing social media on their work computers. The company wants to stop this access. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q63.jpg",
      "alt": "Exhibit for question 63",
      "o": [
        "extended ACLs inbound on R1 G0/0 and G0/1",
        "standard ACL outbound on R2 S0/0/0",
        "standard ACL outbound on R2 WAN interface towards the internet",
        "extended ACL outbound on R2 WAN interface towards the internet"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 64,
      "q": "Refer to the exhibit. Many employees are wasting company time accessing social media on their work computers. The company wants to stop this access. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q64.jpg",
      "alt": "Exhibit for question 64",
      "o": [
        "extended ACLs inbound on R1 G0/0 and G0/1",
        "standard ACL outbound on R1 G0/0",
        "standard ACL inbound on R1 G0/0",
        "standard ACL inbound on R2 WAN interface connecting to the internet"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 65,
      "q": "Refer to the exhibit. Internet privileges for an employee have been revoked because of abuse but the employee still needs access to company resources. What is the best ACL type and placement to use in this situation?",
      "img": "images/ensa-cp2-q65.jpg",
      "alt": "Exhibit for question 65",
      "o": [
        "standard ACL outbound on R2 WAN interface towards the internet",
        "standard ACL outbound on R1 G0/0",
        "standard ACL inbound on R1 G0/0",
        "standard ACL inbound on R2 WAN interface connecting to the internet"
      ],
      "a": [
        0
      ],
      "why": "Standard ACLs permit or deny packets based only on the source IPv4 address. Because all traffic types are permitted or denied, standard ACLs should be located as close to the destination as possible.\nExtended ACLs permit or deny packets based on the source IPv4 address and destination IPv4 address, protocol type, source and destination TCP or UDP ports and more. Because the filtering of extended ACLs is so specific, extended ACLs should be located as close as possible to the source of the traffic to be filtered. Undesirable traffic is denied close to the source network without crossing the network infrastructure."
    },
    {
      "n": 66,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the access-class 20 in configuration option or command?",
      "o": [
        "to secure administrative access to the router",
        "to display all restricted traffic",
        "to secure management traffic into the router",
        "to remove all ACLs from the router"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 67,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the access-class 20 in configuration option or command?",
      "o": [
        "to secure administrative access to the router",
        "to remove an ACL from an interface",
        "to remove a configured ACL",
        "to apply a standard ACL to an interface"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 68,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the any configuration option or command?",
      "o": [
        "to identify any IP address",
        "to add a text entry for documentation purposes",
        "to generate and send an informational message whenever the ACE is matched",
        "to identify one specific IP address"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 69,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the any configuration option or command?",
      "o": [
        "to identify any IP address",
        "to add a text entry for documentation purposes",
        "to generate and send an informational message whenever the ACE is matched",
        "to restrict specific traffic access through an interface"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 70,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the remark configuration option or command?",
      "o": [
        "to add a text entry for documentation purposes",
        "to restrict specific traffic access through an interface",
        "to generate and send an informational message whenever the ACE is matched",
        "to identify one specific IP address"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 71,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the ip access-group 101 in configuration option or command?",
      "o": [
        "to apply an extended ACL to an interface",
        "to secure administrative access to the router",
        "to create an entry in a numbered ACL",
        "to apply an ACL to all router interfaces"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 72,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the ip access-group 101 in configuration option or command?",
      "o": [
        "to apply an extended ACL to an interface",
        "to secure administrative access to the router",
        "to display all restricted traffic",
        "to secure management traffic into the router"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 73,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the 40 deny host 192.168.23.8 configuration option or command?",
      "o": [
        "to create an entry in a numbered ACL",
        "to secure management traffic into the router",
        "to display all restricted traffic",
        "to remove all ACLs from the router"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 74,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the 40 deny host 192.168.23.8 configuration option or command?",
      "o": [
        "to create an entry in a numbered ACL",
        "to remove all ACLs from the router",
        "to apply an ACL to all router interfaces",
        "to secure administrative access to the router"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 75,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the no ip access-list 101 configuration option or command?",
      "o": [
        "to remove a configured ACL",
        "to remove all ACLs from the router",
        "to apply an ACL to all router interfaces",
        "to secure administrative access to the router"
      ],
      "a": [
        0
      ]
    }
  ]
});

addEnsaExam(8, {
  "module": "WAN Concepts Exam",
  "title": "WAN Concepts Exam",
  "questions": [
    {
      "n": 1,
      "q": "Refer to the exhibit. What has to be done in order to complete the static NAT configuration on R1?",
      "img": "images/ensa-cp3-q1.jpg",
      "alt": "Exhibit for question 1",
      "o": [
        "R1 should be configured with the command ip nat inside source static 209.165.200.1 192.168.11.11.",
        "R1 should be configured with the command ip nat inside source static 209.165.200.200 192.168.11.11.",
        "Interface S0/0/0 should be configured with the command ip nat outside.",
        "Interface Fa0/0 should be configured with the command no ip nat inside."
      ],
      "a": [
        2
      ],
      "why": "In order for NAT translations to work properly, both an inside and outside interface must be configured for NAT translation on the router."
    },
    {
      "n": 2,
      "q": "Refer to the exhibit. The NAT configuration applied to the router is as follows:\nERtr(config)# access-list 1 permit 10.0.0.0 0.255.255.255\nERtr(config)# ip nat pool corp 209.165.201.6 209.165.201.30 netmask 255.255.255.224\nERtr(config)# ip nat inside source list 1 pool corp overload\nERtr(config)# ip nat inside source static 10.10.10.55 209.165.201.4\nERtr(config)# interface gigabitethernet 0/0\nERtr(config-if)# ip nat inside\nERtr(config-if)# interface serial 0/0/0\nERtr(config-if)# ip nat outside\nBased on the configuration and the output shown, what can be determined about the NAT status within the organization?",
      "img": "images/ensa-cp3-q2.png",
      "alt": "Exhibit for question 2",
      "o": [
        "NAT is working.",
        "Static NAT is working, but dynamic NAT is not.",
        "Dynamic NAT is working, but static NAT is not.",
        "Not enough information is given to determine if both static and dynamic NAT are working."
      ],
      "a": [
        3
      ],
      "why": "There is not enough information given because the router might not be attached to the network yet, the interfaces might not have IP addresses assigned yet, or the command could have been issued in the middle of the night. The output does match the given configuration, so no typographical errors were made when the NAT commands were entered."
    },
    {
      "n": 3,
      "q": "Match the steps with the actions that are involved when an internal host with IP address 192.168.10.10 attempts to send a packet to an external server at the IP address 209.165.200.254 across a router R1 that is running dynamic NAT.",
      "match": [
        [
          "R1 replaces the address 192.168.10.10 with a translated inside global address.",
          "step 5"
        ],
        [
          "R1 checks the NAT configuration to determine if this packet should be translated.",
          "step 2"
        ],
        [
          "R1 selects an available global address from the dynamic address pool.",
          "step 4"
        ],
        [
          "The host sends packets that request a connection to the server at the address 209.165.200.254.",
          "step 1"
        ],
        [
          "If there is no translation entry for this IP address, R1 determines that the source address 192.168.10.10 must be translated.",
          "step 3"
        ]
      ]
    },
    {
      "n": 4,
      "q": "Refer to the exhibit. A network administrator has configured R2 for PAT. Why is the configuration incorrect?",
      "img": "images/ensa-cp3-q4.png",
      "alt": "Exhibit for question 4",
      "o": [
        "The static NAT entry is missing.",
        "NAT-POOL2 is bound to the wrong ACL.",
        "The ACL does not define the list of addresses to be translated.",
        "The overload keyword should not have been applied."
      ],
      "a": [
        1
      ],
      "why": "In the exhibit, NAT-POOL 2 is bound to ACL 100, but it should be bound to the configured ACL 1. This will cause PAT to fail. 100, but it should be bound to the configured ACL 1. This will cause PAT to fail."
    },
    {
      "n": 5,
      "q": "Refer to the exhibit. From the perspective of R1, the NAT router, which address is the inside global address?",
      "img": "images/ensa-cp3-q5.gif",
      "alt": "Exhibit for question 5",
      "o": [
        "192.168.0.1",
        "192.168.0.10",
        "209.165.200.225",
        "209.165.200.254"
      ],
      "a": [
        2
      ],
      "why": "There are four types of addresses in NAT terminology.\nInside local address\nInside global address\nOutside local address\nOutside global address\nThe inside global address of PC1 is the address that the ISP sees as the source address of packets, which in this example is the IP address on the serial interface of R1, 209.165.200.224."
    },
    {
      "n": 6,
      "q": "Refer to the exhibit. Given the commands as shown, how many hosts on the internal LAN off R1 can have simultaneous NAT translations on R1?",
      "img": "images/ensa-cp3-q6.gif",
      "alt": "Exhibit for question 6",
      "o": [
        "1",
        "10",
        "244",
        "255"
      ],
      "a": [
        0
      ],
      "why": "The NAT configuration on R1 is static NAT which translates a single inside IP address, 192.168.0.10 into a single public IP address, 209.165.200.255. If more hosts need translation, then a NAT pool of inside global address or overloading should be configured."
    },
    {
      "n": 7,
      "q": "Refer to the exhibit. Which two statements are correct based on the output as shown in the exhibit? (Choose two.)",
      "img": "images/ensa-cp3-q7.png",
      "alt": "Exhibit for question 7",
      "o": [
        "The output is the result of the show ip nat translations command.",
        "The host with the address 209.165.200.235 will respond to requests by using a source address of 192.168.10.10.",
        "The host with the address 209.165.200.235 will respond to requests by using a source address of 209.165.200.235.",
        "Traffic with the destination address of a public web server will be sourced from the IP of 192.168.1.10.",
        "The output is the result of the show ip nat statistics command."
      ],
      "a": [
        0,
        1
      ],
      "why": "The output displayed in the exhibit is the result of the show ip nat translations command. Static NAT entries are always present in the NAT table, while dynamic entries will eventually time out."
    },
    {
      "n": 8,
      "q": "Refer to the exhibit. A network administrator is viewing the output from the command show ip nat translations. Which statement correctly describes the NAT translation that is occurring on router RT2?",
      "img": "images/ensa-cp3-q8.png",
      "alt": "Exhibit for question 8",
      "o": [
        "The traffic from a source IPv4 address of 192.0.2.88 is being translated by router RT2 to reach a destination IPv4 address of 192.168.254.253.",
        "The traffic from a source IPv4 address of 192.168.254.253 is being translated to 192.0.2.88 by means of static NAT.",
        "The traffic from a source IPv4 address of 192.168.2.20 is being translated by router RT2 to reach a destination IPv4 address of 192.0.2.254.",
        "The traffic from a source IPv4 public address that originates traffic on the internet would be able to reach private internal IPv4 addresses​."
      ],
      "a": [
        1
      ],
      "why": "Because no outside local or outside global address is referenced, the traffic from a source IPv4 address of 192.168.254.253 is being translated to 192.0.2.88 by using static NAT. In the output from the command show ip nat translations, the inside local IP address of 192.168.2.20 is being translated into an outside IP address of 192.0.2.254 so that the traffic can cross the public network. A public IPv4 device can connect to the private IPv4 device 192.168.254.253 by targeting the destination IPv4 address of 192.0.2.88."
    },
    {
      "n": 9,
      "q": "What is a disadvantage when both sides of a communication use PAT?",
      "o": [
        "Host IPv4 addressing is complicated.",
        "End-to-end IPv4 traceability is lost.",
        "The flexibility of connections to the Internet is reduced.",
        "The security of the communication is negatively impacted."
      ],
      "a": [
        1
      ],
      "why": "With the use of NAT, especially PAT, end-to-end traceability is lost. This is because the host IP address in the packets during a communication is translated when it leaves and enters the network. With the use of NAT/PAT, both the flexibility of connections to the Internet and security are actually enhanced. Host IPv4 addressing is provided by DHCP and not related to NAT/PAT."
    },
    {
      "n": 10,
      "q": "Refer to the exhibit. A network administrator has just configured address translation and is verifying the configuration. What three things can the administrator verify? (Choose three.)",
      "img": "images/ensa-cp3-q10.png",
      "alt": "Exhibit for question 10",
      "o": [
        "Address translation is working.",
        "Three addresses from the NAT pool are being used by hosts.",
        "The name of the NAT pool is refCount.",
        "A standard access list numbered 1 was used as part of the configuration process.",
        "Two types of NAT are enabled.",
        "One port on the router is not participating in the address translation."
      ],
      "a": [
        0,
        3,
        4
      ],
      "why": "The show ip nat statistics, show ip nat translations, and debug ip nat commands are useful in determining if NAT is working and and also useful in troubleshooting problems that are associated with NAT. NAT is working, as shown by the hits and misses count. Because there are four misses, a problem might be evident. The standard access list numbered 1 is being used and the translation pool is named NAT as evidenced by the last line of the output. Both static NAT and NAT overload are used as seen in the Total translations line."
    },
    {
      "n": 11,
      "q": "Refer to the exhibit. R1 is configured for static NAT. What IP address will Internet hosts use to reach PC1?",
      "img": "images/ensa-cp3-q11.png",
      "alt": "Exhibit for question 11",
      "o": [
        "192.168.0.10",
        "192.168.0.1",
        "209.165.200.225",
        "209.165.201.1"
      ],
      "a": [
        2
      ],
      "why": "In static NAT a single inside local address, in this case 192.168.0.10, will be mapped to a single inside global address, in this case 209.165.200.225. Internet hosts will send packets to PC1 and use as a destination address the inside global address 209.165.200.225."
    },
    {
      "n": 12,
      "q": "Which is a requirement of a site-to-site VPN?",
      "o": [
        "It requires a client/server architecture.",
        "It requires the placement of a VPN server at the edge of the company network.",
        "It requires hosts to use VPN client software to encapsulate traffic.",
        "It requires a VPN gateway at each end of the tunnel to encrypt and decrypt traffic."
      ],
      "a": [
        3
      ],
      "why": "Site-to-site VPNs are static and are used to connect entire networks. Hosts have no knowledge of the VPN and send TCP/IP traffic to VPN gateways. The VPN gateway is responsible for encapsulating the traffic and forwarding it through the VPN tunnel to a peer gateway at the other end which decapsulates the traffic."
    },
    {
      "n": 13,
      "q": "Which network scenario will require the use of a WAN?",
      "o": [
        "Employee workstations need to obtain dynamically assigned IP addresses.",
        "Employees need to connect to the corporate email server through a VPN while traveling.",
        "Employees in the branch office need to share files with the headquarters office that is located in a separate building on the same campus network.",
        "Employees need to access web pages that are hosted on the corporate web servers in the DMZ within their building."
      ],
      "a": [
        1
      ],
      "why": "When traveling employees need to connect to a corporate email server through a WAN connection, the VPN will create a secure tunnel between an employee laptop and the corporate network over the WAN connection. Obtaining dynamic IP addresses through DHCP is a function of LAN communication. Sharing files among separate buildings on a corporate campus is accomplished through the LAN infrastructure. A DMZ is a protected network inside the corporate LAN infrastructure."
    },
    {
      "n": 14,
      "q": "Which circumstance would result in an enterprise deciding to implement a corporate WAN?",
      "o": [
        "when its employees become distributed across many branch locations",
        "when the network will span multiple buildings",
        "when the number of employees exceeds the capacity of the LAN",
        "when the enterprise decides to secure its corporate LAN"
      ],
      "a": [
        0
      ],
      "why": "WANs cover a greater geographic area than LANs do, so having employees distributed across many locations would require the implementation of WAN technologies to connect those locations. Customers will access corporate web services via a public WAN that is implemented by a service provider, not by the enterprise itself. When employee numbers grow, the LAN has to expand as well. A WAN is not required unless the employees are in remote locations. LAN security is not related to the decision to implement a WAN."
    },
    {
      "n": 15,
      "q": "Which two WAN infrastructure services are examples of private connections? (Choose two.)",
      "o": [
        "T1/E1",
        "Wireless",
        "DSL",
        "Cable",
        "Frame Relay"
      ],
      "a": [
        0,
        4
      ],
      "why": "Private WANs can use T1/E1, T3/E3, PSTN, ISDN, Metro Ethernet, MPLS, Frame Relay, ATM, or VSAT technology."
    },
    {
      "n": 16,
      "q": "How is \"tunneling\" accomplished in a VPN?",
      "o": [
        "New headers from one or more VPN protocols encapsulate the original packets.",
        "All packets between two hosts are assigned to a single physical medium to ensure that the packets are kept private.",
        "Packets are disguised to look like other types of traffic so that they will be ignored by potential attackers.",
        "A dedicated circuit is established between the source and destination devices for the duration of the connection."
      ],
      "a": [
        0
      ],
      "why": "Packets in a VPN are encapsulated with the headers from one or more VPN protocols before being sent across the third party network. This is referred to as \"tunneling\". These outer headers can be used to route the packets, authenticate the source, and prevent unauthorized users from reading the contents of the packets."
    },
    {
      "n": 17,
      "q": "Which IPsec security function provides assurance that the data received via a VPN has not been modified in transit?",
      "o": [
        "confidentiality",
        "integrity",
        "authentication",
        "secure key exchange"
      ],
      "a": [
        1
      ],
      "why": "Integrity is a function of IPsec and ensures data arrives unchanged at the destination through the use of a hash algorithm. Confidentiality is a function of IPsec and utilizes encryption to protect data transfers with a key. Authentication is a function of IPsec and provides specific access to users and devices with valid authentication factors. Secure key exchange is a function of IPsec and allows two peers to maintain their private key confidentiality while sharing their public key."
    },
    {
      "n": 18,
      "q": "Which two statements about the relationship between LANs and WANs are true? (Choose two.)",
      "o": [
        "Both LANs and WANs connect end devices.",
        "WANs connect LANs at slower speed bandwidth than LANs connect their internal end devices.​",
        "LANs connect multiple WANs together.",
        "WANs must be publicly-owned, but LANs can be owned by either public or private entities.",
        "WANs are typically operated through multiple ISPs, but LANs are typically operated by single organizations or individuals."
      ],
      "a": [
        1,
        4
      ],
      "why": "Although LANs and WANs can employ the same network media and intermediary devices, they serve very different areas and purposes. The administrative and geographical scope of a WAN is larger than that of a LAN. Bandwidth speeds are slower on WANs because of their increased complexity. The Internet is a network of networks, which can function under either public or private management."
    },
    {
      "n": 19,
      "q": "Which statement describes an important characteristic of a site-to-site VPN?",
      "o": [
        "It must be statically set up.",
        "It is ideally suited for use by mobile workers.",
        "It requires using a VPN client on the host PC.",
        "It is commonly implemented over dialup and cable modem networks.",
        "After the initial connection is established, it can dynamically change connection information."
      ],
      "a": [
        0
      ],
      "why": "A site-to-site VPN is created between the network devices of two separate networks. The VPN is static and stays established. The internal hosts of the two networks have no knowledge of the VPN."
    },
    {
      "n": 20,
      "q": "Refer to the exhibit. NAT is configured on RT1 and RT2. The PC is sending a request to the web server. What IPv4 address is the source IP address in the packet between RT2 and the web server?",
      "img": "images/ensa-cp3-q20.png",
      "alt": "Exhibit for question 20",
      "o": [
        "192.0.2.2",
        "172.16.1.10",
        "203.0.113.10",
        "172.16.1.254",
        "192.168.1.5",
        "209.165.200.245"
      ],
      "a": [
        5
      ],
      "why": "Because the packet is between RT2 and the web server, the source IP address is the inside global address of PC, 209.165.200.245."
    },
    {
      "n": 21,
      "q": "Refer to the exhibit. The PC is sending a packet to the Server on the remote network. Router R1 is performing NAT overload. From the perspective of the PC, match the NAT address type with the correct IP address.",
      "match": [
        [
          "Outside global",
          "203.0.113.5"
        ],
        [
          "Inside global",
          "192.0.2.1"
        ],
        [
          "Inside local",
          "10.130.5.76"
        ]
      ]
    },
    {
      "n": 22,
      "q": "Which situation describes data transmissions over a WAN connection?",
      "o": [
        "An employee prints a file through a networked printer that is located in another building.",
        "A manager sends an email to all employees in the department with offices that are located in several buildings.",
        "An employee shares a database file with a co-worker who is located in a branch office on the other side of the city.",
        "A network administrator in the office remotely accesses a web server that is located in the data center at the edge of the campus."
      ],
      "a": [
        2
      ],
      "why": "When two offices across a city are communicating, it is most likely that the data transmissions are over some type of WAN connection. Data communications within a campus are typically over LAN connections."
    },
    {
      "n": 23,
      "q": "A company is considering updating the campus WAN connection. Which two WAN options are examples of the private WAN architecture? (Choose two.)",
      "o": [
        "Cable",
        "Leased line",
        "Ethernet WAN",
        "Municipal Wi-Fi",
        "Digital subscriber line"
      ],
      "a": [
        1,
        2
      ],
      "why": "An organization can connect to a WAN through basic two options:\n- Private WAN infrastructure - such as dedicated point-to-point leased lines, PSTN, ISDN, Ethernet WAN, ATM, or Frame Relay\n- Public WAN infrastructure - such as digital subscriber line (DSL), cable, satellite access, municipal Wi-Fi, WiMAX, or wireless cellular including 3G/4G"
    },
    {
      "n": 24,
      "q": "What is the function of the Diffie-Hellman algorithm within the IPsec framework?",
      "o": [
        "allows peers to exchange shared keys",
        "provides strong data encryption",
        "guarantees message integrity",
        "provides authentication"
      ],
      "a": [
        0
      ],
      "why": "The IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. DH (Diffie-Hellman) is an algorithm used for key exchange. DH is a public key exchange method that allows two IPsec peers to establish a shared secret key over an insecure channel."
    },
    {
      "n": 25,
      "q": "What is the function of the Hashed Message Authentication Code (HMAC) algorithm in setting up an IPsec VPN?",
      "o": [
        "guarantees message integrity",
        "authenticates the IPsec peers",
        "protects IPsec keys during session negotiation",
        "creates a secure channel for key negotiation"
      ],
      "a": [
        0
      ],
      "why": "The IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. The Hashed Message Authentication Code (HMAC) is a data integrity algorithm that uses a hash value to guarantee the integrity of a message."
    },
    {
      "n": 26,
      "q": "What algorithm is used with IPsec to provide data confidentiality?",
      "o": [
        "MD5",
        "Diffie-Hellman",
        "RSA",
        "AES",
        "SHA"
      ],
      "a": [
        3
      ],
      "why": "The IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. Two popular algorithms that are used to ensure that data is not intercepted and modified (data integrity) are MD5 and SHA. AES is an encryption protocol and provides data confidentiality. DH (Diffie-Hellman) is an algorithm that is used for key exchange. RSA is an algorithm that is used for authentication."
    },
    {
      "n": 27,
      "q": "What are two hashing algorithms used with IPsec AH to guarantee authenticity? (Choose two.)",
      "o": [
        "MD5",
        "SHA",
        "AES",
        "DH",
        "RSA"
      ],
      "a": [
        0,
        1
      ],
      "why": "The IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. Two popular algorithms used to ensure that data is not intercepted and modified (data integrity and authenticity) are MD5 and SHA."
    },
    {
      "n": 28,
      "q": "What two algorithms can be part of an IPsec policy to provide encryption and hashing to protect interesting traffic? (Choose two.)",
      "o": [
        "AES",
        "SHA",
        "DH",
        "RSA",
        "PSK"
      ],
      "a": [
        0,
        1
      ],
      "why": "The IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. Two algorithms that can be used within an IPsec policy to protect interesting traffic are AES, which is an encryption protocol, and SHA, which is a hashing algorithm."
    },
    {
      "n": 29,
      "q": "Which protocol creates a virtual point-to-point connection to tunnel unencrypted traffic between Cisco routers from a variety of protocols?",
      "o": [
        "OSPF",
        "IPsec",
        "IKE",
        "GRE"
      ],
      "a": [
        3
      ],
      "why": "Generic Routing Encapsulation (GRE) is a tunneling protocol developed by Cisco that encapsulates multiprotocol traffic between remote Cisco routers. GRE does not encrypt data. OSPF is a open source routing protocol. IPsec is a suite of protocols that allow for the exchange of information that can be encrypted and verified. Internet Key Exchange (IKE) is a key management standard used with IPsec."
    },
    {
      "n": 30,
      "q": "Which statement describes a VPN?",
      "o": [
        "VPNs use dedicated physical connections to transfer data between remote users.",
        "VPNs use logical connections to create public networks through the Internet.",
        "VPNs use open source virtualization software to create the tunnel through the Internet.",
        "VPNs use virtual connections to create a private network through a public network."
      ],
      "a": [
        3
      ],
      "why": "A VPN is a private network that is created over a public network. Instead of using dedicated physical connections, a VPN uses virtual connections routed through a public network between two network devices."
    },
    {
      "n": 31,
      "q": "Which two end points can be on the other side of an ASA site-to-site VPN configured using ASDM? (Choose two.)",
      "o": [
        "DSL switch",
        "ISR router",
        "Another ASA",
        "Multilayer switch",
        "Frame Relay switch"
      ],
      "a": [
        1,
        2
      ],
      "why": "ASDM supports creating an ASA site-to-site VPN between two ASAs or between an ASA and an ISR router."
    },
    {
      "n": 32,
      "q": "Which VPN solution allows the use of a web browser to establish a secure, remote-access VPN tunnel to the ASA?",
      "o": [
        "clientless SSL",
        "client-based SSL",
        "site-to-site using a preshared key",
        "site-to-site using an ACL"
      ],
      "a": [
        0
      ],
      "why": "When a web browser is used to securely access the corporate network, the browser must use a secure version of HTTP to provide SSL encryption. A VPN client is not required to be installed on the remote host, so a clientless SSL connection is used."
    },
    {
      "n": 33,
      "q": "Refer to the exhibit. Based on the output that is shown, what type of NAT has been implemented?",
      "img": "images/ensa-cp3-q33.png",
      "alt": "Exhibit for question 33",
      "o": [
        "dynamic NAT with a pool of two public IP addresses",
        "PAT using an external interface",
        "static NAT with one entry",
        "static NAT with a NAT pool"
      ],
      "a": [
        1
      ],
      "why": "The output shows that there are two inside global addresses that are the same but that have different port numbers. The only time port numbers are displayed is when PAT is being used. The same output would be indicative of PAT that uses an address pool. PAT with an address pool is appropriate when more than 4,000 simultaneous translations are needed by the company."
    },
    {
      "n": 34,
      "q": "In NAT terms, what address type refers to the globally routable IPv4 address of a destination host on the Internet?",
      "o": [
        "inside global",
        "outside local",
        "outside global",
        "inside local"
      ],
      "a": [
        2
      ],
      "why": "From the perspective of a NAT device, inside global addresses are used by external users to reach internal hosts. Inside local addresses are the addresses assigned to internal hosts. Outside global addresses are the addresses of destinations on the external network. Outside local addresses are the actual private addresses of destination hosts behind other NAT devices."
    },
    {
      "n": 35,
      "q": "What does NAT overloading use to track multiple internal hosts that use one inside global address?",
      "o": [
        "MAC addresses",
        "port numbers",
        "IP addresses",
        "autonomous system numbers"
      ],
      "a": [
        1
      ],
      "why": "NAT overloading, also known as Port Address Translation (PAT), uses port numbers to differentiate between multiple internal hosts."
    },
    {
      "n": 36,
      "q": "What two addresses are specified in a static NAT configuration?",
      "o": [
        "the inside local and the inside global",
        "the inside global and the outside local",
        "the inside local and the outside global",
        "the outside global and the outside local"
      ],
      "a": [
        0
      ],
      "why": "Static NAT configuration specifies a single inside local address and a single inside global address."
    },
    {
      "n": 37,
      "q": "Refer to the exhibit. From the perspective of users behind the NAT router, what type of NAT address is 209.165.201.1?",
      "img": "images/ensa-cp3-q37.gif",
      "alt": "Exhibit for question 37",
      "o": [
        "outside global",
        "outside local",
        "inside local",
        "inside global"
      ],
      "a": [
        3
      ],
      "why": "From the perspective of users behind NAT, inside global addresses are used by external users to reach internal hosts. Inside local addresses are the addresses assigned to internal hosts. Outside global addresses are the addresses of destinations on the external network. Outside local addresses are the actual private addresses of destination hosts behind other NAT devices."
    },
    {
      "n": 38,
      "q": "Refer to the exhibit. Static NAT is being configured to allow PC 1 access to the web server on the internal network. What two addresses are needed in place of A and B to complete the static NAT configuration? (Choose two.)",
      "img": "images/ensa-cp3-q38.gif",
      "alt": "Exhibit for question 38",
      "o": [
        "A = 209.165.201.2",
        "A = 10.1.0.13",
        "B = 209.165.201.1",
        "B = 209.165.201.7",
        "B = 10.0.254.5"
      ],
      "a": [
        1,
        2
      ],
      "why": "Static NAT is a one-to-one mapping between an inside local address and an inside global address. By using static NAT, external devices can initiate connections to internal devices by using the inside global addresses. The NAT devices will translate the inside global address to the inside local address of the target host."
    },
    {
      "n": 39,
      "q": "What is the purpose of the overload keyword in the ip nat inside source list 1 pool NAT_POOL overload command?",
      "o": [
        "It allows many inside hosts to share one or a few inside global addresses.",
        "It allows a pool of inside global addresses to be used by internal hosts.",
        "It allows external hosts to initiate sessions with internal hosts.",
        "It allows a list of internal hosts to communicate with a specific group of external hosts."
      ],
      "a": [
        0
      ],
      "why": "Dynamic NAT uses a pool of inside global addresses that are assigned to outgoing sessions. If there are more internal hosts than public addresses in the pool, then an administrator can enable port address translation with the addition of the overload keyword. With port address translation, many internal hosts can share a single inside global address because the NAT device will track the individual sessions by Layer 4 port number."
    },
    {
      "n": 40,
      "q": "Refer to the exhibit. Which source address is being used by router R1 for packets being forwarded to the Internet?",
      "img": "images/ensa-cp3-q40.gif",
      "alt": "Exhibit for question 40",
      "o": [
        "198.51.100.3",
        "209.165.202.141",
        "10.6.15.2",
        "209.165.200.225"
      ],
      "a": [
        3
      ],
      "why": "The source address for packets forwarded by the router to the Internet will be the inside global address of 209.165.200.225. This is the address that the internal addresses from the 10.6.15.0 network will be translated to by NAT."
    },
    {
      "n": 41,
      "q": "Match each component of a WAN connection to its description.",
      "match": [
        [
          "devices that put data on the local loop",
          "data communications equipment"
        ],
        [
          "devices and inside wiring located on the enterprise edge and which connect to a carrier link",
          "customer premises equipment"
        ],
        [
          "point that is established in a building or complex to separate customer equipment from service provider equipment",
          "demarcation point"
        ],
        [
          "customer devices that pass the data from a customer network or host computer for transmission over the WAN",
          "data terminal equipment"
        ]
      ]
    },
    {
      "n": 42,
      "q": "Which two technologies are categorized as private WAN infrastructures? (Choose two.)",
      "o": [
        "Cable",
        "DSL",
        "Frame Relay",
        "MetroE",
        "VPN"
      ],
      "a": [
        2,
        3
      ],
      "why": "Private WAN technologies include leased lines, dialup, ISDN, Frame Relay, ATM, Ethernet WAN (an example is MetroE), MPLS, and VSAT."
    },
    {
      "n": 43,
      "q": "Match the scenario to the WAN solution.",
      "match": [
        [
          "A teleworker would like to bundle the Internet connection with other phone and TV services.",
          "Cable"
        ],
        [
          "A company requires higher download speeds than upload speeds and wants to use existing phone lines.",
          "DSL"
        ],
        [
          "A company has a headquarters and four remote locations. The headquarters site will require more bandwidth than the four remote sites.",
          "Frame Relay"
        ],
        [
          "A multi-site college wants to connect using Ethernet technology between the sites.",
          "MetroE"
        ],
        [
          "A company would like guaranteed bandwidth using a point-to-point link that requires minimal expertise to install and maintain.",
          "T1"
        ]
      ]
    },
    {
      "n": 44,
      "q": "Which two technologies provide enterprise-managed VPN solutions? (Choose two.)",
      "o": [
        "Frame Relay",
        "Site-to-site VPN",
        "Layer 2 MPLS VPN",
        "Layer 3 MPLS VPN",
        "Remote access VPN"
      ],
      "a": [
        1,
        4
      ],
      "why": "VPNs can be managed and deployed as either of two types:\n- Enterprise VPNs – Enterprise-managed VPNs are a common solution for securing enterprise traffic across the internet. Site-to-site and remote access VPNs are examples of enterprise managed VPNs.\n- Service Provider VPNs – Service provider managed VPNs are created and managed over the provider network. Layer 2 and Layer 3 MPLS are examples of service provider managed VPNs. Other legacy WAN solutions include Frame Relay and ATM VPNs."
    },
    {
      "n": 45,
      "q": "Which two types of VPNs are examples of enterprise-managed remote access VPNs? (Choose two.)",
      "o": [
        "IPsec VPN",
        "Clientless SSL VPN",
        "GRE over IPsec VPN",
        "Client-based IPsec VPN",
        "IPsec Virtual Tunnel Interface VPN"
      ],
      "a": [
        1,
        3
      ],
      "why": "Enterprise managed VPNs can be deployed in two configurations:\n- Remote Access VPN - This VPN is created dynamically when required to establish a secure connection between a client and a VPN server. Remote access VPNs include client-based IPsec VPNs and clientless SSL VPNs.\n- Site-to-site VPN - This VPN is created when interconnecting devices are preconfigured with information to establish a secure tunnel. VPN traffic is encrypted only between the interconnecting devices, and internal hosts have no knowledge that a VPN is used. Site-to-site VPNs include IPsec, GRE over IPsec, Cisco Dynamic Multipoint (DMVPN), and IPsec Virtual Tunnel Interface (VTI) VPNs."
    },
    {
      "n": 46,
      "q": "What type of address is 10.131.48.7?",
      "o": [
        "private",
        "public"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 47,
      "q": "What type of address is 10.19.6.7?",
      "o": [
        "private",
        "public"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 48,
      "q": "What type of address is 192.168.7.98?",
      "o": [
        "private",
        "public"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 49,
      "q": "What type of address is 64.100.190.189?",
      "o": [
        "public",
        "private"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 50,
      "q": "What type of address is 198.133.219.148?",
      "o": [
        "public",
        "private"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 51,
      "q": "What type of address is 128.107.240.239?",
      "o": [
        "public",
        "private"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 52,
      "q": "What type of address is 64.101.198.197?",
      "o": [
        "public",
        "private"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 53,
      "q": "What type of address is 10.100.34.34?",
      "o": [
        "private",
        "public"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 54,
      "q": "What type of address is 10.100.126.126?",
      "o": [
        "private",
        "public"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 55,
      "q": "What type of address is 192.168.7.126?",
      "o": [
        "private",
        "public"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 56,
      "q": "Which type of VPN involves passenger, carrier, and transport protocols?",
      "o": [
        "GRE over IPsec",
        "IPsec virtual tunnel interface",
        "MPLS VPN",
        "Dynamic multipoint VPN"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 57,
      "q": "Which type of VPN supports multiple sites by applying configurations to virtual interfaces instead of physical interfaces?",
      "o": [
        "IPsec virtual tunnel interface",
        "Dynamic multipoint VPN",
        "MPLS VPN",
        "GRE over IPsec"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 58,
      "q": "Which type of VPN connects using the Transport Layer Security (TLS) feature?",
      "o": [
        "SSL VPN",
        "GRE over IPsec",
        "Dynamic multipoint VPN",
        "IPsec virtual tunnel interface"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 59,
      "q": "Which type of VPN connects using the Transport Layer Security (TLS) feature?",
      "o": [
        "SSL VPN",
        "MPLS VPN",
        "IPsec virtual tunnel interface",
        "Dynamic multipoint VPN"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 60,
      "q": "Which type of VPN has both Layer 2 and Layer 3 implementations?",
      "o": [
        "MPLS VPN",
        "IPsec virtual tunnel interface",
        "Dynamic multipoint VPN",
        "GRE over IPsec"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 61,
      "q": "Which type of VPN has both Layer 2 and Layer 3 implementations?",
      "o": [
        "MPLS VPN",
        "SSL VPN",
        "GRE over IPsec",
        "Dynamic multipoint VPN"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 62,
      "q": "Which type of VPN allows multicast and broadcast traffic over a secure site-to-site VPN?",
      "o": [
        "GRE over IPsec",
        "SSL VPN",
        "Dynamic multipoint VPN",
        "IPsec virtual tunnel interface"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 63,
      "q": "Which type of VPN uses the public key infrastructure and digital certificates?",
      "o": [
        "SSL VPN",
        "GRE over IPsec",
        "Dynamic multipoint VPN",
        "IPsec virtual tunnel interface"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 64,
      "q": "Which type of VPN involves a nonsecure tunneling protocol being encapsulated by IPsec?",
      "o": [
        "GRE over IPsec",
        "Dynamic multipoint VPN",
        "IPsec virtual tunnel interface",
        "SSL VPN"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 65,
      "q": "Which type of VPN routes packets through virtual tunnel interfaces for encryption and forwarding?",
      "o": [
        "IPsec virtual tunnel interface",
        "MPLS VPN",
        "Dynamic multipoint VPN",
        "GRE over IPsec"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 66,
      "q": "PT Activity\nOpen the PT Activity. Perform the tasks in the activity instructions and then answer the question.\nWhat problem is causing PC-A to be unable to communicate with the Internet?",
      "file": "files/ensa-cp3-q66.pka",
      "o": [
        "The static route should not reference the interface, but the outside address instead.",
        "This router should be configured to use static NAT instead of PAT.",
        "The ip nat inside source command refers to the wrong interface.",
        "The access list used in the NAT process is referencing the wrong subnet.",
        "The NAT interfaces are not correctly assigned."
      ],
      "a": [
        4
      ],
      "why": "The output of show ip nat statistics shows that the inside interface is FastEthernet0/0 but that no interface has been designated as the outside interface. This can be fixed by adding the command ip nat outside to interface Serial0/0/0."
    }
  ]
});

addEnsaExam(12, {
  "module": "Optimize, Monitor, and Troubleshoot Networks Exam",
  "title": "Optimize, Monitor, and Troubleshoot Networks Exam",
  "questions": [
    {
      "n": 1,
      "q": "What are the three layers of the switch hierarchical design model? (Choose three.)",
      "o": [
        "access",
        "data link",
        "core",
        "network access",
        "enterprise",
        "distribution"
      ],
      "a": [
        0,
        2,
        5
      ],
      "why": "The access layer is the lowest layer and it provides network access to users. The distribution layer has many functions, but it aggregates data from the access layer, provides filtering, policy control, and sets Layer 3 routing boundaries. The core layer provides high speed connectivity."
    },
    {
      "n": 2,
      "q": "A computer can access devices on the same network but cannot access devices on other networks. What is the probable cause of this problem?",
      "o": [
        "The cable is not connected properly to the NIC.",
        "The computer has an invalid IP address.",
        "The computer has an incorrect subnet mask.",
        "The computer has an invalid default gateway address."
      ],
      "a": [
        3
      ],
      "why": "The default gateway is the address of the device a host uses to access the Internet or another network. If the default gateway is missing or incorrect, that host will not be able to communicate outside the local network. Because the host can access other hosts on the local network, the network cable and the other parts of the IP configuration are working."
    },
    {
      "n": 3,
      "q": "Refer to the exhibit. A user has configured a NIC on the PC as shown but finds that the PC is unable to access the Internet. What is the problem?",
      "img": "images/ensa-cp4-q3.png",
      "alt": "Exhibit for question 3",
      "o": [
        "The preferred DNS address is incorrect.",
        "There should not be an alternate DNS server.",
        "The settings were not validated upon exit.",
        "The default gateway address is incorrect."
      ],
      "a": [
        3
      ],
      "why": "In order for a computer to communicate outside its network, it must have a valid default gateway configured.This address cannot be the same as the IP address of the computer."
    },
    {
      "n": 4,
      "q": "Match the functions to the corresponding layers.",
      "match": [
        [
          "represents the network edge",
          "access layer"
        ],
        [
          "provides network access to the user",
          "access layer"
        ],
        [
          "implements network access policy",
          "access layer"
        ],
        [
          "establishes Layer 3 routing boundaries",
          "distribution layer"
        ],
        [
          "provides high-speed backbone connectivity",
          "core layer"
        ],
        [
          "functions as an aggregator for all the campus blocks",
          "core layer"
        ]
      ],
      "why": "Options matched to the correct selection. Access layerCore layerDistribution layer\nRepresents the network edge — Provides high-speed backbone connectivity — Establishes Layer 3 routing boundaries\nProvides network access to the user — Functions as an aggregator for all the campus blocks\nImplements network access policy"
    },
    {
      "n": 5,
      "q": "Refer to the exhibit. What two types of devices are connected to R1? (Choose two.)",
      "img": "images/ensa-cp4-q5.png",
      "alt": "Exhibit for question 5",
      "o": [
        "router",
        "switch",
        "repeater",
        "hub",
        "source Route Bridge"
      ],
      "a": [
        0,
        1
      ],
      "why": "The capabilities of the devices displayed by the output show them to be a Cisco 2811 series router, Cisco 1941 series router, and a Cisco 2960 switch."
    },
    {
      "n": 6,
      "q": "Refer to the exhibit. R1 and R3 are connected to each other via the local serial 0/0/0 interface. Why are they not forming an adjacency?",
      "img": "images/ensa-cp4-q6.jpg",
      "alt": "Exhibit for question 6",
      "o": [
        "They are in different subnets.",
        "They have different routing processes.",
        "They have different router IDs.",
        "The connecting interfaces are configured as passive."
      ],
      "a": [
        0
      ],
      "why": "The routers need to be in the same subnet in order to form an adjacency. The routing processes can be different on each router. The router IDs must be different for routers that participate in the same routing domain. The interfaces are not passive."
    },
    {
      "n": 7,
      "q": "A network administrator configures a router with the command sequence:\nR1(config)# boot system tftp://c1900-universalk9-mz.SPA.152-4.M3.bin\nR1(config)# boot system rom\nWhat is the effect of the command sequence?",
      "o": [
        "On next reboot, the router will load the IOS image from ROM.",
        "The router will copy the IOS image from the TFTP server and then reboot the system.",
        "The router will load IOS from the TFTP server. If the image fails to load, it will load the IOS image from ROM.",
        "The router will search and load a valid IOS image in the sequence of flash, TFTP, and ROM."
      ],
      "a": [
        2
      ],
      "why": "The boot system command is a global configuration command that allows the user to specify the source for the Cisco IOS Software image to load. In this case, the router is configured to boot from the IOS image that is stored on the TFTP server and will use the ROMmon imagethat is located in the ROM if it fails to locate the TFTP server or fails to load a valid image from the TFTP server."
    },
    {
      "n": 8,
      "q": "Match the borderless switched network guideline description to the principle.",
      "match": [
        [
          "allows intelligent traffic load sharing by using all network resources",
          "flexibility"
        ],
        [
          "allows seamless network expansion and integrated service enablement on an on-demand basis",
          "modularity"
        ],
        [
          "facilitates understanding the role of each device at every tier, simplifies deployment, operation, management, and reduces fault domains at every tier",
          "hierarchical"
        ],
        [
          "satisfies user expectations for keeping the network always on",
          "resiliency"
        ]
      ]
    },
    {
      "n": 9,
      "q": "What is a definition of a two-tier LAN network design?",
      "o": [
        "access and core layers collapsed into one tier, and the distribution layer on a separate tier",
        "access and distribution layers collapsed into one tier, and the core layer on a separate tier",
        "distribution and core layers collapsed into one tier, and the access layer on a separate tier",
        "access, distribution, and core layers collapsed into one tier, with a separate backbone layer"
      ],
      "a": [
        2
      ],
      "why": "Maintaining three separate network tiers is not always required or cost-efficient. All network designs require an access layer, but a two-tier design can collapse the distribution and core layers into one layer to serve the needs of a small location with few users."
    },
    {
      "n": 10,
      "q": "An administrator wants to replace the configuration file on a Cisco router by loading a new configuration file from a TFTP server. What two things does the administrator need to know before performing this task? (Choose two.)",
      "o": [
        "Router IP address",
        "TFTP server IP address",
        "Name of the configuration file that is currently stored on the router",
        "Name of the configuration file that is stored on the TFTP server",
        "Configuration register value"
      ],
      "a": [
        1,
        3
      ],
      "why": "In order to identify the exact location of the desired configuration file, the IP address of the TFTP server and the name of the configuration file are essential information. Because the file is a new configuration, the name of the current configuration file is not necessary."
    },
    {
      "n": 11,
      "q": "Refer to the exhibit. Which of the three Cisco IOS images shown will load into RAM?",
      "img": "images/ensa-cp4-q11.png",
      "alt": "Exhibit for question 11",
      "o": [
        "The router selects an image depending on the value of the configuration register.",
        "The router selects the third Cisco IOS image because it is the most recent IOS image.",
        "The router selects the second Cisco IOS image because it is the smallest IOS image.",
        "The router selects an image depending on the boot system command in the configuration.",
        "The router selects the third Cisco IOS image because it contains the advipservicesk9 image."
      ],
      "a": [
        3
      ],
      "why": "When performing an upgrade or testing different IOS versions, the boot system command is used to select which image is used to boot the Cisco device."
    },
    {
      "n": 12,
      "q": "Refer to the exhibit. Why are routers R1 and R2 not able to establish an OSPF adjacency?​",
      "img": "images/ensa-cp4-q12.gif",
      "alt": "Exhibit for question 12",
      "o": [
        "The router ID values are not the same in both routers.",
        "The serial interfaces are not in the same area.",
        "The process numbers are not the same in both routers.",
        "A backbone router cannot establish an adjacency with an ABR router."
      ],
      "a": [
        1
      ],
      "why": "On router R1, the network 192.168.10.0/30 is defined in the wrong area (area 1). It has to be defined in area 0 in order to establish adjacency with router R2, which has the network 192.168.10.0/30 defined in area 0."
    },
    {
      "n": 13,
      "q": "In which step of gathering symptoms does the network engineer determine if the problem is at the core, distribution, or access layer of the network?",
      "o": [
        "Document the symptoms.",
        "Determine the symptoms.",
        "Gather information.",
        "Determine ownership.",
        "Narrow the scope."
      ],
      "a": [
        4
      ],
      "why": "In the \"narrow the scope\" step of gathering symptoms, a network engineer will determine if the network problem is at the core, distribution, or access layer of the network. Once this step is complete and the layer is identified, the network engineer can determine which pieces of equipment are the most likely cause."
    },
    {
      "n": 14,
      "q": "When is the most appropriate time to measure network operations to establish a network performance baseline?",
      "o": [
        "at random times during a 10 week period, so that abnormal traffic levels can be detected",
        "during quiet vacation periods, so that the level of non-data traffic can be determined",
        "whenever high network use is detected, so that how the network performs under stress can be monitored",
        "at the same time each day across a set period of average working days, so that typical traffic patterns can be established"
      ],
      "a": [
        3
      ],
      "why": "The purpose of establishing a network performance baseline is to provide a reference of normal or average network use to enable data traffic anomalies to be detected and then investigated. Network operations that are not average, or are not normal, cannot be used to establish a network performance baseline."
    },
    {
      "n": 15,
      "q": "What is the principle that is applied when a network technician is troubleshooting a network fault by using the divide-and-conquer method?",
      "o": [
        "Testing is performed at all layers of the OSI model until a non-functioning component is found.",
        "Once it is verified that a component in a particular layer is functioning properly, testing can then be performed on any other layer.",
        "Testing is performed at Layer 7 and at Layer 1, then at Layers 6 and 2, and so on, working towards the middle of the stack until all layers are verified as operational.",
        "Once it is verified that components in a particular layer are functioning properly, it can then be assumed that components in the layers below it are also functional."
      ],
      "a": [
        3
      ],
      "why": "The nature of the OSI and TCP/IP layered models is that upper layers are dependent on lower layers. So when troubleshooting, if a particular layer is found to be working correctly then it can be assumed that all layers below it are also functioning correctly."
    },
    {
      "n": 16,
      "q": "What are two reasons to create a network baseline? (Choose two.)",
      "o": [
        "to determine what kind of equipment to implement",
        "to evaluate security vulnerabilities in the network",
        "to identify future abnormal network behavior",
        "to design a network according to a proper model",
        "to determine if the network can deliver the required policies",
        "to select a routing protocol"
      ],
      "a": [
        2,
        4
      ],
      "why": "A network baseline is created to provide a comparison point, at the time that the network is performing optimally, to whatever changes are implemented in the infrastructure. A baseline helps to keep track of the performance, to track the traffic patterns, and to monitor network behavior."
    },
    {
      "n": 17,
      "q": "Which troubleshooting tool would a network administrator use to check the Layer 2 header of frames that are leaving a particular host?",
      "o": [
        "Protocol analyzer",
        "Baselining tool",
        "Knowledge base",
        "CiscoView"
      ],
      "a": [
        0
      ],
      "why": "A protocol analyzer such as Wireshark is capable of displaying the headers of data at any OSI Layer."
    },
    {
      "n": 18,
      "q": "Which statement describes SNMP operation?",
      "o": [
        "An NMS periodically polls the SNMP agents that are residing on managed devices by using traps to query the devices for data.",
        "A get request is used by the SNMP agent to query the device for data.",
        "An SNMP agent that resides on a managed device collects information about the device and stores that information remotely in the MIB that is located on the NMS.​",
        "A set request is used by the NMS to change configuration variables in the agent device."
      ],
      "a": [
        3
      ],
      "why": "An SNMP agent that resides on a managed device collects and stores information about the device and its operation. This information is stored by the agent locally in the MIB. An NMS periodically polls the SNMP agents that are residing on managed devices by using the get request to query the devices for data."
    },
    {
      "n": 19,
      "q": "What configuration scenario would offer the most protection to SNMP get and set messages?",
      "o": [
        "SNMP community strings",
        "SNMPv2 for in-band management with read-write community strings",
        "SNMPv3 configured with the auth security level",
        "SNMPv1 with out-of-band management in a private subnet"
      ],
      "a": [
        2
      ],
      "why": "SNMPv3 supports authentication and encryption with the auth and priv security levels. SNMPv1 and SNMPv2 do not support authentication or encryption. Using a default community string is not secure because the default string of \"public\" is well known and would allow anyone with SNMP systems to read device MIBs."
    },
    {
      "n": 20,
      "q": "What is a basic function of the Cisco Borderless Architecture access layer?",
      "o": [
        "aggregates Layer 2 broadcast domains",
        "aggregates Layer 3 routing boundaries",
        "provides access to the user",
        "provides fault isolation"
      ],
      "a": [
        2
      ],
      "why": "A function of the Cisco Borderless Architecture access layer is providing network access to the users. Layer 2 broadcast domain aggregation, Layer 3 routing boundaries aggregation, and high availability are distribution layer functions. The core layer provides fault isolation and high-speed backbone connectivity."
    },
    {
      "n": 21,
      "q": "What network design would contain the scope of disruptions on a network should a failure occur?",
      "o": [
        "the installation of only enterprise class equipment throughout the network",
        "the configuration of all access layer devices to share a single gateway",
        "the reduction in the number of redundant devices and connections in the network core",
        "the deployment of distribution layer switches in pairs and the division of access layer switch connections between them"
      ],
      "a": [
        3
      ],
      "why": "One way to contain the impact of a failure on the network is to implement redundancy. One way this is accomplished is by deploying redundant distribution layer switches and dividing the access layer switch connections between the redundant distribution layer switches. This creates what is called a switch block. Failures in a switch block are contained to that block and do not bring down the whole network."
    },
    {
      "n": 22,
      "q": "What are three functions provided by the syslog service? (Choose three.)",
      "o": [
        "to gather logging information for monitoring and troubleshooting",
        "to select the type of logging information that is captured",
        "to specify the destinations of captured messages",
        "to periodically poll agents for data",
        "to provide statistics on packets that are flowing through a Cisco device",
        "to provide traffic analysis"
      ],
      "a": [
        0,
        1,
        2
      ],
      "why": "There are three primary functions provided by the syslog service:\n- gathering logging information\n- selection of the type of information to be logged\n- selection of the destination of the logged information"
    },
    {
      "n": 23,
      "q": "Refer to the exhibit. A network engineer configured an ACL preventing Telnet and HTTP access to the HQ web server from guest users in the Branch LAN. The address of the web server is 192.168.1.10 and all guest users are assigned addresses in the 192.168.10.0/24 network. After implementing the ACL, no one can access any of the HQ servers. What is the problem?",
      "img": "images/ensa-cp4-q23.jpg",
      "alt": "Exhibit for question 23",
      "o": [
        "Inbound ACLs must be routed before they are processed.",
        "The ACL is implicitly denying access to all the servers.",
        "Named ACLs require the use of port numbers.",
        "The ACL is applied to the interface using the wrong direction."
      ],
      "a": [
        1
      ],
      "why": "Both named and numbered ACLs have an implicit deny ACE at the end of the list. This implicit deny blocks all traffic."
    },
    {
      "n": 24,
      "q": "What is the function of the MIB element as part of a network management system?",
      "o": [
        "to store data about a device",
        "to collect data from SNMP agents",
        "to change configurations on SNMP agents",
        "to send and retrieve network management information"
      ],
      "a": [
        0
      ],
      "why": "The Management Information Base (MIB) resides on a networking device and stores operational data about the device. The SNMP manager can collect information from SNMP agents. The SNMP agent provides access to the information."
    },
    {
      "n": 25,
      "q": "As the network administrator you have been asked to implement EtherChannel on the corporate network. What does this configuration consist of?",
      "o": [
        "providing redundant links that dynamically block or forward traffic",
        "grouping multiple physical ports to increase bandwidth between two switches",
        "grouping two devices to share a virtual IP address",
        "providing redundant devices to allow traffic to flow in the event of device failure"
      ],
      "a": [
        1
      ],
      "why": "EtherChannel is utilized on a network to increase speed capabilities by grouping multiple physical ports into one or more logical EtherChannel links between two switches. STP is used to provide redundant links that dynamically block or forward traffic between switches. FHRPs are used to group physical devices to provide traffic flow in the event of failure."
    },
    {
      "n": 26,
      "q": "Which characteristic would most influence a network design engineer to select a multilayer switch over a Layer 2 switch?",
      "o": [
        "ability to build a routing table",
        "ability to aggregate multiple ports for maximum data throughput",
        "ability to provide power to directly-attached devices and the switch itself",
        "ability to have multiple forwarding paths through the switched network based on VLAN number(s)"
      ],
      "a": [
        0
      ],
      "why": "Multilayer switches, also known as Layer 3 switches, can route and build a routing table. This capability is required in a multi-VLAN network and would influence the network designer to select a multilayer switch. The other options are features also available on Layer 2 switches, so they would not influence the decision to select a multilayer switch."
    },
    {
      "n": 27,
      "q": "A network designer is considering whether to implement a switch block on the company network. What is the primary advantage of deploying a switch block?",
      "o": [
        "A single core router provides all the routing between VLANs.",
        "The failure of a switch block will not impact all end users.",
        "This is a security feature that is available on all new Catalyst switches.",
        "This is network application software that prevents the failure of a single network device."
      ],
      "a": [
        1
      ],
      "why": "The configuration of a switch block provides redundancy so that the failure of a single network device generally has little or no effect on end users."
    },
    {
      "n": 28,
      "q": "Which action should be taken when planning for redundancy on a hierarchical network design?",
      "o": [
        "immediately replace a non-functioning module, service or device on a network",
        "continually purchase backup equipment for the network",
        "implement STP portfast between the switches on the network",
        "add alternate physical paths for data to traverse the network"
      ],
      "a": [
        3
      ],
      "why": "One method of implementing redundancy is path redundancy, installing alternate physical paths for data to traverse the network. Redundant links in a switched network supports high availability and can be used for load balancing, reducing congestion on the network."
    },
    {
      "n": 29,
      "q": "Refer to the exhibit. Which devices exist in the failure domain when switch S3 loses power?",
      "img": "images/ensa-cp4-q29.png",
      "alt": "Exhibit for question 29",
      "o": [
        "S4 and PC_2",
        "PC_3 and AP_2",
        "AP_2 and AP_1",
        "PC_3 and PC_2",
        "S1 and S4"
      ],
      "a": [
        1
      ],
      "why": "A failure domain is the area of a network that is impacted when a critical device such as switch S3 has a failure or experiences problems."
    },
    {
      "n": 30,
      "q": "What are two benefits of extending access layer connectivity to users through a wireless medium? (Choose two.)",
      "o": [
        "increased flexibility",
        "decreased number of critical points of failure",
        "reduced costs",
        "increased bandwidth availability",
        "increased network management options"
      ],
      "a": [
        0,
        2
      ],
      "why": "Wireless connectivity at the access layer provides increased flexibility, reduced costs, and the ability to grow and adapt to changing business requirements. Utilizing wireless routers and access points can provide an increase in the number of central points of failure. Wireless routers and access points will not provide an increase in bandwidth availability."
    },
    {
      "n": 31,
      "q": "Refer to the exhibit. A network administrator issues the show lldp neighbors command on a switch. What are two conclusions that can be drawn? (Choose two.)",
      "img": "images/ensa-cp4-q31.png",
      "alt": "Exhibit for question 31",
      "o": [
        "Dev2 is a switch.",
        "S1 has only two interfaces.",
        "Dev1 is a switch with mixed types of interfaces.",
        "Dev1 is connected to interface Fa0/5 of S1.",
        "Dev1 is connected to interface Fa0/4 of Dev2."
      ],
      "a": [
        0,
        3
      ],
      "why": "In the output from the show lldp command, under Capability, R indicates a router and B indicates a bridge (switch). Nothing indicates that Dev1 and Dev2 are connected to one another."
    },
    {
      "n": 32,
      "q": "The command ntp server 10.1.1.1 is issued on a router. What impact does this command have?",
      "o": [
        "determines which server to send system log files to",
        "identifies the server on which to store backup configurations",
        "ensures that all logging will have a time stamp associated with it",
        "synchronizes the system clock with the time source with IP address 10.1.1.1"
      ],
      "a": [
        3
      ],
      "why": "The ntp server ip-address global configuration command configures the NTP server for IOS devices."
    },
    {
      "n": 33,
      "q": "Refer to the exhibit. The network administrator enters these commands into the R1 router:\nR1# copy running-config tftp\nAddress or name of remote host [ ]?\nWhen the router prompts for an address or remote host name, what IP address should the administrator enter at the prompt?",
      "img": "images/ensa-cp4-q33.jpg",
      "alt": "Exhibit for question 33",
      "o": [
        "192.168.9.254",
        "192.168.10.1",
        "192.168.10.2",
        "192.168.11.252",
        "192.168.11.254"
      ],
      "a": [
        3
      ],
      "why": "The requested address is the address of the TFTP server. A TFTP server is an application that can run on a multitude of network devices including a router, server, or even a networked PC."
    },
    {
      "n": 34,
      "q": "Refer to the exhibit. A network administrator has configured OSPFv2 on the two Cisco routers as shown. PC1 is unable to connect to PC2. What should the administrator do first when troubleshooting the OSPFv2 implementation?",
      "img": "images/ensa-cp4-q34.png",
      "alt": "Exhibit for question 34",
      "o": [
        "Test Layer 3 connectivity between the directly connected routers.",
        "Turn off OSPFv2.",
        "Disconnect the serial link between router R1 and R2.",
        "Implement the network 192.168.255.0 0.0.0.3 area 0 command on router R1."
      ],
      "a": [
        0
      ],
      "why": "A prerequisite for OSPFv2 neighbor relationships to form between two routers is Layer 3 connectivity. A successful ping confirms that a router interface is active and may be able to form an OSPF neighbor adjacency."
    },
    {
      "n": 35,
      "q": "Voice packets are being received in a continuous stream by an IP phone, but because of network congestion the delay between each packet varies and is causing broken conversations. What term describes the cause of this condition?",
      "o": [
        "buffering",
        "latency",
        "queuing",
        "jitter"
      ],
      "a": [
        3
      ],
      "why": "Jitter is the variation in the latency or delay of received packets. When data is sent, packets are sent in a continuous stream and are spaced evenly apart. Because of network congestion, the delay between each packet can vary instead of remaining constant."
    },
    {
      "n": 36,
      "q": "What are two characteristics of voice traffic? (Choose two.)",
      "o": [
        "Dropped voice packets are not retransmitted.",
        "Voice traffic requires at least 384 kbs of bandwidth.",
        "Voice traffic consumes lots of network resources.",
        "Voice traffic is unpredictable and inconsistent.",
        "Voice traffic latency should not exceed 150 ms."
      ],
      "a": [
        0,
        4
      ],
      "why": "Voice traffic does not consume a lot of network resources, such as bandwidth. However, it is very sensitive to delay and dropped packets cannot be retransmitted. For good voice quality, the amount of latency should always be less than 150 milliseconds."
    },
    {
      "n": 37,
      "q": "Which queuing algorithm has only a single queue and treats all packets equally?",
      "o": [
        "FIFO",
        "CBWFQ",
        "WFQ",
        "LLQ"
      ],
      "a": [
        0
      ],
      "why": "FIFO queuing sends packets out an interface in the order that they had arrived and does not make a decision about packet priority. All packets are treated equally."
    },
    {
      "n": 38,
      "q": "A network administrator is deploying QoS with the ability to provide a special queue for voice traffic so that voice traffic is forwarded before network traffic in other queues. Which queuing method would be the best choice?",
      "o": [
        "FIFO",
        "WFQ",
        "CBWFQ",
        "LLQ"
      ],
      "a": [
        3
      ],
      "why": "Low latency queuing (LLQ) allows delay-sensitive data, such as voice traffic, to be defined in a strict priority queue (PQ) and to always be sent first before any packets in any other queue are forwarded."
    },
    {
      "n": 39,
      "q": "What are two characteristics of the best-effort QoS model? (Choose two.)",
      "o": [
        "It does not provide a delivery guarantee for packets.",
        "It uses a connection-oriented approach with QoS.",
        "It treats all network packets in the same way.",
        "It allows end hosts to signal their QoS needs to the network.",
        "It provides preferential treatment for voice packets."
      ],
      "a": [
        0,
        2
      ],
      "why": "The best-effort QoS model provides no guarantees and it is commonly used on the Internet. The best-effort QoS model treats all network packets in the same way."
    },
    {
      "n": 40,
      "q": "What are two approaches to prevent packet loss due to congestion on an interface? (Choose two.)",
      "o": [
        "Prevent bursts of traffic.",
        "Drop lower-priority packets.",
        "Decrease buffer space.",
        "Disable queuing mechanisms.",
        "Increase link capacity."
      ],
      "a": [
        1,
        4
      ],
      "why": "There are three approaches to prevent sensitive traffic from being dropped:\n- Increase link capacity to ease or prevent congestion.\n- Guarantee enough bandwidth and increase buffer space to accommodate bursts of traffic from fragile flows.\n- Prevent congestion by dropping lower-priority packets before congestion occurs."
    },
    {
      "n": 41,
      "q": "What is the benefit of deploying Layer 3 QoS marking across an enterprise network?",
      "o": [
        "Layer 3 marking can carry QoS information on switches that are not IP aware.",
        "Layer 3 marking can be used to carry non-IP traffic.",
        "Layer 3 marking can be carried in the 802.1Q fields.",
        "Layer 3 marking can carry the QoS information end-to-end."
      ],
      "a": [
        3
      ],
      "why": "Marking traffic at Layer 2 or Layer 3 is very important and will affect how traffic is treated in a network using QoS.\n- Layer 2 marking of frames can be performed for non-IP traffic.\n- Layer 2 marking of frames is the only QoS option available for switches that are not \"IP aware.\"\n- Layer 3 marking will carry the QoS information end-to-end."
    },
    {
      "n": 42,
      "q": "What is the function of a QoS trust boundary?",
      "o": [
        "A trust boundary identifies the location where traffic cannot be remarked.",
        "A trust boundary identifies which devices trust the marking on packets that enter a network.",
        "A trust boundary only allows traffic to enter if it has previously been marked.",
        "A trust boundary only allows traffic from trusted endpoints to enter the network."
      ],
      "a": [
        1
      ],
      "why": "Network traffic is classified and marked as close to the source device as possible. The trust boundary is the location where the QoS markings on a packet are trusted as they enter an enterprise network."
    },
    {
      "n": 43,
      "q": "Which type of network traffic cannot be managed using congestion avoidance tools?",
      "o": [
        "TCP",
        "UDP",
        "IP",
        "ICMP"
      ],
      "a": [
        1
      ],
      "why": "Queuing and compression techniques can help to reduce and prevent UDP packet loss, but there is no congestion avoidance for User Datagram Protocol (UDP) based traffic."
    },
    {
      "n": 44,
      "q": "When QoS is implemented in a converged network, which two factors can be controlled to improve network performance for real-time traffic? (Choose two.)",
      "o": [
        "link speed",
        "delay",
        "packet routing",
        "jitter",
        "packet addressing"
      ],
      "a": [
        1,
        3
      ],
      "why": "Delay is the latency between a sending and receiving device. Jitter is the variation in the delay of the received packets. Both delay and jitter need to be controlled in order to support real-time voice and video traffic."
    },
    {
      "n": 45,
      "q": "Why is QoS an important issue in a converged network that combines voice, video, and data communications?",
      "o": [
        "Data communications must be given the first priority.",
        "Data communications are sensitive to jitter.",
        "Voice and video communications are more sensitive to latency.",
        "Legacy equipment is unable to transmit voice and video without QoS."
      ],
      "a": [
        2
      ],
      "why": "Without any QoS mechanisms in place, time-sensitive packets, such as voice and video, will be dropped with the same frequency as email and web browsing traffic."
    },
    {
      "n": 46,
      "q": "A user is unable to reach the website when typing http://www.cisco.com in a web browser, but can reach the same site by typing http://72.163.4.161. What is the issue?",
      "o": [
        "Default gateway",
        "DHCP",
        "DNS",
        "TCP/IP protocol stack"
      ],
      "a": [
        2
      ],
      "why": "Domain Name Service (DNS) is used to translate a web address to an IP address. The address of the DNS server is provided via DHCP to host computers.​"
    },
    {
      "n": 47,
      "q": "What type of traffic is described as consisting of traffic that gets a lower priority if it is not mission-critical?",
      "o": [
        "data",
        "video",
        "voice"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 48,
      "q": "What type of traffic is described as predictable and smooth?",
      "o": [
        "voice",
        "video",
        "data"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 49,
      "q": "What type of traffic is described as not resilient to loss?",
      "o": [
        "video",
        "voice",
        "data"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 50,
      "q": "What type of traffic is described as being able to tolerate a certain amount of latency, jitter, and loss without any noticeable effects?",
      "o": [
        "voice",
        "video",
        "data"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 51,
      "q": "What type of traffic is described as having a high volume of data per packet?",
      "o": [
        "video",
        "data",
        "voice"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 52,
      "q": "What type of traffic is described as consisting of traffic that requires a higher priority if interactive?",
      "o": [
        "data",
        "video",
        "voice"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 53,
      "q": "What type of traffic is described as requiring latency to be no more than 150 milliseconds (ms)?",
      "o": [
        "voice",
        "data",
        "video"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 54,
      "q": "What type of traffic is described as requiring latency to be no more than 400 milliseconds (ms)?",
      "o": [
        "video",
        "data",
        "voice"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 55,
      "q": "What type of traffic is described as tending to be unpredictable, inconsistent, and bursty?",
      "o": [
        "video",
        "voice",
        "data"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 56,
      "q": "What type of traffic is described as traffic that requires at least 30 Kbps of bandwidth?",
      "o": [
        "voice",
        "video",
        "data"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 57,
      "q": "A network manager wants to add a time to log messages so that there is record of when the message was generated. What command should the administrator use on a Cisco router?",
      "o": [
        "service timestamps log datetime",
        "show cdp interface",
        "ntp server 10.10.14.9",
        "clock timezone PST -7"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 58,
      "q": "A network manager wants to add a time to log messages so that there is record of when the message was generated. What command should the administrator use on a Cisco router?",
      "o": [
        "service timestamps log datetime",
        "show cdp interface",
        "ntp server 10.10.14.9",
        "copy running-config tftp"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 59,
      "q": "A network manager wants to backup the running configuration to a file server. What command should the administrator use on a Cisco router?",
      "o": [
        "copy running-config tftp",
        "dir",
        "show file systems",
        "cd usbflash0:"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 60,
      "q": "A network manager wants lists the contents of flash. What command should the administrator use on a Cisco router?",
      "o": [
        "dir",
        "lldp enable",
        "service timestamps log datetime",
        "show file systems"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 61,
      "q": "A network manager wants to ensure that the device will ignore the startup config file during startup and bypass the required passwords. What command should the administrator use on a Cisco router?",
      "o": [
        "confreg 0x2142",
        "copy usbflash0:/R1-Config",
        "copy running-config tftp",
        "config-register 0x2102"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 62,
      "q": "A network manager wants to configure the router to load a new image from flash during bootup. What command should the administrator use on a Cisco router?",
      "o": [
        "boot system",
        "clock set 14:25:00 nov 13 2018",
        "copy tftp startup-config",
        "copy flash: tftp:"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 63,
      "q": "A network manager wants to determine the size of the Cisco IOS image file on the networking device. What command should the administrator use on a Cisco router?",
      "o": [
        "show flash:0",
        "copy flash: tftp:",
        "config-register 0x2102",
        "confreg 0x2142"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 64,
      "q": "A network manager wants to determine the size of the Cisco IOS image file on the networking device. What command should the administrator use on a Cisco router?",
      "o": [
        "show flash:0",
        "clock timezone PST -7",
        "lldp enable",
        "ntp server 10.10.14.9"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 65,
      "q": "A network manager wants to view the amount of available and free memory, the type of file system, and its permissions. What command should the administrator use on a Cisco router?",
      "o": [
        "show file systems",
        "clock timezone PST -7",
        "lldp enable",
        "ntp server 10.10.14.9"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 66,
      "q": "A network manager wants to view the amount of available and free memory, the type of file system, and its permissions. What command should the administrator use on a Cisco router?",
      "o": [
        "show file systems",
        "clock timezone PST -7",
        "copy usbflash0:/R1-Config",
        "copy running-config tftp"
      ],
      "a": [
        0
      ]
    }
  ]
});

addEnsaExam(14, {
  "module": "Emerging Network Technologies Exam",
  "title": "Emerging Network Technologies Exam",
  "questions": [
    {
      "n": 1,
      "q": "What are two functions of hypervisors? (Choose two.)",
      "o": [
        "to partition the hard drive to run virtual machines",
        "to protect the host from malware infection from the virtual machines",
        "to manage virtual machines",
        "to allocate physical system resources to virtual machines",
        "to share the antivirus software across the virtual machines"
      ],
      "a": [
        2,
        3
      ],
      "why": "The hypervisor does not protect the hosting OS from malware. Neither does it allow sharing software across virtual machines. The hard drive of the supporting computer does not need to be partitioned to run virtual machines. The hypervisor creates and manages virtual machines on a host computer and allocates physical system resources to them."
    },
    {
      "n": 2,
      "q": "Which cloud computing opportunity would provide the use of network hardware such as routers and switches for a particular company?",
      "o": [
        "browser as a service (BaaS)",
        "infrastructure as a service (IaaS)",
        "software as a service (SaaS)",
        "wireless as a service (WaaS)"
      ],
      "a": [
        1
      ],
      "why": "This item is based on information contained in the presentation.\nRouters, switches, and firewalls are infrastructure devices that can be provided in the cloud."
    },
    {
      "n": 3,
      "q": "What technology allows users to access data anywhere and at any time?",
      "o": [
        "data analytics",
        "cloud computing",
        "virtualization",
        "micromarketing"
      ],
      "a": [
        1
      ],
      "why": "Cloud computing allows organizations to eliminate the need for on-site IT equipment, maintenance, and management. Cloud computing allows organizations to expand their services or capabilities while avoiding the increased costs of energy and space."
    },
    {
      "n": 4,
      "q": "How does virtualization help with disaster recovery within a data center?",
      "o": [
        "guarantee of power",
        "support of live migration",
        "supply of consistent air flow",
        "improvement of business practices"
      ],
      "a": [
        1
      ],
      "why": "Live migration allows moving of one virtual server to another virtual server that could be in a different location that is some distance from the original data center."
    },
    {
      "n": 5,
      "q": "Which type of hypervisor would most likely be used in a data center?",
      "o": [
        "Type 1",
        "Type 2",
        "Nexus",
        "Hadoop"
      ],
      "a": [
        0
      ],
      "why": "The two type of hypervisors are Type 1 and Type 2. Type 1 hypervisors are usually used on enterprise servers. Enterprise servers rather than virtualized PCs are more likely to be in a data center."
    },
    {
      "n": 6,
      "q": "What is a difference between the functions of Cloud computing and virtualization?",
      "o": [
        "Cloud computing utilizes data center technology whereas virtualization is not used in data centers.",
        "Cloud computing requires hypervisor technology whereas virtualization is a fault tolerance technology.",
        "Cloud computing separates the application from the hardware whereas virtualization separates the OS from the underlying hardware.",
        "Cloud computing provides services on web-based access whereas virtualization provides services on data access through virtualized Internet connections."
      ],
      "a": [
        2
      ],
      "why": "Cloud computing separates the application from the hardware. Virtualization separates the OS from the underlying hardware. Virtualization is a typical component within cloud computing. Virtualization is also widely used in data centers. Although the implementation of virtualization facilitates an easy server fault tolerance setup, it is not a fault tolerance technology by design. The Internet connection from a data center or service provider needs redundant physical WAN connections to ISPs.​​"
    },
    {
      "n": 7,
      "q": "Which is a characteristic of a Type 1 hypervisor?​",
      "o": [
        "does not require management console software",
        "installed directly on a server​",
        "installed on an existing operating system​",
        "best suited for consumers and not for an enterprise environment"
      ],
      "a": [
        1
      ],
      "why": "Type 1 hypervisors are installed directly on a server and are known as \"bare metal\" solutions giving direct access to hardware resources. They also require a management console and are best suited for enterprise environments.​"
    },
    {
      "n": 8,
      "q": "What component is considered the brains of the ACI architecture and translates application policies​?",
      "o": [
        "the Nexus 9000 switch",
        "the Application Policy Infrastructure Controller",
        "the Application Network Profile endpoints",
        "the hypervisor​"
      ],
      "a": [
        1
      ],
      "why": "The ACI architecture consists of three core components: the Application Network Profile, the Application Policy Infrastructure Controller, which serves as the brains of the ACI architecture, and the Cisco Nexus 9000 switch. ​"
    },
    {
      "n": 9,
      "q": "Which two layers of the OSI model are associated with SDN network control plane functions that make forwarding decisions? (Choose two.)​",
      "o": [
        "Layer 1",
        "Layer 2",
        "Layer 3",
        "Layer 4",
        "Layer 5"
      ],
      "a": [
        1,
        2
      ],
      "why": "The SDN control plane uses the Layer 2 ARP table and the Layer 3 routing table to make decisions about forwarding traffic."
    },
    {
      "n": 10,
      "q": "What pre-populates the FIB on Cisco devices that use CEF to process packets?",
      "o": [
        "the routing table",
        "the ARP table",
        "the DSP",
        "the adjacency table"
      ],
      "a": [
        0
      ],
      "why": "CEF uses the FIB and adjacency table to make fast forwarding decisions without control plane processing. The adjacency table is pre-populated by the ARP table and the FIB is pre-populated by the routing table.​"
    },
    {
      "n": 11,
      "q": "What is a function of the data plane of a network device?",
      "o": [
        "resolving MAC addresses",
        "building the routing table",
        "forwarding traffic flows",
        "sending information to the CPU for processing"
      ],
      "a": [
        2
      ],
      "why": "Networking devices operate in two planes; the data plane and the control plane. The control plane maintains Layer 2 and Layer 3 forwarding mechanisms using the CPU. The data plane forwards traffic flows."
    },
    {
      "n": 12,
      "q": "Which technology virtualizes the network control plane and moves it to a centralized controller?​",
      "o": [
        "SDN",
        "IaaS",
        "cloud computing",
        "fog computing"
      ],
      "a": [
        0
      ],
      "why": "Networking devices operate in two planes: the data plane and the control plane. The control plane maintains Layer 2 and Layer 3 forwarding mechanisms using the CPU. The data plane forwards traffic flows. SDN virtualizes the control plane and moves it to a centralized network controller.​"
    },
    {
      "n": 13,
      "q": "Which statement describes the concept of cloud computing?",
      "o": [
        "separation of application from hardware",
        "separation of operating system from hardware",
        "separation of control plane from data plane",
        "separation of management plane from control plane"
      ],
      "a": [
        0
      ],
      "why": "Cloud computing is used to separate the application or service from hardware. Virtualization separates the operating system from the hardware."
    },
    {
      "n": 14,
      "q": "Which cloud model provides services for a specific organization or entity?",
      "o": [
        "a hybrid cloud",
        "a community cloud",
        "a public cloud",
        "a private cloud"
      ],
      "a": [
        3
      ],
      "why": "Private clouds are used to provide services and applications to a specific organization and may be set up within the private network of the organization or managed by an outside organization."
    },
    {
      "n": 15,
      "q": "What two benefits are gained when an organization adopts cloud computing and virtualization? (Choose two.)",
      "o": [
        "provides a \"pay-as-you-go\" model, allowing organizations to treat computing and storage expenses as a utility",
        "enables rapid responses to increasing data volume requirements",
        "elimination of vulnerabilities to cyber attacks",
        "distributed processing of large data sets in the size of terabytes",
        "increases the dependance on onsite IT resources"
      ],
      "a": [
        0,
        1
      ],
      "why": "Organizations can use virtualization to consolidate the number of required servers by running many virtual servers on a single physical server. Cloud computing allows organizations to scale their solutions as required and to pay only for the resources they require."
    },
    {
      "n": 16,
      "q": "Which type of Hypervisor is implemented when a user with a laptop running the Mac OS installs a Windows virtual OS instance?",
      "o": [
        "virtual machine",
        "bare metal",
        "type 1",
        "type 2"
      ],
      "a": [
        3
      ],
      "why": "Type 2 hypervisors, also know as hosted hypervisors, are installed on top of an existing operating system, such as Mac OS, Windows, or Linux."
    },
    {
      "n": 17,
      "q": "Which action takes place in the assurance element of the IBN model?",
      "o": [
        "translation of policies",
        "verification and corrective action",
        "integrity checks",
        "configuring systems"
      ],
      "a": [
        1
      ],
      "why": "The assurance element of the IBN model is concerned with end-to-end verification of network-wide behavior."
    },
    {
      "n": 18,
      "q": "A small company is considering moving many of its data center functions to the cloud. What are three advantages of this plan? (Choose three.)",
      "o": [
        "The company only needs to pay for the amount of processing and storage capacity that it uses.",
        "Cloud services are billed at a fixed fee no matter how much processing and storage are used by the company.",
        "Cloud services enable the company to own and administer its own servers and storage devices.",
        "The company can increase processing and storage capacity as needed and then decrease capacity when it is no longer needed.",
        "Single-tenant data centers can easily grow to accommodate increasing data storage requirements.",
        "The company does not need to be concerned about how to handle increasing data storage and processing demands with in-house data center equipment."
      ],
      "a": [
        0,
        3,
        5
      ],
      "why": "Cloud computing offers many advantages to the company. Since the cloud data storage and processing facilities are owned by third-parties, the company does not need to be concerned about how it will handle increasing data storage and processing demands with its own data center equipment. The company can easily increase or decrease processing power and storage capacity based on need. Also, cloud services are billed by usage, so the company does not have the costs of supporting its own expensive data center that is not always used to maximum capacity."
    },
    {
      "n": 19,
      "q": "How is the YAML data format structure different from JSON?",
      "o": [
        "It uses indentations.",
        "It uses hierarchical levels of nesting.",
        "It uses brackets and commas.",
        "It uses end tags."
      ],
      "a": [
        0
      ],
      "why": "The structure in YAML is defined by indentations rather than brackets and commas."
    },
    {
      "n": 20,
      "q": "Which scenario describes the use of a public API?",
      "o": [
        "It can be used with no restrictions.",
        "It is used only within an organization.",
        "It requires a license.",
        "It is used between a company and its business partners."
      ],
      "a": [
        0
      ],
      "why": "Public, or open, APIs have no restrictions and are available to the public. Some API providers do require a user to obtain a free key or token prior to using the API in order to control the volume of API requests received and processed."
    },
    {
      "n": 21,
      "q": "In which situation would a partner API be appropriate?",
      "o": [
        "a vacation service site interacting with hotel databases to display information from all the hotels on its web site",
        "company sales staff accessing internal sales data from their mobile devices",
        "an internet search engine allowing developers to integrate the search engine into their own software applications",
        "someone creating an account on an external app or website by using his or her social media credentials"
      ],
      "a": [
        0
      ],
      "why": "Partner API programs incorporate collaboration with other business. They facilitate communication\nand integration of software between a company and its business partners."
    },
    {
      "n": 22,
      "q": "What is the most widely used API for web services?",
      "o": [
        "REST",
        "SOAP",
        "JSON-RPC",
        "XML-RPC"
      ],
      "a": [
        0
      ],
      "why": "REST accounts for more than 80% of all API types used for web services, making it the most widely used web service API."
    },
    {
      "n": 23,
      "q": "Which RESTFul operation corresponds to the HTTP GET method?",
      "o": [
        "read",
        "update",
        "patch",
        "post"
      ],
      "a": [
        0
      ],
      "why": "RESTful operations correspond to the following HTTP methods (shown to the left with the RESTful operation on the right):\n- POST > Create\n- GET > Read\n- PUT/PATCH > Update\n- DELETE > Delete"
    },
    {
      "n": 24,
      "q": "What is REST?",
      "o": [
        "It is an architecture style for designing web service applications.",
        "It is a way to store and interchange data in a structured format.",
        "It is a human readable data structure that is used by applications for storing, transforming, and reading data.",
        "It is a protocol that allows administrators to manage nodes on an IP network."
      ],
      "a": [
        0
      ],
      "why": "REST is not a protocol or service, but rather a style of software architecture for designing web service applications."
    },
    {
      "n": 25,
      "q": "What is YAML?",
      "o": [
        "It is a web application.",
        "It is a scripting language.",
        "It is a data format and superset of JSON.",
        "It is a compiled programming language."
      ],
      "a": [
        2
      ],
      "why": "Like JSON, YAML Ain’t Markup Language (YAML) is a data format used by applications to store and transport data. YAML is considered a superset of JSON."
    },
    {
      "n": 26,
      "q": "What is a difference between the XML and HTML data formats?",
      "o": [
        "XML formats data in binary whereas HTML formats data in plain text.",
        "XML does not use predefined tags whereas HTML does use predefined tags.",
        "XML does not require indentation for each key/value pair but HTML does require indentation.",
        "XML encloses data within a pair of tags whereas HTML uses a pair of quotation makes to enclose data."
      ],
      "a": [
        1
      ],
      "why": "XML is a human readable data structure used to store, transfer, and read data by applications. Like HTML, XML uses a related set of tags to enclose data. However, unlike HTML, XML uses no predefined tags or document structure."
    },
    {
      "n": 27,
      "q": "Refer to the exhibit. Which data format is used to represent the data for network automation applications?",
      "img": "images/ensa-cp5-q27.png",
      "alt": "Exhibit for question 27",
      "o": [
        "XML",
        "JSON",
        "YAML",
        "HTML"
      ],
      "a": [
        1
      ],
      "why": "The common data formats that are used in many applications including network automation and programmability are as follows:\n- JavaScript Object Notation (JSON) - In JSON, the data known as an object is one or more key/value pairs enclosed in braces { }. Keys must be strings within double quotation marks.Keys and values are separated by a colon.\n- eXtensible Markup Language (XML) - In XML, the data is enclosed within a related set of tags <tag>data</tag>.\n- YAML Ainrsquo;t Markup Language (YAML) - In YAML, the data known as an object is one or more key value pairs. Key value pairs are separated by a colon without the use of quotation marks. YAML uses indentation to define its structure, without the use of brackets or commas."
    },
    {
      "n": 28,
      "q": "What is the function of the key contained in most RESTful APIs?",
      "o": [
        "It is the top-level object of the API query.",
        "It is used to authenticate the requesting source.",
        "It represents the main query components in the API request.",
        "It is used in the encryption of the message by an API request."
      ],
      "a": [
        1
      ],
      "why": "Many RESTful APIs, including public APIs, require a key. The key is used to identify the source of the request through authentication."
    },
    {
      "n": 29,
      "q": "Match the term to the RESTful API request http://www.mapquestapi.com/directions/v2/route?outFormat=json&key=KEY&from=San+Jose,Ca&to=Monterey,Ca component.",
      "match": [
        [
          "key",
          "key=KEY"
        ],
        [
          "format",
          "outFormat=json"
        ],
        [
          "resources",
          "directions/v2/route"
        ],
        [
          "API server",
          "http://www.mapquestapi.com"
        ],
        [
          "parameters",
          "from=San+Jose,Ca&to=Monterey,Ca"
        ],
        [
          "query",
          "outFormat=json&key=KEY&from=San+Jose,Ca&to=Monterey,Ca"
        ]
      ]
    },
    {
      "n": 30,
      "q": "Which two configuration management tools are developed using Ruby? (Choose two.)",
      "o": [
        "Chef",
        "Ansible",
        "Puppet",
        "SaltStack",
        "RESTCONF"
      ],
      "a": [
        0,
        2
      ],
      "why": "Chef and Puppet are configuration management tools developed using Ruby. Ansible and SaltStack are configuration management tools developed using Python. Ruby is typically considered a more difficult language to learn than Python. RESTCONF is a network management protocol."
    },
    {
      "n": 31,
      "q": "Which term is used to describe a set of instructions for execution by the configuration management tool Puppet?",
      "o": [
        "Pillar",
        "Manifest",
        "Playbook",
        "Cookbook"
      ],
      "a": [
        1
      ],
      "why": "The configuration management tool Puppet uses the name Manifest to describe the set of instructions to be executed."
    },
    {
      "n": 32,
      "q": "Which term is used to describe a set of instructions for execution by the configuration management tool SaltStack?",
      "o": [
        "Pillar",
        "Manifest",
        "Playbook",
        "Cookbook"
      ],
      "a": [
        0
      ],
      "why": "The configuration management tool SaltStack uses the name Pillar to describe the set of instructions to be executed."
    },
    {
      "n": 33,
      "q": "To avoid purchasing new hardware, a company wants to take advantage of idle system resources and consolidate the number of servers while allowing for multiple operating systems on a single hardware platform. What service or technology would support this requirement?",
      "o": [
        "Virtualization",
        "Cisco ACI",
        "Software defined networking",
        "Dedicated servers"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 34,
      "q": "To avoid purchasing new hardware, a company wants to take advantage of idle system resources and consolidate the number of servers while allowing for multiple operating systems on a single hardware platform. What service or technology would support this requirement?",
      "o": [
        "virtualization",
        "cloud services",
        "data center",
        "dedicated servers"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 35,
      "q": "Following a multicontinent advertising campaign for a new product, a company finds its client database and volume of orders are overloading its on-site computer systems but the company does not have any room to expand. What service or technology would support this requirement?",
      "o": [
        "cloud services",
        "data center",
        "virtualization",
        "dedicated servers"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 36,
      "q": "Because of enormous growth in web traffic, a company has planned to purchase additional servers to help handle the web traffic. What service or technology would support this requirement?",
      "o": [
        "Dedicated servers",
        "APIC-EM",
        "Cisco ACI",
        "Software defined networking"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 37,
      "q": "Because of enormous growth in web traffic, a company has planned to purchase additional servers to help handle the web traffic. What service or technology would support this requirement?",
      "o": [
        "dedicated servers",
        "data center",
        "virtualization",
        "cloud services"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 38,
      "q": "A company has recently become multinational. Employees are working remotely, in different time zones, and they need access to company services from any place at any time. What service or technology would support this requirement?",
      "o": [
        "cloud services",
        "virtualization",
        "dedicated servers",
        "data center"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 39,
      "q": "A company has recently become multinational. Employees are working remotely, in different time zones, and they need access to company services from any place at any time. What service or technology would support this requirement?",
      "o": [
        "cloud services",
        "virtualization",
        "dedicated servers",
        "Cisco ACI"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 40,
      "q": "ABCTech is investigating the use of automation for some of its products. In order to control and test these products, the programmers require Windows, Linux, and MAC OS on their computers. What service or technology would support this requirement?",
      "o": [
        "virtualization",
        "software defined networking",
        "Cisco ACI",
        "dedicated servers"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 41,
      "q": "ABCTech is investigating the use of automation for some of its products. In order to control and test these products, the programmers require Windows, Linux, and MAC OS on their computers. What service or technology would support this requirement?",
      "o": [
        "virtualization",
        "dedicated servers",
        "software defined networking",
        "data center"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 42,
      "q": "A network administrator has been tasked with creating a disaster recovery plan. As part of this plan, the administrator is looking for a backup site for all of the data on the company servers. What service or technology would support this requirement?",
      "o": [
        "data center",
        "dedicated servers",
        "software defined networking",
        "virtualization"
      ],
      "a": [
        0
      ]
    }
  ]
});

addEnsaExam(14, {
  "module": "CCNA (200-301) Certification Practice Exam",
  "title": "CCNA (200-301) Certification Practice Exam",
  "questions": [
    {
      "n": 1,
      "q": "A technician needs to add a new wireless device to a small WLAN. The WLAN is a mixture of old and newer 802.11b and 802.11g devices. What choice for the new device would provide the most interoperability for present and future growth?",
      "o": [
        "Add a new 802.11a device.",
        "Add a new 802.11b device.",
        "Add a new 802.11g device.",
        "Add a new 802.11n device."
      ],
      "a": [
        3
      ],
      "why": "802.11n devices are interoperable with all the other standards, and provide more bandwidth than the other standards. 802.11a is not interoperable with any of the other standards. 802.11b and 802.11g interoperate with each other, but do not provide the bandwidth supplied by 802.11n devices."
    },
    {
      "n": 2,
      "q": "Refer to the exhibit. Match the packets with their destination IP address to the exiting interfaces on the router.",
      "match": [
        [
          "packets with destination of 172.17.6.15",
          "FastEthernet0/0"
        ],
        [
          "packets with destination of 172.17.14.8",
          "FastEthernet0/1"
        ],
        [
          "packets with destination of 172.17.12.10",
          "FastEthernet1/0"
        ],
        [
          "packets with destination of 172.17.10.5",
          "FastEthernet1/1"
        ],
        [
          "packets with destination of 172.17.8.20",
          "Serial0/0/0"
        ]
      ]
    },
    {
      "n": 3,
      "q": "When configuring a switch for SSH access, what other command that is associated with the login local command is required to be entered on the switch?",
      "o": [
        "enable secret password",
        "password password",
        "username,secret username,secret",
        "login block-for seconds attempts number within seconds"
      ],
      "a": [
        2
      ],
      "why": "The login local command designates that the local username database is used to authenticate interfaces such as console or vty."
    },
    {
      "n": 4,
      "q": "Which feature on a Cisco router permits the forwarding of traffic for which there is no specific route?",
      "o": [
        "next-hop",
        "gateway of last resort",
        "route source",
        "outgoing interface"
      ],
      "a": [
        1
      ],
      "why": "A default static route is used as a gateway of last resort to forward unknown destination traffic to a next hop/exit interface. The next-hop or exit interface is the destination to send traffic to on a network after the traffic is matched in a router. The route source is the location a route was learned from."
    },
    {
      "n": 5,
      "q": "Refer to the exhibit. A network administrator is reviewing port and VLAN assignments on switch S2 and notices that interfaces Gi0/1 and Gi0/2 are not included in the output. Why would the interfaces be missing from the output?",
      "img": "images/ensa-cert-q5.gif",
      "alt": "Exhibit for question 5",
      "o": [
        "There is a native VLAN mismatch between the switches.",
        "There is no media connected to the interfaces.",
        "They are administratively shut down.",
        "They are configured as trunk interfaces."
      ],
      "a": [
        3
      ],
      "why": "Interfaces that are configured as trunks do not belong to a VLAN and therefore will not show in the output of the show vlan brief commands."
    },
    {
      "n": 6,
      "q": "What is the purpose of setting the native VLAN separate from data VLANs?",
      "o": [
        "The native VLAN is for carrying VLAN management traffic only.",
        "The security of management frames that are carried in the native VLAN can be enhanced.",
        "A separate VLAN should be used to carry uncommon untagged frames to avoid bandwidth contention on data VLANs.",
        "The native VLAN is for routers and switches to exchange their management information, so it should be different from data VLANs."
      ],
      "a": [
        2
      ],
      "why": "When a Cisco switch trunk port receives untagged frames (unusual in well-designed networks), it forwards these frames to the native VLAN. When the native VLAN is moved away from data VLANs, those untagged frames will not compete for bandwidth in the data VLANs. The native VLAN is not designed for carrying management traffic, but rather it is for backward compatibility with legacy LAN scenarios."
    },
    {
      "n": 7,
      "q": "A network administrator is designing an IPv4 addressing scheme and requires these subnets.\n1 subnet of 100 hosts\n2 subnets of 80 hosts\n2 subnets of 30 hosts\n4 subnets of 20 hosts\nWhich combination of subnets and masks will provide the best addressing plan for these requirements?",
      "o": [
        "9 subnets of 126 hosts with a 255.255.255.128 mask",
        "3 subnets of 126 hosts with a 255.255.255.128 mask\n6 subnets of 30 hosts with a 255.255.255.224 mask",
        "3 subnets of 126 hosts with a 255.255.255.192 mask\n6 subnets of 30 hosts with a 255.255.255.240 mask",
        "1 subnet of 126 hosts with a 255.255.255.192 mask\n2 subnets of 80 hosts with a 255.255.255.224 mask\n6 subnets of 30 hosts with a 255.255.255.240 mask"
      ],
      "a": [
        1
      ],
      "why": "IPv4 subnets that require 100 and 80 hosts are provided by creating subnets of 126 usable addresses, each of which requires 7 host bits. The resulting mask is 255.255.255.128.\nSubnets that require 30 and 20 hosts are provided by creating subnets of 30 usable addresses, each of which requires 5 host bits. The resulting mask is 255.255.255.224.\nCreating nine subnets, each consisting of 126 usable addresses, would waste large numbers of addresses in the six smaller subnets."
    },
    {
      "n": 8,
      "q": "When creating an IPv6 static route, when must a next-hop IPv6 address and an exit interface both be specified?",
      "o": [
        "when CEF is enabled",
        "when the static route is a default route",
        "when the next hop is a link-local address",
        "when the exit interface is a point-to-point interface"
      ],
      "a": [
        2
      ],
      "why": "Link-local addresses are only unique on a given link, and the same address could exist out multiple interfaces. For that reason, any time a static route specifies a link-local address as the next hop, it must also specify the exit interface. This is called a fully specified static route."
    },
    {
      "n": 9,
      "q": "If no bridge priority is configured in PVST, which criteria is considered when electing the root bridge?",
      "o": [
        "lowest IP address",
        "lowest MAC address",
        "highest IP address",
        "highest MAC address"
      ],
      "a": [
        1
      ],
      "why": "Only one switch can be the root bridge for a VLAN. The root bridge is the switch with the lowest BID. The BID is determined by priority and the MAC address. If no priority is configured then all switches use the default priority and the election of the root bridge will be based on the lowest MAC address."
    },
    {
      "n": 10,
      "q": "Which two protocols provide gateway redundancy at Layer 3? (Choose two.)",
      "o": [
        "VRRP",
        "STP",
        "PVST",
        "RSTP",
        "HSRP"
      ],
      "a": [
        0,
        4
      ],
      "why": "HSRP (Hot Standby Routing Protocol) and VRRP (Virtual Router Redundancy Protocol) are both Layer 3 redundancy protocols. Both protocols allow multiple physical routers to act as a single virtual gateway router for hosts."
    },
    {
      "n": 11,
      "q": "Refer to the exhibit. All the displayed switches are Cisco 2960 switches with the same default priority and operating at the same bandwidth. Which three ports will be STP designated ports? (Choose three.)",
      "img": "images/ensa-cert-q11.png",
      "alt": "Exhibit for question 11",
      "o": [
        "fa0/9",
        "fa0/10",
        "fa0/11",
        "fa0/13",
        "fa0/20",
        "fa0/21"
      ],
      "a": [
        1,
        3,
        5
      ],
      "why": "Given that all the switches have the same default priority and are operating at the same bandwidth, the switch with the lowest MAC address will become the root bridge. This would be SW3 and all its ports would be designated ports. SW1 has a lower MAC address than SW2 has and therefore port fa0/10 will become the designated port on that link."
    },
    {
      "n": 12,
      "q": "Refer to the exhibit. A network administrator is reviewing the configuration of switch S1. Which protocol has been implemented to group multiple physical ports into one logical link?",
      "img": "images/ensa-cert-q12.png",
      "alt": "Exhibit for question 12",
      "o": [
        "PAgP",
        "DTP",
        "LACP",
        "STP"
      ],
      "a": [
        0
      ],
      "why": "The EtherChannel protocol PAgP provides the grouping of physical interfaces and utilizes the modes of auto and desirable. The EtherChannel protocol LACP provides the grouping of physical interfaces and utilizes the modes of passive and active. DTP and STP are not utilized to group multiple physical interfaces into a single logical link."
    },
    {
      "n": 13,
      "q": "What is the most likely cause when the output of the show interface command shows that a switch interface is up but the line protocol is down?",
      "o": [
        "A cable is not attached to the interface.",
        "An incorrect default gateway has been configured.",
        "An encapsulation type mismatch exists.",
        "An incorrect cable type has been attached to the interface."
      ],
      "a": [
        2
      ],
      "why": "A status of interface up, line protocol down usually indicates a problem with encapsulation. Having no cable, or the incorrect cable, attached to an interface would result in a status where both the interface and line protocol would be down. An incorrect default gateway will affect network communications, but the interface will still be in the up state."
    },
    {
      "n": 14,
      "q": "What are two load-balancing methods in the EtherChannel technology? (Choose two.)",
      "o": [
        "combination of source port and IP to destination port and IP",
        "source IP to destination IP",
        "source port to destination port",
        "combination of source MAC and IP to destination MAC and IP",
        "source MAC to destination MAC"
      ],
      "a": [
        1,
        4
      ],
      "why": "Depending on the hardware platform, one or more load-balancing methods can be implemented. These methods include source MAC to destination MAC load balancing or source IP to destination IP load balancing, across the physical links."
    },
    {
      "n": 15,
      "q": "Refer to the exhibit. Which interface on switch S1 should be configured as a DHCP snooping trusted port to help mitigate DHCP spoofing attacks?",
      "img": "images/ensa-cert-q15.png",
      "alt": "Exhibit for question 15",
      "o": [
        "G0/23",
        "G0/1",
        "G0/24",
        "G0/22"
      ],
      "a": [
        0
      ],
      "why": "When DHCP snooping is configured, the interface that connects to the DHCP server is configured as a trusted port. Trusted ports can source DHCP requests and acknowledgments. All ports not specifically configured as trusted are considered untrusted by the switch and can only source DHCP requests."
    },
    {
      "n": 16,
      "q": "Refer to the exhibit. A network technician issues the command show vlan to verify the VLAN configuration. Based on the output, which port should be assigned with native VLAN?",
      "img": "images/ensa-cert-q16.png",
      "alt": "Exhibit for question 16",
      "o": [
        "Gig0/1",
        "Fa0/12",
        "Fa0/20",
        "Fa0/24"
      ],
      "a": [
        2
      ],
      "why": "From the output, the port F0/20 is not shown, which means it is configured as a trunk port. A native VLAN can only be assigned to a trunk port."
    },
    {
      "n": 17,
      "q": "Data is being sent from a source PC to a destination server. Which three statements correctly describe the function of TCP or UDP in this situation? (Choose three.)",
      "o": [
        "The UDP destination port number identifies the application or service on the server which will handle the data.",
        "TCP is the preferred protocol when a function requires lower network overhead.",
        "UDP segments are encapsulated within IP packets for transport across the network.",
        "The source port field identifies the running application or service that will handle data returning to the PC.",
        "The TCP source port number identifies the sending host on the network.",
        "The TCP process running on the PC randomly selects the destination port when establishing a session with the server."
      ],
      "a": [
        0,
        2,
        3
      ],
      "why": "Layer 4 port numbers identify the application or service which will handle the data. The source port number is added by the sending device and will be the destination port number when the requested information is returned. Layer 4 segments are encapsulated within IP packets. UDP, not TCP, is used when low overhead is needed. A source IP address, not a TCP source port number, identifies the sending host on the network. Destination port numbers are specific ports that a server application or service monitors for requests."
    },
    {
      "n": 18,
      "q": "Refer to the exhibit. A network administrator issues the show lldp neighbors command to display information about neighboring devices. What can be determined based on the information?",
      "img": "images/ensa-cert-q18.png",
      "alt": "Exhibit for question 18",
      "o": [
        "Device B1 is a WLAN access point.",
        "Device C1 is a switch.",
        "Device A1 is connected to the port Fa0/5 on device B1.",
        "Device C1 is connected to device B1 through the port Fa0/3."
      ],
      "a": [
        1
      ],
      "why": "In the display of show lldp neighbors command, the letter B represents a bridge. It also means a switch. The letter R represents a router. If a neighboring device is a WLAN access point, the letter W is used. Device A1 is connected to the port Fa0/1 on device B1. Device A1 is connected to the port Fa0/3 on device C1, and for that reason device C1 cannot connect to device B1 through the same port, Fa0/3."
    },
    {
      "n": 19,
      "q": "Refer to the exhibit. A network administrator needs to add an ACE to the TRAFFIC-CONTROL ACL that will deny IP traffic from the subnet 172.23.16.0/20. Which ACE will meet this requirement?",
      "img": "images/ensa-cert-q19.gif",
      "alt": "Exhibit for question 19",
      "o": [
        "15 deny 172.23.16.0 0.0.15.255",
        "5 deny 172.23.16.0 0.0.15.255",
        "30 deny 172.23.16.0 0.0.15.255",
        "5 deny 172.23.16.0 0.0.255.255"
      ],
      "a": [
        1
      ],
      "why": "The only filtering criteria specified for a standard access list is the source IPv4 address. The wild card mask is written to identify what parts of the address to match, with a 0 bit, and what parts of the address should be ignored, which a 1 bit. The router will parse the ACE entries from lowest sequence number to highest. If an ACE must be added to an existing access list, the sequence number should be specified so that the ACE is in the correct place during the ACL evaluation process."
    },
    {
      "n": 20,
      "q": "Which ACE would permit traffic from hosts only on the 192.168.8.0/22 subnet?",
      "o": [
        "permit 192.168.8.0 0.0.7.255",
        "permit 192.168.0.0 0.0.15.255",
        "permit 192.168.8.0 0.0.3.255",
        "permit 192.168.8.0 255.255.248.0"
      ],
      "a": [
        2
      ],
      "why": "The only filtering criteria specified for a standard access list is the source IPv4 address. The wild card mask is written to identify what parts of the address to match, with a 0 bit, and what parts of the address should be ignored, which a 1 bit."
    },
    {
      "n": 21,
      "q": "Refer to the exhibit. Static NAT is being configured to allow PC 1 access to the web server on the internal network. What two addresses are needed in place of A and B to complete the static NAT configuration? (Choose two.)",
      "img": "images/ensa-cert-q21.gif",
      "alt": "Exhibit for question 21",
      "o": [
        "A = 209.165.201.2",
        "A = 10.1.0.13",
        "B = 209.165.201.1",
        "B = 209.165.201.7",
        "B = 10.0.254.5"
      ],
      "a": [
        1,
        2
      ],
      "why": "Static NAT is a one-to-one mapping between an inside local address and an inside global address. By using static NAT, external devices can initiate connections to internal devices by using the inside global addresses. The NAT devices will translate the inside global address to the inside local address of the target host."
    },
    {
      "n": 22,
      "q": "What is the purpose of the overload keyword in the ip nat inside source list 1 pool NAT_POOL overload command?",
      "o": [
        "It allows many inside hosts to share one or a few inside global addresses.",
        "It allows a pool of inside global addresses to be used by internal hosts.",
        "It allows external hosts to initiate sessions with internal hosts.",
        "It allows a list of internal hosts to communicate with a specific group of external hosts."
      ],
      "a": [
        0
      ],
      "why": "Dynamic NAT uses a pool of inside global addresses that are assigned to outgoing sessions. If there are more internal hosts than public addresses in the pool, then an administrator can enable port address translation with the addition of the overload keyword. With port address translation, many internal hosts can share a single inside global address because the NAT device will track the individual sessions by Layer 4 port number."
    },
    {
      "n": 23,
      "q": "Refer to the exhibit. Which source address is being used by router R1 for packets being forwarded to the Internet?",
      "img": "images/ensa-cert-q23.gif",
      "alt": "Exhibit for question 23",
      "o": [
        "198.51.100.3",
        "209.165.202.141",
        "10.6.15.2",
        "209.165.200.225"
      ],
      "a": [
        3
      ],
      "why": "The source address for packets forwarded by the router to the Internet will be the inside global address of 209.165.200.225. This is the address that the internal addresses from the 10.6.15.0 network will be translated to by NAT."
    },
    {
      "n": 24,
      "q": "Refer to the exhibit. Packets destined to which two networks will require the router to perform a recursive lookup? (Choose two.)",
      "img": "images/ensa-cert-q24.jpg",
      "alt": "Exhibit for question 24",
      "o": [
        "10.0.0.0/8",
        "64.100.0.0/16",
        "128.107.0.0/16",
        "172.16.40.0/24",
        "192.168.1.0/24",
        "192.168.2.0/24"
      ],
      "a": [
        0,
        5
      ]
    },
    {
      "n": 25,
      "q": "Which protocol defines port-based authentication to restrict unauthorized hosts from connecting to the LAN through publicly accessible switch ports?",
      "o": [
        "802.1x",
        "RADIUS",
        "TACACS+",
        "SSH"
      ],
      "a": [
        0
      ],
      "why": "802.1x is an IEEE standard that defines port-based access control. By authenticating each client that attempts to connect to the LAN, 802.1x provides protection from unauthorized clients."
    },
    {
      "n": 26,
      "q": "Which two protocols are used to provide server-based AAA authentication? (Choose two.)",
      "o": [
        "SSH",
        "TACACS+",
        "RADIUS",
        "802.1x",
        "SNMP"
      ],
      "a": [
        1,
        2
      ],
      "why": "Server-based AAA authentication uses an external TACACS or RADIUS authentication server to maintain a username and password database. When a client establishes a connection with an AAA enabled device, the device authenticates the client by querying the authentication servers."
    },
    {
      "n": 27,
      "q": "What are two benefits of using virtualization? (Choose two.)",
      "o": [
        "The performance of a virtual machine is faster than the performance of the operating system running on physical hardware.",
        "Because all virtual operating systems are contained within a single virtual network, networking connections are simplified.",
        "The virtual machine is no longer dependent on a specific hardware platform.",
        "The operating system of the virtual machine does not require licensing when it is virtualized.",
        "Multiple virtual machines can be running simultaneously on a single physical device."
      ],
      "a": [
        2,
        4
      ],
      "why": "Virtualization provides many benefits:\n- Aggregation of multiple guest operating systems on a single device\n- Less power usage\n- Faster OS recovery\n- OS independence of hardware platform"
    },
    {
      "n": 28,
      "q": "Refer to the exhibit. Which access list configuration on router R1 will prevent traffic from the 192.168.2.0 LAN from reaching the Restricted LAN while permitting traffic from any other LAN?",
      "img": "images/ensa-cert-q28.gif",
      "alt": "Exhibit for question 28",
      "o": [
        "R1(config-std-nacl)# permit any\nR1(config-std-nacl)# deny 192.168.2.0\nR1(config)# interface G0/2\nR1(config-if)# ip access-group BLOCK_LAN2 out",
        "R1(config-std-nacl)# deny 192.168.2.0\nR1(config-std-nacl)# permit any\nR1(config)# interface G0/2\nR1(config-if)# ip access-group BLOCK_LAN2 out",
        "R1(config-std-nacl)# deny 192.168.3.0\nR1(config-std-nacl)# permit any\nR1(config)# interface G0/2\nR1(config-if)# ip access-group BLOCK_LAN2 in",
        "R1(config-std-nacl)# permit any\nR1(config-std-nacl)# deny 192.168.3.0\nR1(config)# interface G0/2\nR1(config-if)# ip access-group BLOCK-LAN2 in"
      ],
      "a": [
        1
      ],
      "why": "The correct access list syntax requires that the deny source IP address (192.168.2.0) statement come before the permit statement so that only traffic sourced from the 192.168.2.0 LAN is denied. Then the access list must be applied on interface G0/2 in the outbound direction."
    },
    {
      "n": 29,
      "q": "An IT security specialist enables port security on a switch port of a Cisco switch. What is the default violation mode in use until the switch port is configured to use a different violation mode?",
      "o": [
        "restrict",
        "disabled",
        "protect",
        "shutdown"
      ],
      "a": [
        3
      ],
      "why": "If no violation mode is specified when port security is enabled on a switch port, then the security violation mode defaults to shutdown."
    },
    {
      "n": 30,
      "q": "In FHRP terminology, what represents a set of routers that present the illusion of a single router to hosts?",
      "o": [
        "standby router",
        "virtual router",
        "forwarding router",
        "default gateway"
      ],
      "a": [
        1
      ],
      "why": "In FHRP multiple routers are configured to work together to present to hosts a single gateway router. This single gateway router is a virtual router which has a virtual IP address that is used by hosts as a default gateway."
    },
    {
      "n": 31,
      "q": "An administrator who is troubleshooting connectivity issues on a switch notices that a switch port configured for port security is in the err-disabled state. After verifying the cause of the violation, how should the administrator re-enable the port without disrupting network operation?",
      "o": [
        "Reboot the switch.",
        "Issue the shutdown command followed by the no shutdown command on the interface.",
        "Issue the no switchport port-security command, then re-enable port security.",
        "Issue the no switchport port-security violation shutdown command on the interface."
      ],
      "a": [
        1
      ],
      "why": "If an interface that has been protected with port security goes into the err-disabled state, then a violation has occurred and the administrator should investigate the cause of the violation. Once the cause is determined, the administrator can issue the shutdown command followed by the no shutdown command to enable the interface."
    },
    {
      "n": 32,
      "q": "What are two syntax rules for writing a JSON array? (Choose two.)",
      "o": [
        "Values are enclosed in square brackets.",
        "Each value in the array is separated by a comma.",
        "A semicolon separates the key and list of values.",
        "A space must separate each value in the array.",
        "The array can include only one value type."
      ],
      "a": [
        0,
        1
      ],
      "why": "A JSON array is a collection of ordered values within square brackets [ ]. The values in the array are separated by a comma. For example \"users\" : [\"bob\", \"alice\", \"eve\"]."
    },
    {
      "n": 33,
      "q": "Which type of API would be used to allow authorized salespeople of an organization access to internal sales data from their mobile devices?",
      "o": [
        "private",
        "public",
        "open",
        "partner"
      ],
      "a": [
        0
      ],
      "why": "Private, or internal, APIs are used only within an organization and are for company access to data and services for internal use."
    },
    {
      "n": 34,
      "q": "What is a characteristic of the REST API?",
      "o": [
        "most widely used API for web services",
        "considered slow, complex, and rigid",
        "evolved into what became SOAP",
        "used for exchanging XML structured information over HTTP or SMTP"
      ],
      "a": [
        0
      ],
      "why": "REST accounts for more than 80% of all API types used for web services, making it the most widely used web service API."
    },
    {
      "n": 35,
      "q": "Refer to the exhibit. In the displayed JSON data representation, which symbol should be used to replace the question mark in lines 2 and 15?",
      "img": "images/ensa-cert-q35.png",
      "alt": "Exhibit for question 35",
      "o": [
        "commas ,",
        "braces { }",
        "square brackets [ ]",
        "double quotation marks \" \""
      ],
      "a": [
        2
      ],
      "why": "In the JSON syntax, square brackets [ ] are used to enclose an array."
    },
    {
      "n": 36,
      "q": "Refer to the exhibit. What does the hyphen symbol (–) indicate in the YAML data structure?",
      "img": "images/ensa-cert-q36.png",
      "alt": "Exhibit for question 36",
      "o": [
        "a single key/value pair",
        "an element in an array",
        "a string being used for both the key and value",
        "a key/value pair that represents an IP address"
      ],
      "a": [
        1
      ],
      "why": "In YAML syntax, key value pairs are separated by a colon without the use of quotation marks and a hyphen is used to separate each element in a list or an array."
    },
    {
      "n": 37,
      "q": "What is an architectural constraint to which a true RESTful API web service must adhere?",
      "o": [
        "It operates as a cloud service.",
        "It runs as client/server model.",
        "It uses HTTPS to transport data.",
        "It must support the XML data format."
      ],
      "a": [
        1
      ],
      "why": "Conforming to the constraints of the REST architecture is generally referred to as being “RESTful”. An API can be considered “RESTful” if it has the following features:\n- Client/server - The client handles the front end and the server handles the back end.\n- Stateless - No client data is stored on the server between requests. The session state is stored on the client.\n- Cacheable - Clients can cache responses locally to improve performance."
    },
    {
      "n": 38,
      "q": "A user is reading a book from the website https://www.books-info.com/author50/book1.html#page150. Which term is used to describe the component www.books-info.com/author50/book1.html?",
      "o": [
        "URI",
        "URL",
        "URN",
        "protocol",
        "fragment"
      ],
      "a": [
        2
      ],
      "why": "In the website link https://www.books-info.com/author50/book1.html#page150, different terms are used to describe its components:\n- Protocol - https\n- Fragment - #page150\n- Uniform Resource Name (URN) - www.books-info.com/author50/book1.html\n- Uniform Resource Locator (URL) - https://www.books-info.com/author50/book1.html\n- Uniform Resource Identifier (URI) - https://www.books-info.com/author50/book1.html#page150"
    },
    {
      "n": 39,
      "q": "What are three components used in the query portion of a typical RESTful API request? (Choose three.)",
      "o": [
        "key",
        "format",
        "protocol",
        "resources",
        "API server",
        "parameters"
      ],
      "a": [
        0,
        1,
        5
      ],
      "why": "The query portion in a RESTful API request specifies the data format and information the client is requesting from the API service. Queries can include the following:\n- Format - JSON, YAML, XML, and other supported data format\n- Key - for authentication of the requesting source\n- Parameters - used to send information pertaining to the query request"
    },
    {
      "n": 40,
      "q": "Which term describes the process of managing configuration changes of network devices in an orderly fashion?",
      "o": [
        "automation",
        "provisioning",
        "orchestration",
        "version control"
      ],
      "a": [
        2
      ],
      "why": "Configuration management tools typically include automation and orchestration. Automation is automatically performing a task on a system. Arranging the automated tasks into a coordinated process or workflow is called orchestration."
    },
    {
      "n": 41,
      "q": "Which two configuration management tools are developed using Python? (Choose two.)",
      "o": [
        "Chef",
        "Ansible",
        "Puppet",
        "SaltStack",
        "NETCONF"
      ],
      "a": [
        1,
        3
      ],
      "why": "Ansible and SaltStack are configuration management tools developed using Python. Chef and Puppet are configuration management tools developed using Ruby. Ruby is typically considered a more difficult language to learn than Python. NETCONF is a network management protocol."
    },
    {
      "n": 42,
      "q": "A programmer is using Ansible as the configuration management tool. Which term is used to describe a set of instructions for execution?",
      "o": [
        "Pillar",
        "Manifest",
        "Playbook",
        "Cookbook"
      ],
      "a": [
        2
      ],
      "why": "Ansible uses the name Playbook to describe the set of instructions to be executed."
    },
    {
      "n": 43,
      "q": "Which function of the Cisco intent-based networking system (IBNS) enables network operators to express the expected networking behavior that will best support the business intent?",
      "o": [
        "activation",
        "translation",
        "assurance",
        "ACL analysis"
      ],
      "a": [
        1
      ],
      "why": "The translation feature of Cisco IBNS enables network operators to express the expected network behavior that will best support the business intent."
    },
    {
      "n": 44,
      "q": "A network administrator of a college is configuring WLAN security with WPA2 Enterprise authentication. Which server is required when deploying this type of authentication?",
      "o": [
        "AAA",
        "DHCP",
        "SNMP",
        "RADIUS"
      ],
      "a": [
        3
      ],
      "why": "WAP2 Enterprise provides stronger secure user authentication than WPA2 PSK does. Instead of using a pre-shared key for all users to access a WLAN, WPA2 Enterprise requires that users enter their own username and password credentials to be authenticated before they can access the WLAN. The RADIUS server is required for deploying WPA2 Enterprise authentication."
    },
    {
      "n": 45,
      "q": "A network administrator is configuring security for new WLANs on a Cisco 3500 series WLC. What is the default protocol used for authentication key management?",
      "o": [
        "AES",
        "802.11",
        "WPA2",
        "802.1X"
      ],
      "a": [
        3
      ],
      "why": "By default, the Cisco 3500 series WLC will create all new WLANs to use WPA2 with Advanced Encryption Standard (AES). 802.1X is the default key management protocol used for authentication traffic between the WLC and the RADIUS serve."
    },
    {
      "n": 46,
      "q": "In an OSPF network when are DR and BDR elections required?",
      "o": [
        "when all the routers in an OSPF area cannot form adjacencies",
        "when the two adjacent neighbors are in two different networks",
        "when the routers are interconnected over a common Ethernet network",
        "when the two adjacent neighbors are interconnected over a point-to-point link"
      ],
      "a": [
        2
      ],
      "why": "When the routers are interconnected over a common Ethernet network, then a designated router (DR) and a backup DR (BDR) must be elected."
    },
    {
      "n": 47,
      "q": "An employee is logging into a company account and another employee stands in such a way to see the account ID and password. Which kind of threat is this?",
      "o": [
        "adware",
        "data interception and theft",
        "identity theft",
        "spyware"
      ],
      "a": [
        2
      ],
      "why": "- Spyware and adware - types of software installed on a user device that secretly collects information about the user\n- Data interception and theft - captures private information from the network of an organization\n- Identity theft – steals the login credentials of a user in order to access private data"
    },
    {
      "n": 48,
      "q": "What is a spyware threat?",
      "o": [
        "A malicious person attacks user devices or network resources.",
        "Login credentials of a user are stolen and used to access private data.",
        "Software installed on a user device secretly collects information about the user.",
        "Private information is captured from the network of an organization."
      ],
      "a": [
        2
      ],
      "why": "A spyware threat is a type of software which is installed on a user device that secretly collects information about the user."
    },
    {
      "n": 49,
      "q": "Which security solution identifies incoming threats and blocks them from entering the corporate network?",
      "o": [
        "access control lists",
        "virtual private networks",
        "intrusion prevention systems",
        "firewall filtering"
      ],
      "a": [
        2
      ],
      "why": "Larger networks and corporate networks use antivirus, antispyware, and firewall filtering, but they also have other security methods and devices. For example, dedicated firewall systems can filter large amounts of traffic with more granularity. Access control lists filter access and control traffic forwarding based on IP addresses and applications. Intrusion prevention systems identify fast-spreading threats, such as zero-day or zero-hour attacks. Finally, virtual private networks provide secure access into an organization for remote workers."
    },
    {
      "n": 50,
      "q": "An employee who travels constantly for work needs to access the company network remotely. Which security mechanism offers a secure connection?",
      "o": [
        "access control list",
        "intrusion prevention system",
        "virtual private network",
        "dedicated firewall system"
      ],
      "a": [
        2
      ],
      "why": "A virtual private network (VPN) provides remote workers secure access into an organization."
    },
    {
      "n": 51,
      "q": "Which feature or function does an AP provide in a wireless LAN?",
      "o": [
        "An AP is easier to configure and to set up than Wi-Fi range extenders.",
        "Each AP advertises one or more SSIDs and a user can choose to connect to the closest SSID.",
        "A wireless device has to be associated to an AP in order to have access to network resources.",
        "A wireless client can connect to more than one AP at a time."
      ],
      "a": [
        2
      ],
      "why": "Although range extenders are easy to set up and configure, the best solution would be to install another wireless access point to provide dedicated wireless access to the user devices. Wireless clients use their wireless NIC to discover nearby APs advertising their SSID. Clients then attempt to associate and authenticate with an AP. After being authenticated, wireless users have access to network resources."
    },
    {
      "n": 52,
      "q": "What is a difference between autonomous APs and controller-based APs in wireless LANs?",
      "o": [
        "Controller-based APs support PAgP and LACP protocols, whereas autonomous APs do not.",
        "When wireless demands increase, controller-based APs provide a better solution than do autonomous APs.",
        "Autonomous APs are easier to configure and manage than are controller-based APs.",
        "Autonomous APs require no initial configuration, whereas the lightweight APs require an initial configuration before communicating with a WLAN controller."
      ],
      "a": [
        1
      ],
      "why": "When the wireless demands increase, more autonomous APs would be required. Each of them operates independently of the others and each one requires manual configuration and management. This would become overwhelming if many APs are needed. Controller-based APs require no initial configuration and are often called lightweight APs. Controller-based APs are useful in situations where many APs are required in the network. As more APs are added, each AP is automatically configured and managed by the WLC. The WLC does not support PaGP or LACP."
    },
    {
      "n": 53,
      "q": "A network engineer is giving a tour of the company network operations center to a college class. The engineer is trying to describe how a WAN and connectivity to the internet relate to the network infrastructure. Which statement correctly describes network infrastructure and network communication?",
      "o": [
        "A LAN connects small networks to large global networks.",
        "The internet is a worldwide collection of interconnected networks owned by an organization.",
        "LANs are used to connect WANs around the world.",
        "Communication across the internet requires application of recognized technologies and standards."
      ],
      "a": [
        3
      ],
      "why": "LAN means “local-area network”. A LAN is a network infrastructure that spans a small geographical area. LANs are used within an organization. WANs are used to connect organizations or to connect a company to the internet. The internet is a worldwide collection of interconnected networks not owned by any individual or group. Ensuring effective communication across this diverse infrastructure requires the application of consistent and commonly recognized technologies and standards."
    },
    {
      "n": 54,
      "q": "What two types of always-on internet connections are commonly used by teleworkers to communicate with a company? (Choose two.)",
      "o": [
        "DSL",
        "leased line",
        "cable",
        "Metro Ethernet",
        "cellular"
      ],
      "a": [
        0,
        2
      ],
      "why": "Remote workers typically require a connection to an ISP to access the internet. Connection options vary greatly between ISPs and geographical locations. However, popular choices include cable, DSL, wireless WANs, and mobile services. Cable and DSL are the connection options that provide a high bandwidth, high availability, and an always-on connection to the internet."
    },
    {
      "n": 55,
      "q": "How are network data transmissions calculated?",
      "o": [
        "throughput + goodput = bandwidth",
        "goodput + traffic overhead = throughput",
        "goodput + latency = bandwidth",
        "throughput + latency = goodput"
      ],
      "a": [
        1
      ],
      "why": "Bandwidth is the capacity at which a medium can carry data. Throughput is usually lower than the bandwidth because of a number of factors like type and amount of traffic. Goodput is throughput minus traffic overhead for establishing sessions, acknowledgments, encapsulation, and retransmitted bits."
    },
    {
      "n": 56,
      "q": "Two recent networking graduates from a local college have just been hired by a communication company to work on various network cabling projects throughout the state. Why would the company consider using fiber-optic cabling in long-haul networks?",
      "o": [
        "to provide backbone cabling to applications and interconnecting infrastructure devices for customers",
        "to provide always-on broadband services to customers in homes and small businesses",
        "to provide connectivity between countries or between cities",
        "to provide high capacity solutions for teleworkers"
      ],
      "a": [
        2
      ],
      "why": "Fiber-optic cabling is now being used in four types of industry: enterprise networks (backbone cabling applications and interconnecting infrastructure devices); fiber-to-the-home (always-on broadband services to homes and small businesses); long-haul networks (connecting countries to countries and cities to cities); and submarine cable networks (reliable high-speed, high-capacity solutions capable of surviving in harsh undersea environments at up to transoceanic distances)."
    },
    {
      "n": 57,
      "q": "Refer to the exhibit. A PC with the MAC address of 0800.069d.3841 attached to port Fa0/8 is sending data to a device that has the MAC address of 6400.6a5a.6821. What will the switch do first to handle the data transfer?",
      "img": "images/ensa-cert-q57.png",
      "alt": "Exhibit for question 57",
      "o": [
        "The switch will add the address 0800.069d.3841 to the MAC address table.",
        "The switch will add the address 6400.6151.6821 to the MAC address table.",
        "The switch will send the frame to port Fa0/6.",
        "The switch will flood the frame out all ports except port Fa0/8.",
        "The switch will send the frame to ports Fa0/4 and Fa0/6."
      ],
      "a": [
        0
      ],
      "why": "A switches performs two functions when it receives a frame:\n- The switch examines the source MAC address and adds it to the MAC address table if it is not already in the table.\n- The switch examines the destination MAC address. If the MAC address is in the MAC address table, the frame is sent to the appropriate port. If the MAC address is not in the MAC address table, the frame is sent to all ports that have devices attached except the port the frame came in on."
    },
    {
      "n": 58,
      "q": "A technician is reviewing a report of slowness during peak traffic periods and is looking at performance on a particular switch. What should the technician be aware of about memory buffering on a switch?",
      "o": [
        "Shared memory allows traffic received on one port to be transmitted to another port without moving the data to a different queue.",
        "The port-based memory method is more appropriate to asymmetric switching.",
        "The amount of buffer memory required by a port is dynamically allocated when port-based memory is used.",
        "If shared memory is used, a single frame can delay the transmission of all others in memory because of a busy destination port."
      ],
      "a": [
        0
      ],
      "why": "When shared memory buffering method is used, the frames in the buffer are dynamically linked to the destination port, enabling a packet to be received on one port and then transmitted on another port without moving it to a different queue. This buffering method deposits all frames into a common memory buffer shared by all switch ports, and the amount of buffer memory required by a port is dynamically allocated. In port-based memory, it is possible for a single frame to delay the transmission of all the frames in memory because of a busy destination port."
    },
    {
      "n": 59,
      "q": "A technician is troubleshooting a network device and suspects there might be a duplex mismatch. What could cause a duplex mismatch?",
      "o": [
        "auto-MDIX detection failure",
        "interconnection of unlike devices",
        "interface misconfiguration",
        "data corruption"
      ],
      "a": [
        2
      ],
      "why": "Duplex mismatches are typically caused by a misconfigured interface or, in rare instances, by a failed autonegotiation. Duplex mismatches may be difficult to troubleshoot because the communication between devices still occurs."
    },
    {
      "n": 60,
      "q": "A technician must accommodate at least 500 subnets from address 172.16.0.0/16. What is an appropriate subnet mask and corresponding number of available host IP addresses per subnet to meet the requirement?",
      "o": [
        "255.255.255.0 and 128 hosts",
        "255.255.255.192 and 126 hosts",
        "255.255.255.128 and 126 hosts",
        "255.255.255.224 and 128 hosts"
      ],
      "a": [
        2
      ],
      "why": "The network address 172.16.0.0 has a default mask of 255.255.0.0 (/16). This address has 16 bits in the network portion and 16 bits in the host portion. To have at least 500 subnets, you need to borrow 9 bits (subnets) from the host portion (2^9 = 512 subnets), leaving 7 bits to create hosts. Thus the resulting netmask is 255.255.255.128, and the number of hosts per subnet is 2^7 = 128 - 2 = 126 hosts."
    },
    {
      "n": 61,
      "q": "An instructor is reviewing student answers on a previous term exam to prepare for a lecture on IPv6. What would be a good point for the instructor to make when explaining an IPv6 GUA (global unicast address)?",
      "o": [
        "It can be configured statically or assigned dynamically on a router.",
        "It is considered a best practice to use the IPV6 GUA address of the router as the default gateway address for Windows hosts.",
        "It can only be configured statically on a host interface by using the ipv6 address command.",
        "It is routable on the IPv6 internet."
      ],
      "a": [
        3
      ],
      "why": "IPv6 GUA address can be configured statically on a router, and statically and dynamically on a host interface. It is a best practice to use the link-local address of the routers as the default gateways for hosts."
    },
    {
      "n": 62,
      "q": "A group of network technicians is discussing IPv6 multicast processes. What is a feature of one type of IPv6 multicast address that should be discussed?",
      "o": [
        "It has the prefix fe00::/8.",
        "It can be a source or a destination address.",
        "A solicited-node multicast address is similar to the all-routers multicast address.",
        "The all-nodes multicast group has the same effect as an IPv4 broadcast address."
      ],
      "a": [
        3
      ],
      "why": "IPv6 multicast addresses can only be destination addresses; they cannot be source addresses. They have the prefix ff00::/8. There are two common IPv6 assigned multicast groups: the all-nodes multicast group that has the same effect as a broadcast address in IPv4; and the all-routers multicast group that is a multicast group that all IPv6 routers join. A solicited-node multicast address is similar to the all-nodes multicast address."
    },
    {
      "n": 63,
      "q": "A network engineer has been asked to prepare a router and to ensure that it can route IPv6 packets. Which command should the network engineer ensure has been entered on the router?",
      "o": [
        "ipv6 enable",
        "ipv6 route",
        "ipv6 unicast-routing",
        "ipv6 address"
      ],
      "a": [
        2
      ],
      "why": "Depending on the version of IOS, a Cisco router may need IPv6 routing turned on. Once IPv6 is turned on, IPv6-related commands can be issued and the router configured for IPv6 routing. Use the ipv6 unicast-routing command to enable IPv6 on a router."
    },
    {
      "n": 64,
      "q": "A network administrator configures a router with the ipv6 route ::/0 Serial2/0 command. What is the purpose of this command?",
      "o": [
        "to add a dynamic route for the destination network ::/0 to the routing table",
        "to enable a router to forward packets for which there is no route in the routing table",
        "to forward packets destined for the network ::/0 to the serial 2/0 interface",
        "to forward all packets to the serial 2/0 interface"
      ],
      "a": [
        1
      ],
      "why": "The ipv6 route ::/0 command is used to create an IPv6 default route. A default route is used when a destination packet matches no other entry in the routing table and directs the packet to the internet provider or another router. S2/0, Serial2/0, or any other interface that follows the command is the interface used to send the packet outbound."
    },
    {
      "n": 65,
      "q": "Consider the following static route configured on a Cisco router:\nipv6 route 2001:db8:acad:4::/64 2001:db8:acad:3::2\nWhat remote network is specified in this route?",
      "o": [
        "2001:db8:acad:2::0/64",
        "2001:db8:acad:3::/64",
        "2001:db8:acad:4::/64",
        "2001:db8:acad:0::/64"
      ],
      "a": [
        2
      ],
      "why": "The ipv6 route command is used to configure an IPv6 static route. The first IPv6 address given is the remote network number, and the second IPv6 address within the command is the next-hop IP address of the neighbor router."
    },
    {
      "n": 66,
      "q": "A network engineer is examining Cisco router configurations across an internetwork. Consider the following routing table entry,O 10.0.4.0/24 [110/50] via 10.0.3.2, 00:24:22, Serial0/1/1,What is the administrative distance of this route?",
      "o": [
        "24",
        "50",
        "110",
        "160"
      ],
      "a": [
        2
      ],
      "why": "When a router learns about a destination network from multiple sources, the administrative distance (AD) helps the router to determine which route to put into the routing table. The lower AD number is the one placed in the routing table. The administrative distance for an OSPF route is 110."
    },
    {
      "n": 67,
      "q": "A network engineer is examining the routing table of a Cisco router. Consider the following routing table entry:\nS 10.2.2.0/30 [1/0] via 10.1.1.2, 00:00:13, Serial0/0/0\nWhat is the significance of the Serial0/0/0?",
      "o": [
        "It is the interface on the next-hop router that is directly connected to the 10.1.1.0/24 network.",
        "It is the interface R4 uses to send data that is destined for 10.2.2.0/30.",
        "It is the R4 interface through which the OSPF update was learned.",
        "It is the interface on the next-hop router that is directly connected to the 10.2.2.0/30 network."
      ],
      "a": [
        1
      ],
      "why": "A static route in the routing table is shown with an S at the beginning of the entry. If the route was entered as an IPv4 directly connected static route, then the routing table entry shows the remote network and at the end would be the interface the router uses to send data to that particular destination network."
    },
    {
      "n": 68,
      "q": "The routing table of a Cisco router has four static routes for network 10.0.0.0. Which route is the best match for a packet entering the router with a destination of 10.16.0.10?",
      "o": [
        "S 10.0.0.0/8 [1/0] via 202.16.0.2",
        "S 10.16.0.0/24 [1/0] via 202.16.0.2",
        "S 10.16.0.0/16 is directly connected, GigabitEthernet 0/0",
        "S 10.0.0.0/16 is directly connected, GigabitEthernet 0/1"
      ],
      "a": [
        1
      ],
      "why": "When a router has multiple routing choices to a destination network, the one chosen to send the packet will be the address with the longest match. 10.16.0.0/24 has more bits that match the packet being routed than the entry with a /8 or the two entries with a /16."
    },
    {
      "n": 69,
      "q": "A network engineer examining the configuration of a Cisco router sees a network entry in a routing table listed with a code O. Which kind of route is this?",
      "o": [
        "a static route",
        "a route used for the default gateway",
        "a route dynamically learned through the OSPF routing protocol",
        "a route for a network directly connected to the local router interface"
      ],
      "a": [
        2
      ],
      "why": "A routing table includes a code that describes how a router learned that particular route. Common codes seen in a routing table include the following:\n- L - An address assigned to a local interface\n- C - A directly connected network\n- S - A static route to a remote network\n- O - A route learned through the OSPF routing protocol\n- * - A route that is a candidate for a default route"
    },
    {
      "n": 70,
      "q": "When two or more routes to the same destination are learned from different routing protocols, what does a router use to choose between the routes?",
      "o": [
        "cost",
        "administrative distance",
        "hop count",
        "metric"
      ],
      "a": [
        1
      ],
      "why": "A routing protocol selects a particular route that is the best path to a remote network based on a metric calculated by the routing protocol. The RIP routing protocol uses hop count as the metric. OSPF calculates a cost value. EIGRP calculates a metric based on bandwidth and delay. The administrative distance is used to select the best route learned from different routing protocols."
    },
    {
      "n": 71,
      "q": "What is the recommended Cisco best practice for configuring an OSPF-enabled router so that each router can be easily identified when troubleshooting routing issues?",
      "o": [
        "Use the highest IP address assigned to an active interface participating in the routing process.",
        "a route dynamically learned through the OSPF routing protocol",
        "Use the highest active interface IP address that is configured on the router.",
        "Use a loopback interface configured with the highest IP address on the router."
      ],
      "a": [
        1
      ],
      "why": "A routing table includes a code that describes how a router learned that particular route. Common codes seen in a routing table include the following:\n- L - An address assigned to a local interface\n- C - A directly connected network\n- S - A static route to a remote network\n- O - A route learned through the OSPF routing protocol\n- * - A route that is a candidate for a default route"
    },
    {
      "n": 72,
      "q": "When configuring a wireless LAN, to which category does a home wireless router belong?",
      "o": [
        "autonomous AP",
        "LWAPP-protocol based",
        "controller-based AP",
        "CAPWAP-protocol based"
      ],
      "a": [
        0
      ],
      "why": "Wireless access points can be categorized as either autonomous APs or controller-based APs. Autonomous APs are standalone devices that are configured using a command line interface or a GUI from the devices. Controller-based APs require no initial configuration. The configuration and management are through a WLAN controller (WLC)."
    },
    {
      "n": 73,
      "q": "In a controller-based wireless network, the WLC device may have multiple ports connected to a switch to form a bundle that provides load-balancing and redundancy. Which protocol supports the port bundle between a Cisco WLC and a Cisco switch?",
      "o": [
        "LAG",
        "LACP",
        "PAgP",
        "CAPWAP"
      ],
      "a": [
        0
      ],
      "why": "Cisco WLCs can use multiple ports to connect to the switching infrastructure. These ports are configured as a link aggregation group (LAG) to bundle them together. LAG provides redundancy and load-balancing. However, the WLCs do not support Port Aggregation Protocol (PAgP) or Link Aggregation Control Protocol (LACP)."
    },
    {
      "n": 74,
      "q": "In a controller-based wireless network, a Cisco WLC device has four ports connected to a switch to form a bundle. This bundle will provide load-balancing and redundancy. Which two configurations must be performed on the four switch ports that connect to the WLC? (Choose two.)",
      "o": [
        "native VLAN",
        "trunking mode",
        "default VLAN",
        "LACP",
        "EtherChannel"
      ],
      "a": [
        1,
        4
      ],
      "why": "Cisco WLCs can use multiple ports to connect to the switching infrastructure. These ports are configured as a link aggregation group (LAG) to bundle them together. All the ports on the switch that are connected to the WLC need to be configured with trunking and EtherChannel on."
    },
    {
      "n": 75,
      "q": "A company deploys FlexConnect APs in the remote office and uses CAPWAP to allow a WLC in their corporate headquarters office to manage WLANs in the remote office. One day the network administrator in the remote office notices that the FlexConnect APs are operating in the standalone mode. Which two functions can these APs perform in this mode? (Choose two.)",
      "o": [
        "client authentication locally",
        "association of roaming clients",
        "re-association of roaming clients",
        "switching client data traffic locally",
        "frame translation to other protocols"
      ],
      "a": [
        0,
        3
      ],
      "why": "A routing table includes a code that describes how a router learned that particular route. Common codes seen in a routing table include the following:\n- L - An address assigned to a local interface\n- C - A directly connected network\n- S - A static route to a remote network\n- O - A route learned through the OSPF routing protocol\n- * - A route that is a candidate for a default route"
    },
    {
      "n": 76,
      "q": "A pharmaceutical company wants to contract the services of a cloud provider to store employee data and company-specific applications with strict access security. Which type of cloud would be the most appropriate for this scenario?",
      "o": [
        "public cloud",
        "private cloud",
        "hybrid cloud",
        "community cloud"
      ],
      "a": [
        1
      ],
      "why": "There are four primary types of clouds: public, private, hybrid, and community. Public clouds offer cloud-based applications and services to the general population. Private clouds offer cloud-based applications and services for a specific organization or entity, such as a government. Hybrid clouds are made up of two or more types of clouds, where each part remains a distinct object, but both are connected using a single architecture. Community clouds are used by multiple organizations that have similar needs and concerns."
    },
    {
      "n": 77,
      "q": "Two students are discussing routers and one statement that is said between them is accurate. Which statement is that?",
      "o": [
        "A directly-connected network is automatically added to the routing table of an adjacency neighbor if both routers are Cisco routers.",
        "Remote networks can only be added after they are learned by routers through dynamic routing protocols.",
        "A gateway of last resort is added to the routing table when the router boots up.",
        "A default route provides a way for packets that do not match a specific route in the routing table to be forwarded."
      ],
      "a": [
        3
      ],
      "why": "A directly connected network is added to the routing table when an interface is configured with an IP address and subnet mask (prefix length) and activated. Routers can learn about networks through static routes or dynamic routing protocols. A routing table may or may not contain a gateway of last resort."
    },
    {
      "n": 78,
      "q": "A network administrator is configuring the SNMP function on a Cisco 3500 series WLC. The task is to add an SNMP trap server to which this WLC will forward SNMP log messages. Which tab should the administrator use to add the SNMP trap server information?",
      "o": [
        "MONITOR",
        "COMMANDS",
        "CONTROLLER",
        "MANAGEMENT"
      ],
      "a": [
        3
      ],
      "why": "On the Cisco 3500 series WLC, click the MANAGEMENT tab. SNMP is listed at the top of the menu on the left. Click SNMP to expand the sub-menus, and then click Trap Receivers. Click New... to configure a new SNMP trap receiver."
    },
    {
      "n": 79,
      "q": "A network administrator is configuring a WLAN with WPA2 Enterprise on a Cisco 3500 series WLC. Client authentications will be handled by a RADIUS server. Which tab should the administrator use to add the RADIUS server information?",
      "o": [
        "WLANs",
        "WIRELESS",
        "SECURITY",
        "MANAGEMENT"
      ],
      "a": [
        2
      ],
      "why": "To configure the WLC with the RADIUS server information, click the SECURITY tab > RADIUS > Authentication. Click New... to add the RADIUS server information."
    },
    {
      "n": 80,
      "q": "Which two statements describe an Internet-based connectivity option? (Choose two.)",
      "o": [
        "ADSL2+ provides higher upload bandwidth than downstream bandwidth.",
        "In cable technology, each local subscriber has a separate direct connection to the provider headend.",
        "LTE is a newer 5G mobile access technology.",
        "When using a satellite to connect to the internet, the reception of signals can be affected by storms.",
        "VPNs provide security for teleworkers who use DSL to access the corporate network through the internet."
      ],
      "a": [
        3,
        4
      ],
      "why": "ADSL2+ provides higher downstream bandwidth to the user than upload bandwidth. In cable technology all the local subscribers share the same cable bandwidth. LTE refers to a newer and faster technology that is part of 4G technology. In satellite internet connection, trees and heavy rains can affect reception of the signals. To address security concerns, broadband services provide capabilities for using VPN connections to a network device that accepts VPN connections, which is typically located at the corporate site."
    },
    {
      "n": 81,
      "q": "In an Intent-Based Networking architecture, which two items are considered parts of an overlay fabric? (Choose two.)",
      "o": [
        "router",
        "server",
        "switch",
        "CAPWAP",
        "IPsec protocol"
      ],
      "a": [
        3,
        4
      ],
      "why": "From the perspective of Intent-Base Networking (IBN), the physical and virtual network infrastructure is a fabric. Fabric is a term used to describe an overlay that represents the logical topology used to virtually connect to devices. The overlay limits the number of devices the network administrator must program. For example, the overlay is where encapsulation protocols like IP security (IPsec) and Control and Provisioning of Wireless Access Points (CAPWAP) occur."
    },
    {
      "n": 82,
      "q": "A network administrator is using the Cisco DNA Center to monitor network health and to troubleshoot network issues. Which area should the administrator use to perform these tasks?",
      "o": [
        "POLICY",
        "PROVISION",
        "PLATFORM",
        "ASSURANCE"
      ],
      "a": [
        3
      ],
      "why": "The Cisco DNA Center has five main areas:\n- Design - Model the entire network, from sites and buildings to devices and links, both physical and virtual, across campus, branch, WAN and cloud.\n- Policy - Use policies to automate and simplify network management, reducing cost and risk while speeding rollout of new and enhanced services.\n- Provision - Provide new services to users with ease, speed, and security across your enterprise network, regardless of network size and complexity.\n- Assurance - Use proactive monitoring and insights from the network, devices, and applications to predict problems faster and ensure that policy and configuration changes achieve the business intent and the user experience you want.\n- Platform - Use APIs to integrate with the preferred IT systems to create end-to-end solutions and add support for multi-vendor devices."
    },
    {
      "n": 83,
      "q": "Refer to the exhibit. A corporate network is using NTP to synchronize the time across devices. What can be determined from the displayed output?",
      "img": "images/ensa-cert-q83.png",
      "alt": "Exhibit for question 83",
      "o": [
        "Router03 time is synchronized to a stratum 2 time server.",
        "The interface on Router03 that connects to the time sever has the IPv4 address 209.165.200.225.",
        "The time on Router03 may not be reliable because it is offset by more than 7 seconds to the time server.",
        "Router03 is a stratum 2 device that can provide NTP service to other devices in the network."
      ],
      "a": [
        3
      ],
      "why": "The show ntp status command displays that Router03 is now a stratum 2 device synchronized with the NTP server at 209.165.220.225 and can provide NTP service to other devices in the network. The clock offset is only 7.0883 milliseconds, not 7.0883 seconds."
    },
    {
      "n": 84,
      "q": "A network engineer wants to synchronize the time of a router with an NTP server at the IPv4 address 209.165.200.225. The exit interface of the router is configured with an IPv4 address of 192.168.212.11. Which global configuration command should be used to configure the NTP server as the time source for this router?",
      "o": [
        "ntp server 209.165.200.225",
        "ntp peer 209.165.200.225",
        "ntp server 192.168.212.11",
        "ntp peer 192.168.212.11"
      ],
      "a": [
        0
      ],
      "why": "The global configuration command ntp server server ip-address will set the server at that address as the time source for the router. The ntp peer command which enables a router to both update the time of another similarly configured router, and also synchronize with that router if necessary, is not appropriate in this case."
    },
    {
      "n": 85,
      "q": "When an end device requests services from a DHCPv4 server it receives a host IPv4 address and a subnet mask. Which two other IPv4 addresses are also typically provided to a DCHPv4 client? (Choose two.)",
      "o": [
        "LAN default gateway address",
        "DNS server address",
        "LAN NTP server address",
        "local HTTP web server address",
        "automatic private IPv4 address"
      ],
      "a": [
        0,
        1
      ],
      "why": "LAN NTP server and local HTTP web server addresses are not provided by DHCP. Automatic private IPv4 addresses (APIPA) are used by DHCP clients when the clients fail to connect to a DHCPv4 server."
    },
    {
      "n": 86,
      "q": "A network engineer is configuring a Cisco router as a DHCP relay. When issuing the ip helper-address command in the interface configuration mode which IPv4 address is added to the command?",
      "o": [
        "DHCPv4 server address",
        "DHCPv4 client address",
        "DHCPv4 client default gateway address",
        "DHCPv4 subnet address"
      ],
      "a": [
        0
      ],
      "why": "The IPv4 address of the remote DHCPv4 server is used in the ip helper-address interface configuration command of the router."
    },
    {
      "n": 87,
      "q": "A network engineer is examining the configuration of a router and notices that interface Gi0/0 has been configured with the ip address dhcp command. Which statement describes the IP address condition of this interface?",
      "o": [
        "The router interface is configured as a DHCPv4 client.",
        "The router is configured as a DHCPv4 server.",
        "No IP address is required for this interface to operate.",
        "The interface will use an IPv6 address instead of an IPv4 address."
      ],
      "a": [
        0
      ],
      "why": "Configuring the ip address dhcp command on a Cisco router interface will cause it to function as a DHCPv4 client and request an IPv4 address from the uplink router or service provider."
    },
    {
      "n": 88,
      "q": "What are the three categories of tools that can be used in IP networks to implement QoS? (Choose three.)",
      "o": [
        "classification and marking",
        "congestion management",
        "congestion avoidance",
        "integrated services",
        "differentiated services",
        "best effort"
      ],
      "a": [
        0,
        1,
        2
      ],
      "why": "Best effort is the default packet forwarding design and provides no QoS. Differentiated services and integrated services are models of applying QoS mechanisms. Classification and marking, congestion management, and congestion avoidance are the three categories of QoS tools that are applied to IP networks."
    },
    {
      "n": 89,
      "q": "Which is a QoS model that a network engineer would implement to ensure a source to destination quality of service standard for a specified data flow?",
      "o": [
        "integrated services",
        "differentiated services",
        "best effort",
        "class-based weighted fair queuing",
        "low latency queuing"
      ],
      "a": [
        0
      ],
      "why": "Best effort is the default packet forwarding design and provides no QoS. The differentiated services model enforces and applies QoS mechanisms on a hop-by-hop basis, not source to destination. Class-based weighted fair queuing and low latency queuing are queuing algorithms."
    },
    {
      "n": 90,
      "q": "A network engineer is configuring secure remote access to a Cisco router. Which two commands would be issued in the line configuration mode of the router to implement SSH? (Choose two.)",
      "o": [
        "login local",
        "transport input ssh",
        "crypto key generate rsa",
        "ip ssh version 2",
        "username admin secret ccna"
      ],
      "a": [
        0,
        1
      ],
      "why": "The login local command directs the router to use local authentication (a username/password pair set in global configuration). The transport input ssh command directs the router to only accept SSH connections. The commands crypto key generate rsa, ip ssh version 2, and username admin secret ccna are SSH configuration commands that are issued in the global configuration mode, not in the line configuration mode."
    },
    {
      "n": 91,
      "q": "In computer network communications which data transfer process does the application layer protocol FTP use?",
      "o": [
        "client-server",
        "peer-to-peer",
        "server message block",
        "Gnutella"
      ],
      "a": [
        0
      ],
      "why": "FTP uses a client-server process. Gnutella is a peer-to-peer protocol. Server message block is a protocol used to share structured network resources."
    },
    {
      "n": 92,
      "q": "When testing a new web server, a network administrator cannot access the home page when the server name is entered into a web browser on a PC. Pings to both the IPv4 and IPv6 addresses of the server are successful. What could be the problem?",
      "o": [
        "DNS is not resolving the server name to an IPv4 or IPv6 address.",
        "ARP is not discovering the MAC address of the server.",
        "DHCP has not assigned an IPv4 or IPv6 address to the server.",
        "An FTP client must be installed on the PC."
      ],
      "a": [
        0
      ],
      "why": "Given that pings to the IPv4 and IPv6 addresses of the server are successful then ARP and IP address assignments to both the server and the PC are working. Web services use HTTP, so an FTP client is not required on the PC."
    },
    {
      "n": 93,
      "q": "A network engineer is using SNMP manager software to monitor and manage network performance. In addition to polling network devices at regular time intervals, the engineer is configuring the devices to generate messages that inform the SNMP manager of specified events. What message type is configured on those devices that allows them to send unsolicited messages?",
      "o": [
        "trap",
        "set request",
        "get-bulk-request",
        "get-response"
      ],
      "a": [
        0
      ],
      "why": "A network device stores information for SNMP in the MIB. This information can be sent to the SNMP manager when specifically requested with a get message. Unsolicited messages that are sent when pre-configured specified events occur are trap messages."
    },
    {
      "n": 94,
      "q": "SNMP has been implemented on a network to monitor and manage devices. Which SNMP authentication process is preferred when SNMP managers communicate with SNMP agents?",
      "o": [
        "plain-text community string",
        "community string encryption",
        "username authentication",
        "MD5 or SHA authentication"
      ],
      "a": [
        3
      ],
      "why": "Plain-text community strings used by SNMPv1 and SNMPv2c provide minimal authentication. The username method available in SNMPv3 is better than community string authentication, however, using MD5 or SHA authentication in SNMPv3 is the most secure form of authentication."
    },
    {
      "n": 95,
      "q": "A network engineer is configuring a Cisco switch when this message is displayed.\n%LINK-3-UPDOWN: Interface Port-channel1, changed state to up\nWhat is the Syslog severity level of this message?",
      "o": [
        "Alert",
        "Error",
        "Notification",
        "Informational"
      ],
      "a": [
        1
      ],
      "why": "The message is Syslog severity level 3, which denotes an error condition."
    },
    {
      "n": 96,
      "q": "An administrator needs to implement a 2.4GHz WLAN that requires multiple APs. Which two are characteristics of the 2.4GHz channels? (Choose two.)",
      "o": [
        "Each channel is allotted 22 MHz bandwidth.",
        "Each channel is separated from the next channel by 20 MHz.",
        "If three adjacent APs are required, the non-overlapping channels 1, 21, and 41 are recommended.",
        "They can provide faster data transmission for wireless clients in heavily populated wireless networks than 5GHz channels.",
        "There are 11 channels for North America identified by the 802.11b standard."
      ],
      "a": [
        0,
        4
      ],
      "why": "The 2.4 GHz band is subdivided into multiple channels. Each channel is allotted 22 MHz bandwidth and is separated from the next channel by 5 MHz. If there are three adjacent APs, use channels 1, 6, and 11. The 802.11b standard identifies 11 channels for North America. 5GHz wireless can provide faster data transmission for wireless clients in heavily populated wireless networks because of the large amount of non-overlapping wireless channels."
    },
    {
      "n": 97,
      "q": "Which two 802.11 WLAN standards operate in both the 2.4 GHz and in the 5 GHz frequency bands? (Choose two.)",
      "o": [
        "802.11a",
        "802.11b",
        "802.11g",
        "802.11n",
        "802.11ac",
        "802.11ax"
      ],
      "a": [
        3,
        5
      ],
      "why": "The frequency bands allocated to 802.11 wireless LANs are: 2.4 GHz (UHF) - 802.11b/g/n/ax; and 5 GHz (SHF) - 802.11a/n/ac/ax."
    },
    {
      "n": 98,
      "q": "An administrator issues the show vlan brief command on a Cisco switch and the output shows that all ports are currently assigned to the default VLAN. What conclusion can be drawn?",
      "o": [
        "There is a security risk because the management VLAN and the native VLAN are the same.",
        "All user data traffic will be separated and secured from other users.",
        "The switch cannot be remotely managed using Telnet or SSH until a management VLAN has been created.",
        "Layer 2 control traffic is not associated with any VLAN."
      ],
      "a": [
        0
      ],
      "why": "In the show vlan brief output, if all ports are currently assigned to the default VLAN 1, then no native VLAN is explicitly assigned and no other VLANs are active. Therefore, the network is designed with the native VLAN the same as the management VLAN. This is considered a security risk. By default, all Layer 2 control traffic is associated with VLAN 1."
    },
    {
      "n": 99,
      "q": "What is a benefit of PortFast configured on a Cisco switch port?",
      "o": [
        "It allows the port to avoid a 30 second delay to access the network by immediately transitioning from disabled to forwarding state.",
        "It avoids the creation of a spanning tree loop with other directly connected switches.",
        "It minimizes the time that trunk ports must wait for spanning tree to converge.",
        "It allows a device connected to this port to access the network without waiting for STP convergence on each VLAN."
      ],
      "a": [
        3
      ],
      "why": "When a switch port is configured with PortFast, that port transitions from blocking to forwarding state immediately, bypassing the usual 802.1D STP transition states (the listening and learning states) and avoiding a 30 second delay. You can use PortFast on access ports to allow devices connected to these ports, such as DHCP clients, to access the network immediately, rather than waiting for IEEE 802.1D STP to converge on each VLAN."
    },
    {
      "n": 100,
      "q": "What defines a two-tier spine-leaf topology?",
      "o": [
        "The spine tier can be implemented with Cisco Nexus 9500 switches connected to each other and to the leaf switches.",
        "Everything is two hops from everything else.",
        "The APIC controller manipulates the data path directly.",
        "The Cisco APICs and all other devices in the network physically attach to leaf switches."
      ],
      "a": [
        3
      ],
      "why": "In this two-tier topology, everything is one hop from everything else. The leaf switches (Cisco Nexus 9300) always attach to the spines (Cisco Nexus 9500), but never to each other. Similarly, the spine switches only attach to the leaf and core switches. The Cisco APICs and all other devices in the network physically attach to leaf switches. When compared to SDN, the APIC controller does not manipulate the data path directly."
    },
    {
      "n": 101,
      "q": "What is the purpose of a First Hop Redundancy Protocol?",
      "o": [
        "to provide a list of IP addresses of devices that can assume the role of the forwarding router",
        "to provide a physical link to a new default router to replace the unreachable default gateway",
        "to provide two or more routers working together, sharing an IP and MAC address of a virtual default gateway",
        "to provide a dynamic method by which devices on a LAN can determine the address of a new default gateway"
      ],
      "a": [
        2
      ],
      "why": "One way to prevent a single point of failure at the default gateway is to implement a virtual router. FHRP implements this type of router redundancy, where multiple routers are configured to work together to present the illusion of a single router to the hosts on the LAN. By sharing an IP address and a MAC address, two or more routers can act as a single virtual router."
    },
    {
      "n": 102,
      "q": "A wireless network engineer is implementing updated wireless equipment within the company. Which statement describes a wireless security protocol?",
      "o": [
        "WPA3-Personal uses 802.1X/EAP authentication that requires the use of a 192-bit cryptographic suite.",
        "WPA2-Personal is intended for home or small office networks and uses 802.1X/EAP authentication.",
        "WPA2-Enterprise is intended for enterprise networks and users must authenticate using 802.1X standard.",
        "WPA secures the data using the Rivest Cipher 4 encryption method with a static key."
      ],
      "a": [
        2
      ],
      "why": "WPA2-Personal is intended for home or small office networks, and users authenticate using a pre-shared key. WPA2-Enterprise is intended for enterprise networks, and users must authenticate using 802.1X standard. WPA secures the data with the Temporal Key Integrity Protocol encryption algorithm. WPA3-Enterprise uses 802.1X/EAP authentication, that requires the use of a 192-bit cryptographic suite and eliminates the mixing of security protocols for previous 802.11 standards."
    },
    {
      "n": 103,
      "q": "Which statement is an accurate description of a VPN type?",
      "o": [
        "In a Clientless VPN the connection is secured using a web browser IPsec connection.",
        "In a Client-based VPN, users initiate a connection using VPN client software and the VPN gateway does the data encryption.",
        "Site-to-site VPNs are typically created and secured using SSL.",
        "In a site-to-site VPN internal hosts have no knowledge that a VPN is being used."
      ],
      "a": [
        3
      ],
      "why": "In a Clientless VPN the connection is secured using a web browser SSL connection. In a Client-based VPN users must initiate the VPN connection using the VPN client and then authenticate to the destination VPN gateway. Site-to-site VPNs are typically created and secured using IP security (IPsec)."
    },
    {
      "n": 104,
      "q": "What characterizes a floating static route?",
      "o": [
        "It provides load balancing with another static route to the same destination.",
        "It serves as a backup to an OSPF-learned route as long as it is configured with an administrative distance of 105.",
        "It is configured with a lower administrative distance than the primary router.",
        "It is a less trustworthy route than the primary route."
      ],
      "a": [
        3
      ],
      "why": "Floating static routes are static routes that are used to provide a backup path to a primary static or dynamic route in the event of a link failure. If it is created as a backup to an OSPF-learned route it can be configured with an administrative distance value higher than the OSPF administrative distance, which is 110. The administrative distance of a static route can be increased to make the route less desirable than that of another static route or a route learned through a dynamic routing protocol."
    },
    {
      "n": 105,
      "q": "What defines a host route on a Cisco router?",
      "o": [
        "A host route is designated with a C in the routing table.",
        "The link-local address is added automatically to the routing table as an IPv6 host route.",
        "A static IPv6 host route must include the interface type and the interface number of the next hop router.",
        "An IPv4 static host route configuration uses a destination IP address of a specific device and a /32 subnet mask."
      ],
      "a": [
        3
      ],
      "why": "A host route is an IPv4 address with a 32-bit mask, or an IPv6 address with a 128-bit mask. When an active interface on a router is configured with an IPv4 or IPv6 address, a local host route is automatically added to the routing table. A host route is marked with L in the output of the routing table. For IPv6 static routes, the next-hop address can be the link-local address of the adjacent router. In this case you must specify the interface type and the interface number of the local router."
    },
    {
      "n": 106,
      "q": "What characteristic describes how data or voice VLANs are configured on a network?",
      "o": [
        "A switch port that has been configured in access mode can only belong to one data VLAN at a time.",
        "Voice VLANs are configured on a trunk link between the IP phone and the switch.",
        "The switchport access vlan command must specify a VLAN currently configured in the vlan.dat file.",
        "Data and voice VLANs have a different value range for VLAN IDs."
      ],
      "a": [
        0
      ],
      "why": "A switch access port can belong to only one data VLAN at a time, but a port can also be associated to a voice VLAN. A switch access port connecting to an IP phone must support VLAN traffic for voice and data. The switchport access vlan command forces the creation of a VLAN if it does not already exist on the switch."
    },
    {
      "n": 107,
      "q": "A network administrator is considering whether PoE features are required in a specific network installation. Which option provides valid information about PoE?",
      "o": [
        "PoE allows the switch to deliver power to a device over the existing power grid.",
        "The PoE pass-through feature is only supported by the Cisco Catalyst 3560-C Series compact switch model or higher.",
        "Any switch port can be configured with IOS commands to function as a PoE port.",
        "It can be used by IP phones, allowing them to be installed anywhere that there is an Ethernet cable."
      ],
      "a": [
        3
      ],
      "why": "The Power over Ethernet (PoE) feature allows the switch to deliver power to a device over the existing Ethernet cabling. This feature can be used by IP phones and some wireless access points, allowing them to be installed anywhere that there is an Ethernet cable. The Cisco Catalyst 2960-C and 3560-C Series compact switches support the PoE pass-through feature. It allows a network administrator to power PoE devices connected to the switch, as well as the switch itself, by drawing power from certain upstream switches."
    },
    {
      "n": 108,
      "q": "A network engineer is designing a borderless switched network in a hierarchical fashion. Which guideline might cause the engineer to implement a three-tier layer model?",
      "o": [
        "Fault isolation is one of the primary purposes of the distribution layer.",
        "The core layer provides differentiated services to various classes of service applications at the edge of the network.",
        "The access layer provides aggregation of Layer 2 broadcast domains.",
        "Access layer L2 switches connect to distribution layer L3 switches, which implement routing, quality of service, and security."
      ],
      "a": [
        3
      ],
      "why": "The three-tier layer hierarchical model consists of the access, distribution, and core layers. The core layer is the network backbone and the primary purpose is to provide fault isolation and high-speed backbone connectivity. The distribution layer interfaces between the access layer and the core layer to provide functions like intelligent switching, routing, network access policy functions to access the rest of the network, and differentiated services to various classes of service applications at the edge of the network. The access layer represents the network edge, where traffic enters or exits the campus network. Traditionally, the primary function of an access layer switch is to provide network access to the user."
    },
    {
      "n": 109,
      "q": "A network engineer is designing a borderless switched network in a hierarchical fashion. Why might the engineer consider using a two-tier layer model?",
      "o": [
        "It is recommended in smaller campus locations where there are fewer users accessing the network.",
        "It consists of a collapsed layer composed of the access and the distribution layer, and a second layer composed of the core layer.",
        "The access layer in this model has different functions from the access layer in the three-tier layer model.",
        "The primary function of the collapsed layer is to provide network access to the user."
      ],
      "a": [
        0
      ],
      "why": "In smaller campus locations where there are fewer users accessing the network or in campus sites consisting of a single building, separate core and distribution layers may not be needed. In this scenario, the recommendation is the two-tier campus network design, also known as the collapsed core network design. The access layer represents the network edge, where traffic enters or exits the campus network, and it has the same functions and it has the same functions on the three-tier and two-tier layer models. Traditionally, the primary function of an access layer switch is to provide network access to the user."
    },
    {
      "n": 110,
      "q": "Students in a data networking class are reviewing materials in preparation for a quiz. Which statement describes the operation of an access control method for shared network media?",
      "o": [
        "In a contention-based multiaccess network, each node has its own time to use the medium.",
        "The controlled-based access method, used on legacy bus-topology Ethernet LANs, decided the order of each device to transmit.",
        "The CSMA/CA method attempts to avoid collisions by having each device informing others how long the media will be unavailable.",
        "In the CSMA/CD method, when two devices transmit at the same time, a collision is detected and data is resent immediately."
      ],
      "a": [
        2
      ],
      "why": "In a controlled-based multiaccess network, each node has its own time to use the medium. CSMA/CA is a contention-based access method used in wireless LANs to detect if the media is clear. CSMA/CA does not detect collisions, but attempts to avoid them by waiting before transmitting. Each device that transmits includes the time duration that it needs for the transmission. In a CSMA/CD when two devices transmit at the same time, a collision will occur. The data sent by both devices will be corrupted and will need to be resent when the media is idle. The controlled-based access method was used on Legacy ring-topology Ethernet LANs to decide the turn for the device to transmit."
    },
    {
      "n": 111,
      "q": "Which is a characteristic of EtherChannel?",
      "o": [
        "EtherChannel uses physical ports that have been upgraded to provide a faster connection.",
        "STP will not block redundant EtherChannel bundles between two switches.",
        "STP treats all interfaces in an EtherChannel bundle as a single logical link.",
        "EtherChannel configuration is applied to each physical port."
      ],
      "a": [
        2
      ],
      "why": "Because EtherChannel creates one logical link out of a number of physical ports, STP will treat the one logical link as an individual connection. When a physical port that is part of the logical link fails, the link will stay active and STP will not recalculate."
    },
    {
      "n": 112,
      "q": "PT Activity\nOpen the PT Activity. Perform the tasks in the activity instructions and then answer the question.\nWhich task has to be performed on Router 1 for it to establish an OSPF adjacency with Router 2?",
      "file": "files/ensa-cert-q112.pka",
      "o": [
        "Issue the clear ip ospf process command.",
        "Remove the passive-interface command from interface FastEthernet 0/0.",
        "Add the network 10.0.1.0 0.0.0.255 area 0 command to the OSPF process.",
        "Change the subnet mask of interface FastEthernet 0/0 to 255.255.255.0."
      ],
      "a": [
        3
      ],
      "why": "Each interface on the link connecting the OSPF routers must be in the same subnet for an adjacency to be established. The IP address subnet mask on FastEthernet interface 0/0 must be changed to 255.255.255.0. The FastEthernet interface 0/0 is not passive. The 10.0.1.0/24 network is only connected to Router2 so should not be advertised by Router1. The clear ip ospf process command will start the OPSF process on Router1 but will not cause an adjacency to be established if the subnet mask mismatch on the connecting interfaces still exists."
    },
    {
      "n": 113,
      "q": "Match the FHRP protocols to the appropriate description.",
      "match": [
        [
          "a Cisco proprietary FHRP that provides load sharing in addition to redundancy",
          "GLBP"
        ],
        [
          "a Cisco proprietary FHRP that provides redundancy through use of an active device and standby device",
          "HSRP"
        ],
        [
          "an open standard FHRP that provides redundancy through use of a virtual routers master and one or more backups",
          "VRRP"
        ]
      ]
    },
    {
      "n": 114,
      "q": "Match the STP port state with the appropriate description.",
      "match": [
        [
          "The port does not participate in spanning tree and does not forward frames.",
          "disabled"
        ],
        [
          "The port receives BPDU frames but does not forward frames.",
          "blocking"
        ],
        [
          "The port prepares to participate in frame forwarding and begins to populate the MAC address table.",
          "learning"
        ]
      ]
    },
    {
      "n": 115,
      "q": "What action takes place when a frame entering a switch has a unicast destination MAC address appearing in the MAC address table?",
      "o": [
        "The switch forwards the frame out of the specified port.",
        "The switch replaces the old entry and uses the more current port.",
        "The switch will forward the frame out all ports except the incoming port.",
        "The switch purges the entire MAC address table."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 116,
      "q": "What action takes place when the source MAC address of a frame entering a switch appears in the MAC address table associated with a different port?",
      "o": [
        "The switch replaces the old entry and uses the more current port.",
        "The switch updates the refresh timer for the entry.",
        "The switch forwards the frame out of the specified port.",
        "The switch purges the entire MAC address table."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 117,
      "q": "What action takes place when the source MAC address of a frame entering a switch appears in the MAC address table associated with a different port?",
      "o": [
        "The switch replaces the old entry and uses the more current port.",
        "The switch updates the refresh timer for the entry.",
        "The switch will forward the frame out all ports except the incoming port.",
        "The switch resets the refresh timer on all MAC address table entries."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 118,
      "q": "What action takes place when a frame entering a switch has a unicast destination MAC address that is not in the MAC address table?",
      "o": [
        "The switch will forward the frame out all ports except the incoming port.",
        "The switch replaces the old entry and uses the more current port.",
        "The switch forwards the frame out of the specified port.",
        "The switch resets the refresh timer on all MAC address table entries."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 119,
      "q": "What action takes place when the source MAC address of a frame entering a switch is not in the MAC address table?",
      "o": [
        "The switch adds the MAC address and incoming port number to the table.",
        "The switch updates the refresh timer for the entry.",
        "The switch replaces the old entry and uses the more current port.",
        "The switch adds a MAC address table entry for the destination MAC address and the egress port."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 120,
      "q": "What action takes place when a frame entering a switch has a broadcast destination MAC address?",
      "o": [
        "The switch will forward the frame out all ports except the incoming port.",
        "The switch forwards the frame out of the specified port.",
        "The switch replaces the old entry and uses the more current port.",
        "The switch adds a MAC address table entry mapping for the destination MAC address and the ingress port."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 121,
      "q": "What action takes place when a frame entering a switch has a broadcast destination MAC address?",
      "o": [
        "The switch will forward the frame out all ports except the incoming port.",
        "The switch adds the MAC address and incoming port number to the table.",
        "The switch updates the refresh timer for the entry.",
        "The switch adds a MAC address table entry for the destination MAC address and the egress port."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 122,
      "q": "What action takes place when the source MAC address of a frame entering a switch is in the MAC address table?",
      "o": [
        "The switch updates the refresh timer for the entry.",
        "The switch replaces the old entry and uses the more current port.",
        "The switch forwards the frame out of the specified port.",
        "The switch adds a MAC address table entry for the destination MAC address and the egress port."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 123,
      "q": "What action takes place when the source MAC address of a frame entering a switch is in the MAC address table?",
      "o": [
        "The switch updates the refresh timer for the entry.",
        "The switch adds the MAC address and incoming port number to the table.",
        "The switch replaces the old entry and uses the more current port.",
        "The switch adds a MAC address table entry for the destination MAC address and the egress port."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 124,
      "q": "What action takes place when a frame entering a switch has a multicast destination MAC address?",
      "o": [
        "The switch will forward the frame out all ports except the incoming port.",
        "The switch forwards the frame out of the specified port.",
        "The switch replaces the old entry and uses the more current port.",
        "The switch adds a MAC address table entry mapping for the destination MAC address and the ingress port."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 125,
      "q": "Which LAN attack involves the sending of a double-tagged 802.1Q frame to the switch?",
      "o": [
        "VLAN double-tagging attack",
        "DHCP starvation attack",
        "DHCP spoofing attack",
        "VLAN hopping attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 126,
      "q": "Which LAN attack enables traffic from one VLAN to be seen by another VLAN without the aid of a router?",
      "o": [
        "VLAN hopping attack",
        "VLAN double-tagging attack",
        "DHCP starvation attack",
        "DHCP spoofing attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 127,
      "q": "Which LAN attack enables traffic from one VLAN to be seen by another VLAN without the aid of a router?",
      "o": [
        "VLAN hopping attack",
        "DHCP spoofing attack",
        "ARP attack",
        "DHCP starvation attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 128,
      "q": "Which LAN attack involves a rogue server connected to the network providing false IP configuration parameters to legitimate clients?",
      "o": [
        "DHCP starvation attack",
        "DHCP spoofing attack",
        "ARP attack",
        "VLAN double-tagging attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 129,
      "q": "Which LAN attack involves a rogue server connected to the network providing false IP configuration parameters to legitimate clients?",
      "o": [
        "DHCP starvation attack",
        "STP attack",
        "address spoofing attack",
        "ARP attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 130,
      "q": "Which LAN attack spoofs the root bridge to change the topology of a network?",
      "o": [
        "address spoofing attack",
        "STP attack",
        "ARP attack",
        "DHCP spoofing attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 131,
      "q": "Which LAN attack spoofs the root bridge to change the topology of a network?",
      "o": [
        "address spoofing attack",
        "DHCP spoofing attack",
        "ARP attack",
        "DHCP starvation attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 132,
      "q": "Which LAN attack involves sending unsolicited ARP replies, with the MAC Address of the threat actor and the IP address of the default gateway, to other hosts on a subnet?",
      "o": [
        "ARP attack",
        "DHCP spoofing attack",
        "address spoofing attack",
        "DHCP starvation attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 133,
      "q": "Which LAN attack allows for identification of connected Cisco devices which are sending unencrypted broadcasts?",
      "o": [
        "CDP reconnaissance",
        "STP attack",
        "address spoofing attack",
        "ARP attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 134,
      "q": "Which LAN attack prevents hosts from obtaining dynamically assigned IP addresses?",
      "o": [
        "DHCP starvation attack",
        "VLAN double-tagging attack",
        "DHCP spoofing attack",
        "ARP attack"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 135,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, the next-hop address can be ......",
      "o": [
        "an IPv6 link-local address on the adjacent router.",
        "the interface type and interface number.",
        "the \"show ipv6 route static\" command.",
        "a destination host route with a /128 prefix."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 136,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, and traffic is to be directed to one specific server, the static route requires ......",
      "o": [
        "a destination host route with a /128 prefix.",
        "an administrative distance of 2.",
        "the \"show ipv6 route static\" command.",
        "the next-hop address of two different adjacent routers."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 137,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, and traffic is to be directed to one specific server, the static route requires ......",
      "o": [
        "a destination host route with a /128 prefix.",
        "an administrative distance of 2.",
        "a directly connected multiaccess network.",
        "the \"ipv6 unicast-routing\" command."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 138,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, a fully-specified configuration should be used with ......",
      "o": [
        "a directly connected multiaccess network.",
        "the \"ipv6 unicast-routing\" command.",
        "the next-hop address of two different adjacent routers.",
        "an administrative distance of 2."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 139,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, a fully-specified configuration should be used with ......",
      "o": [
        "a directly connected multiaccess network.",
        "the \"ipv6 unicast-routing\" command.",
        "the next-hop address of two different adjacent routers.",
        "a destination host route with a /128 prefix."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 140,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, it is possible that the same IPv6 link-local address is used for ......",
      "o": [
        "the next-hop address of two different adjacent routers.",
        "an administrative distance of 2.",
        "the \"ipv6 unicast-routing\" command.",
        "a destination host route with a /128 prefix."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 141,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, as a default route, the destination network is ......",
      "o": [
        "::/0.",
        "a directly connected multiaccess network.",
        "the \"ipv6 unicast-routing\" command.",
        "the next-hop address of two different adjacent routers."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 142,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, and traffic is to be directed to one specific server, the static route requires ......",
      "o": [
        "a destination host route with a /128 prefix.",
        "the interface type and interface number.",
        "the \"show ipv6 route static\" command.",
        "an administrative distance of 2."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 143,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, the use of a link-local address as a next-hop address requires entering ......",
      "o": [
        "the interface type and interface number.",
        "the \"show ipv6 route static\" command.",
        "a destination host route with a /128 prefix.",
        "an administrative distance of 2."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 144,
      "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, the use of a link-local address as a next-hop address requires entering ......",
      "o": [
        "the interface type and interface number.",
        "the \"show ipv6 route static\" command.",
        "the next-hop address of two different adjacent routers.",
        "the \"ipv6 unicast-routing\" command."
      ],
      "a": [
        0
      ]
    },
    {
      "n": 145,
      "q": "What term describes holding packets in memory until resources become available to transmit them?",
      "o": [
        "queuing",
        "playout delay",
        "queuing delay",
        "weighted fair queuing (WFQ)",
        "low latency queuing (LLQ)"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 146,
      "q": "What term describes a default queuing method where packets are sent out of an interface in the order in which they arrive?",
      "o": [
        "first-in, first-out (FIFO)",
        "weighted fair queuing (WFQ)",
        "class-based weighted fair queuing (CBWFQ)",
        "queuing delay",
        "jitter"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 147,
      "q": "What term describes a default queuing method where packets are sent out of an interface in the order in which they arrive?",
      "o": [
        "first-in, first-out (FIFO)",
        "weighted fair queuing (WFQ)",
        "low latency queuing (LLQ)",
        "traffic shaping",
        "weighted random early detection (WRED)"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 148,
      "q": "What term describes a process where a router simply discards any packet that arrives at the end of a queue that has completely used up its packet-holding resources?",
      "o": [
        "tail drop",
        "weighted random early detection (WRED)",
        "traffic shaping",
        "low latency queuing (LLQ)",
        "weighted fair queuing (WFQ)"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 149,
      "q": "What term describes a process where a router simply discards any packet that arrives at the end of a queue that has completely used up its packet-holding resources?",
      "o": [
        "tail drop",
        "weighted fair queuing (WFQ)",
        "low latency queuing (LLQ)",
        "playout delay",
        "queuing delay"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 150,
      "q": "What term describes allowing delay-sensitive packets such as voice to be sent before packets in other queues based on strict priority queuing (PQ)?",
      "o": [
        "low latency queuing (LLQ)",
        "weighted fair queuing (WFQ)",
        "class-based weighted fair queuing (CBWFQ)",
        "tail drop",
        "playout delay"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 151,
      "q": "What term describes allowing delay-sensitive packets such as voice to be sent before packets in other queues based on strict priority queuing (PQ)?",
      "o": [
        "low latency queuing (LLQ)",
        "weighted fair queuing (WFQ)",
        "class-based weighted fair queuing (CBWFQ)",
        "traffic marking",
        "policing"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 152,
      "q": "What term describes adding a value to the packet header, as close to the source as possible, so that the packet matches a defined policy?",
      "o": [
        "traffic marking",
        "policing",
        "traffic shaping",
        "weighted random early detection (WRED)",
        "tail drop"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 153,
      "q": "What term describes adding a value to the packet header, as close to the source as possible, so that the packet matches a defined policy?",
      "o": [
        "traffic marking",
        "policing",
        "tail drop",
        "low latency queuing (LLQ)",
        "weighted fair queuing (WFQ)"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 154,
      "q": "What term describes a process where a router simply discards any packet that arrives at the end of a queue that has completely used up its packet-holding resources?",
      "o": [
        "tail drop",
        "bandwidth",
        "congestion",
        "latency",
        "jitter"
      ],
      "a": [
        0
      ]
    }
  ]
});

addEnsaExam(14, {
  "module": "ENSA Practice Final Exam",
  "title": "ENSA Practice Final Exam",
  "questions": [
    {
      "n": 1,
      "q": "If a router has two interfaces and is routing both IPv4 and IPv6 traffic, how many ACLs could be created and applied to it?",
      "o": [
        "4",
        "6",
        "8",
        "12",
        "16"
      ],
      "a": [
        2
      ],
      "why": "In calculating how many ACLs can be configured, use the rule of \"three Ps\": one ACL per protocol, per direction, per interface. In this case, 2 interfaces x 2 protocols x 2 directions yields 8 possible ACLs."
    },
    {
      "n": 2,
      "q": "Which three statements are generally considered to be best practices in the placement of ACLs? (Choose three.)",
      "o": [
        "Place standard ACLs close to the source IP address of the traffic.",
        "Place extended ACLs close to the destination IP address of the traffic.",
        "Filter unwanted traffic before it travels onto a low-bandwidth link.",
        "Place extended ACLs close to the source IP address of the traffic.",
        "Place standard ACLs close to the destination IP address of the traffic.",
        "For every inbound ACL placed on an interface, there should be a matching outbound ACL."
      ],
      "a": [
        2,
        3,
        4
      ],
      "why": "Extended ACLs should be placed as close as possible to the source IP address, so that traffic that needs to be filtered does not cross the network and use network resources. Because standard ACLs do not specify a destination address, they should be placed as close to the destination as possible. Placing a standard ACL close to the source may have the effect of filtering all traffic, and limiting services to other hosts. Filtering unwanted traffic before it enters low-bandwidth links preserves bandwidth and supports network functionality. Decisions on placing ACLs inbound or outbound are dependent on the requirements to be met."
    },
    {
      "n": 3,
      "q": "An administrator has configured an access list on R1 to allow SSH administrative access from host 172.16.1.100. Which command correctly applies the ACL?",
      "o": [
        "R1(config-if)# ip access-group 1 in",
        "R1(config-if)# ip access-group 1 out",
        "R1(config-line)# access-class 1 in",
        "R1(config-line)# access-class 1 out"
      ],
      "a": [
        2
      ],
      "why": "Administrative access over SSH to the router is through the vty lines. Therefore, the ACL must be applied to those lines in the inbound direction. This is accomplished by entering line configuration mode and issuing the access-class command."
    },
    {
      "n": 4,
      "q": "Refer to the exhibit. The network administrator that has the IP address of 10.0.70.23/25 needs to have access to the corporate FTP server (10.0.54.5/28). The FTP server is also a web server that is accessible to all internal employees on networks within the 10.x.x.x address. No other traffic should be allowed to this server. Which extended ACL would be used to filter this traffic, and how would this ACL be applied? (Choose two.)",
      "img": "images/ensa-pf-q4.png",
      "alt": "Exhibit for question 4",
      "o": [
        "access-list 105 permit ip host 10.0.70.23 host 10.0.54.5\naccess-list 105 permit tcp any host 10.0.54.5 eq www\naccess-list 105 permit ip any any",
        "access-list 105 permit tcp host 10.0.54.5 any eq www\naccess-list 105 permit tcp host 10.0.70.23 host 10.0.54.5 eq 20\naccess-list 105 permit tcp host 10.0.70.23 host 10.0.54.5 eq 21",
        "access-list 105 permit tcp host 10.0.70.23 host 10.0.54.5 eq 20\naccess-list 105 permit tcp host 10.0.70.23 host 10.0.54.5 eq 21\naccess-list 105 permit tcp 10.0.0.0 0.255.255.255 host 10.0.54.5 eq www\naccess-list 105 deny ip any host 10.0.54.5\naccess-list 105 permit ip any any",
        "R2(config)# interface gi0/0\nR2(config-if)# ip access-group 105 in",
        "R1(config)# interface gi0/0\nR1(config-if)# ip access-group 105 out",
        "R1(config)# interface s0/0/0\nR1(config-if)# ip access-group 105 out"
      ],
      "a": [
        2,
        4
      ],
      "why": "The first two lines of the ACL allow host 10.0.70.23 FTP access to the server that has the IP address of 10.0.54.5. The next line of the ACL allows HTTP access to the server from any host that has an IP address that starts with the number 10. The fourth line of the ACL denies any other type of traffic to the server from any source IP address. The last line of the ACL permits anything else in case there are other servers or devices added to the 10.0.54.0/28 network. Because traffic is being filtered from all other locations and for the 10.0.70.23 host device, the best place to put this ACL is closest to the server."
    },
    {
      "n": 5,
      "q": "Refer to the exhibit. A network administrator is configuring a standard IPv4 ACL. What is the effect after the command no access-list 10 is entered?",
      "img": "images/ensa-pf-q5.png",
      "alt": "Exhibit for question 5",
      "o": [
        "ACL 10 is disabled on Fa0/1.",
        "ACL 10 is removed from the running configuration.",
        "ACL 10 will be disabled and removed after R1 restarts.",
        "ACL 10 is removed from both the running configuration and the interface Fa0/1."
      ],
      "a": [
        1
      ],
      "why": "The R1(config)# no access-list <access-list number> command removes the ACL from the running-config immediately. However, to disable an ACL on an interface, the command R1(config-if)# no ip access-group should be entered."
    },
    {
      "n": 6,
      "q": "Which command will backup the configuration that is stored in NVRAM to a TFTP server?",
      "o": [
        "copy running-config tftp",
        "copy tftp running-config",
        "copy startup-config tftp",
        "copy tftp startup-config"
      ],
      "a": [
        2
      ],
      "why": "The startup configuration file is stored in NVRAM, and the running configuration is stored in RAM. The copy command is followed by the source, then the destination."
    },
    {
      "n": 7,
      "q": "Refer to the exhibit. What has to be done in order to complete the static NAT configuration on R1?",
      "img": "images/ensa-pf-q7.jpg",
      "alt": "Exhibit for question 7",
      "o": [
        "R1 should be configured with the command ip nat inside source static 209.165.200.1 192.168.11.11.",
        "R1 should be configured with the command ip nat inside source static 209.165.200.200 192.168.11.11.",
        "Interface S0/0/0 should be configured with the command ip nat outside.",
        "Interface Fa0/0 should be configured with the command no ip nat inside."
      ],
      "a": [
        2
      ],
      "why": "In order for NAT translations to work properly, both an inside and outside interface must be configured for NAT translation on the router."
    },
    {
      "n": 8,
      "q": "A network administrator is troubleshooting the dynamic NAT that is configured on router R2. Which command can the administrator use to see the total number of active NAT translations and the number of addresses that are allocated from the NAT pool?",
      "o": [
        "R2# show ip nat statistics",
        "R2# show ip nat translations",
        "R2# show running-config",
        "R2# clear ip nat translation"
      ],
      "a": [
        0
      ],
      "why": "R2# show ip nat translations will display the current NAT translations. It will not provide the information on how many addresses are still left in the pool. R2# clear ip nat translation is used to clear the translation table of old entries so that when the R2# show ip nat translations command is issued, the current NAT translation entries are displayed. R2# show running-config will display the configuration parameters only. R2# show ip nat statistics will display information about the total number of active translations, NAT configuration parameters, the number of addresses in the pool, and the number that have been allocated."
    },
    {
      "n": 9,
      "q": "Which type of NAT maps a single inside local address to a single inside global address?",
      "o": [
        "dynamic",
        "static",
        "port address translation",
        "overloading"
      ],
      "a": [
        1
      ],
      "why": "A one-to-one mapping of an inside local address to an inside global address is accomplished through static NAT."
    },
    {
      "n": 10,
      "q": "What is correct in relation to NAT for IPv6?",
      "o": [
        "It is used to convert private IPv6 addresses to public IPv6 addresses.​",
        "It is a temporary mechanism to assist in the migration from IPv4 to IPv6.",
        "NAT64 has been deprecated by IETF in favor of NAT-PT.",
        "Dual stack is an example of implementation of NAT for IPv6."
      ],
      "a": [
        1
      ],
      "why": "NAT for IPv6 is a temporary measure to aid in the move from IPv4 to IPv6. NAT64 is replacing NAT-PT. Dual stack is a method for running IPv4 and IPv6 on the same network."
    },
    {
      "n": 11,
      "q": "Match the OSPF state with the order in which it occurs.",
      "match": [
        [
          "Second state",
          "Init state"
        ],
        [
          "Seventh state",
          "Full state"
        ],
        [
          "Fifth state",
          "Exchange state"
        ],
        [
          "First state",
          "Down state"
        ],
        [
          "Fourth state",
          "Exstart state"
        ],
        [
          "Third state",
          "Two-way state"
        ],
        [
          "Sixth state",
          "Loading state"
        ]
      ]
    },
    {
      "n": 12,
      "q": "What are the two purposes of an OSPF router ID? (Choose two.)",
      "o": [
        "to facilitate the establishment of network convergence",
        "to uniquely identify the router within the OSPF domain",
        "to facilitate the transition of the OSPF neighbor state to Full",
        "to facilitate router participation in the election of the designated router",
        "to enable the SPF algorithm to determine the lowest cost path to remote networks"
      ],
      "a": [
        1,
        3
      ],
      "why": "OSPF router ID does not contribute to SPF algorithm calculations, nor does it facilitate the transition of the OSPF neighbor state to Full. Although the router ID is contained within OSPF messages when router adjacencies are being established, it has no bearing on the actual convergence process."
    },
    {
      "n": 13,
      "q": "Which command will a network engineer issue to verify the configured hello and dead timer intervals on a point-to-point WAN link between two routers that are running OSPFv2?",
      "o": [
        "show ip ospf neighbor",
        "show ip ospf interface serial 0/0/0",
        "show ipv6 ospf interface serial 0/0/0",
        "show ip ospf interface fastethernet 0/1"
      ],
      "a": [
        1
      ],
      "why": "The show ip ospf interface serial 0/0/0 command will display the configured hello and dead timer intervals on a point-to-point serial WAN link between two OSPFv2 routers. The show ipv6 ospf interface serial 0/0/0 command will display the configured hello and dead timer intervals on a point-to-point serial link between two OSPFv3 routers. The show ip ospf interface fastethernet 0/1 command will display the configured hello and dead timer intervals on a multiaccess link between two (or more) OSPFv2 routers. The show ip ospf neighbor command will display the dead interval elapsed time since the last hello message was received, but does not show the configured value of the timer."
    },
    {
      "n": 14,
      "q": "What is a characteristic of the distribution layer in the three layer hierarchical model?",
      "o": [
        "acts as the backbone for the network, aggregating and distributing network traffic throughout the campus",
        "provides access to the rest of the network through switching, routing, and network access policies",
        "distributes access to end users",
        "represents the network edge"
      ],
      "a": [
        1
      ],
      "why": "One of the functions of the distribution layer is aggregating large-scale wiring closet networks. Providing access to end users is a function of the access layer, which is the network edge. Acting as a backbone is a function of the core layer."
    },
    {
      "n": 15,
      "q": "Refer to the exhibit. A network administrator has configured ACL 9 as shown. Users on the 172.31.1.0 /24 network cannot forward traffic through router CiscoVille. What is the most likely cause of the traffic failure?",
      "o": [
        "The permit statement specifies an incorrect wildcard mask.",
        "The sequence of the ACEs is incorrect.",
        "The established keyword is not specified.",
        "The port number for the traffic has not been identified with the eq keyword."
      ],
      "a": [
        1
      ],
      "why": "When verifying an ACL, the statements are always listed in a sequential order. Even though there is an explicit permit for the traffic that is sourced from network 172.31.1.0 /24, it is being denied due to the previously implemented ACE of CiscoVille(config)# access-list 9 deny 172.31.0.0 0.0.255.255. The sequence of the ACEs must be modified to permit the specific traffic that is sourced from network 172.31.1.0 /24 and then to deny 172.31.0.0 /16."
    },
    {
      "n": 16,
      "q": "A network technician has used the access-llst 1 permit 172.16.0.0 0.0.0.255 command to configure NAT on an edge router to translate only four networks, 172.16.0.0 /24, 172.16.1.0 /24, 172.16.2.0 /24, and 172.16.3.0 /24. After receiving complaints about limited access to the Internet, issuing the show ip nat translations command reveals that some networks are missing from the output. Which change will resolve the problem?",
      "o": [
        "The access list should be replaced with access-list 1 permit 172.16.0.0 255.255.255.0.",
        "The access list should be replaced with access-list 1 permit 172.16.0.0 0.0.1.255.",
        "The access list should be replaced with access-list 1 permit 172.16.0.0 0.0.0.255.",
        "The access list should be replaced with access-list 1 permit 172.16.0.0 0.0.3.255."
      ],
      "a": [
        3
      ],
      "why": "The ACL in the original configuration will only permit the first subnet, 172.16.0.0, to be translated. The first option uses a subnet mask when it should use a wildcard mask. The second option will only permit the first two networks, 172.16.0.0 and 172.16.1.0. The third option uses an invalid wildcard mask that will allow translation of the entire 172.16.0.0 network. The fourth option is the correct option as it allows translation of just the four subnets."
    },
    {
      "n": 17,
      "q": "Refer to the exhibit. The Gigabit interfaces on both routers have been configured with subinterface numbers that match the VLAN numbers connected to them. PCs on VLAN 10 should be able to print to the P1 printer on VLAN 12. PCs on VLAN 20 should print to the printers on VLAN 22. What interface and in what direction should you place a standard ACL that allows printing to P1 from data VLAN 10, but stops the PCs on VLAN 20 from using the P1 printer? (Choose two.)",
      "img": "images/ensa-pf-q17.png",
      "alt": "Exhibit for question 17",
      "o": [
        "R1 Gi0/1.12",
        "R1 S0/0/0",
        "R2 S0/0/1",
        "R2 Gi0/1.20",
        "Inbound",
        "Outbound"
      ],
      "a": [
        0,
        5
      ],
      "why": "A standard access list is commonly placed as close to the destination network as possible because access control expressions in a standard ACL do not include information about the destination network.\nThe destination in this example is printer VLAN 12 which has router R1 Gigabit subinterface 0/1/.12 as its gateway. A sample standard ACL that only allows printing from data VLAN 10 (192.168.10.0/24), for example, and no other VLAN would be as follows:\nR1(config)# access-list 1 permit 192.168.10.0 0.0.0.255\nR1(config)# access-list 1 deny any\nR1(config)# interface gigabitethernet 0/1.12\nR1(config-if)# ip access-group 1 out"
    },
    {
      "n": 18,
      "q": "Refer to the exhibit. R1 is configured for static NAT. What IP address will Internet hosts use to reach PC1?",
      "img": "images/ensa-pf-q18.png",
      "alt": "Exhibit for question 18",
      "o": [
        "192.168.0.10",
        "192.168.0.1",
        "209.165.200.225",
        "209.165.201.1"
      ],
      "a": [
        2
      ],
      "why": "In static NAT a single inside local address, in this case 192.168.0.10, will be mapped to a single inside global address, in this case 209.165.200.225. Internet hosts will send packets to PC1 and use as a destination address the inside global address 209.165.200.225."
    },
    {
      "n": 19,
      "q": "Refer to the exhibit. Why are routers R1 and R2 not able to establish an OSPF adjacency?​",
      "img": "images/ensa-pf-q19.gif",
      "alt": "Exhibit for question 19",
      "o": [
        "The router ID values are not the same in both routers.",
        "The serial interfaces are not in the same area.",
        "The process numbers are not the same in both routers.",
        "A backbone router cannot establish an adjacency with an ABR router."
      ],
      "a": [
        1
      ],
      "why": "On router R1, the network 192.168.10.0/30 is defined in the wrong area (area 1). It has to be defined in area 0 in order to establish adjacency with router R2, which has the network 192.168.10.0/30 defined in area 0."
    },
    {
      "n": 20,
      "q": "A user reports that the workstation cannot connect to a networked printer in the office in order to print a report created with word processing software. Which troubleshooting action by the helpdesk technician would follow the divide-and-conquer approach?",
      "o": [
        "Ask the user to launch the web browser.",
        "Ask the user to save the working document.",
        "Ask the user to issue the ipconfig command.",
        "Ask the user to unplug and reattach the network cable."
      ],
      "a": [
        2
      ],
      "why": "The ipconfig command can be used to check the IP settings of the workstation, an internet layer issue, so this is the divide-and-conquer approach. Based on the result, the technician can further investigate either from the lower layer (for example, looking for a network connectivity issue) or the upper layer (for example, checking whether the application is working properly). To ask the user to unplug and reattach the network cable is the bottom-up approach. Asking the user to launch a web browser (to check if an application can start normally) and to save the document (to check that the application is performing normally and to preserve the working document) is the top-down approach."
    },
    {
      "n": 21,
      "q": "Which type of tool would an administrator use to capture packets that are going to and from a particular device?",
      "o": [
        "NMS tool",
        "Knowledge base",
        "Baselining tool",
        "Protocol analyzer"
      ],
      "a": [
        3
      ],
      "why": "Protocol analyzers capture packets as they enter or leave a device and can display those packets in real time. An NMS tool is used to monitor and configure network devices. A knowledge base is a repository of information that pertains to the operation and troubleshooting of a specific device or service. A baselining tool is used to measure network or device performance during normal operations, so that abnormal conditions can be easily spotted."
    },
    {
      "n": 22,
      "q": "Which number represents the most severe level of syslog logging?",
      "o": [
        "0",
        "1",
        "7",
        "10",
        "100"
      ],
      "a": [
        0
      ],
      "why": "Syslog levels are numbered 0 through 7, with 0 being the most severe and 7 being the least severe."
    },
    {
      "n": 23,
      "q": "Which SNMP message type informs the network management system (NMS) immediately of certain specified events?",
      "o": [
        "GET request",
        "SET request",
        "GET response",
        "Trap"
      ],
      "a": [
        3
      ],
      "why": "A GET request retrieves the value of a specific MIB variable. A SET request modifies the value of an MIB variable. A GET response contains the value of the requested variable. A Trap transmits an unsolicited alarm condition immediately after the event occurs."
    },
    {
      "n": 24,
      "q": "Which three traffic-related factors would influence selecting a particular WAN link type? (Choose three.)",
      "o": [
        "type of traffic",
        "amount of traffic",
        "cost of the link",
        "security needs",
        "distance between sites",
        "reliability"
      ],
      "a": [
        0,
        1,
        3
      ],
      "why": "The traffic-related factors that influence selecting a particular WAN link type include the type of traffic, amount of traffic, quality requirements, and security requirements. Quality requirements include ensuring that traffic that cannot tolerate delay gets priority treatment as well as important business transactional traffic."
    },
    {
      "n": 25,
      "q": "Which two statements describe remote access VPNs? (Choose two.)",
      "o": [
        "Remote access VPNs are used to connect entire networks, such as a branch office to headquarters.",
        "End users are not aware that VPNs exists.",
        "A leased line is required to implement remote access VPNs.",
        "Client software is usually required to be able to access the network.",
        "Remote access VPNs support the needs of telecommuters and mobile users."
      ],
      "a": [
        3,
        4
      ],
      "why": "Remote access VPNs are designed to provide for the needs of telecommuters and mobile users through the use of software that is installed on the client to encrypt and encapsulate the data. Remote access VPNs can be used across a variety of WAN connections. Users must access the client software to initiate the VPN connection."
    },
    {
      "n": 26,
      "q": "Which statement describes a feature of site-to-site VPNs?",
      "o": [
        "The VPN connection is not statically defined.",
        "VPN client software is installed on each host.",
        "Internal hosts send normal, unencapsulated packets.",
        "Individual hosts can enable and disable the VPN connection."
      ],
      "a": [
        2
      ],
      "why": "Site-to-site VPNs are statically defined VPN connections between two sites that use VPN gateways. The internal hosts do not require VPN client software and send normal, unencapsulated packets onto the network where they are encapsulated by the VPN gateway."
    },
    {
      "n": 27,
      "q": "Which two types of devices are specific to WAN environments and are not found on a LAN? (Choose two.)",
      "o": [
        "Access layer switch",
        "Broadband modem",
        "Core switch",
        "CSU/DSU​",
        "Distribution layer router"
      ],
      "a": [
        1,
        3
      ],
      "why": "Broadband modems and CSU/DSUs are examples of WAN devices. Core switches can be found on both WANs and LANs. Access layer switches and distribution layer routers are found only on LANs."
    },
    {
      "n": 28,
      "q": "What is the significant characteristic of worm malware?",
      "o": [
        "Worm malware disguises itself as legitimate software.",
        "A worm can execute independently of the host system.",
        "A worm must be triggered by an event on the host system.",
        "Once installed on a host system, a worm does not replicate itself."
      ],
      "a": [
        1
      ],
      "why": "Worm malware can execute and copy itself without being triggered by a host program. It is a significant network and Internet security threat."
    },
    {
      "n": 29,
      "q": "What is the best description of Trojan horse malware?",
      "o": [
        "It is the most easily detected form of malware.",
        "It is malware that can only be distributed over the Internet.",
        "It is software that causes annoying but not fatal computer problems.",
        "It appears as useful software but hides malicious code."
      ],
      "a": [
        3
      ],
      "why": "The best description of Trojan horse malware, and what distinguishes it from viruses and worms, is that it appears as useful software but hides malicious code. Trojan horse malware may cause annoying computer problems, but can also cause fatal problems. Some Trojan horses may be distributed over the Internet, but they can also be distributed by USB memory sticks and other means. Specifically targeted Trojan horse malware can be some of the most difficult malware to detect."
    },
    {
      "n": 30,
      "q": "Which type of security threat can be described as software that attaches itself to another program to execute a specific unwanted function?",
      "o": [
        "virus",
        "worm",
        "proxy Trojan horse",
        "denial of service Trojan horse"
      ],
      "a": [
        0
      ],
      "why": "Viruses can be malicious and destructive or simply change something about the computer such as words or images, and that do not necessarily cause the computer to malfunction. Viruses can be spread through shared media such as CDs or memory sticks, but can also be delivered via the Internet and email."
    },
    {
      "n": 31,
      "q": "Which technology provides laptops the ability to function on a cellular network?",
      "o": [
        "Mobile hotspot",
        "Bluetooth",
        "Infrared",
        "802.11 Wi-Fi"
      ],
      "a": [
        0
      ],
      "why": "Mobile hotspots allow a laptop to connect to a cellular network and gain WAN access. Bluetooth and infrared wireless work for short distances. 802.11 Wi-Fi technology provides laptops with access to a local network.​"
    },
    {
      "n": 32,
      "q": "What is the function of ASICs in a multilayer switch?",
      "o": [
        "They provide power to devices such as IP phones and wireless access points through Ethernet ports.",
        "They streamline forwarding of IP packets in a multilayer switch by bypassing the CPU.",
        "They prevent Layer 2 loops by disabling redundant links between switches.",
        "They aggregate multiple physical switch ports into a single logical port."
      ],
      "a": [
        1
      ],
      "why": "ASICs are application-specific integrated circuits and they allow a multilayer switch to forward IP packets without calling on the CPU to make routing decisions. By using ASICs a switch can forward IP packets almost as fast as it can forward Layer 2 frames."
    },
    {
      "n": 33,
      "q": "Refer to the exhibit. If the switch reboots and all routers have to re-establish OSPF adjacencies, which routers will become the new DR and BDR?",
      "img": "images/ensa-pf-q33.gif",
      "alt": "Exhibit for question 33",
      "o": [
        "Router R4 will become the DR and router R1 will become the BDR.",
        "Router R2 will become the DR and router R3 will become the BDR.",
        "Router R1 will become the DR and router R2 will become the BDR.",
        "Router R4 will become the DR and router R3 will become the BDR."
      ],
      "a": [
        0
      ],
      "why": "OSPF elections of a DR are based on the following in order of precedence:\n- highest pritority from 1 -255 (0 = never a DR)\n- highest router ID\n- highest IP address of a loopback or active interface in the absence of a manually configured router ID. Loopback IP addresses take higher precedence than other interfaces.In this case routers R4 and R1 have the highest router priority. Between the two, R3 has the higher router ID. Therefore, R4 will become the DR and R1 will become the BDR."
    },
    {
      "n": 34,
      "q": "Refer to the exhibit. What is the OSPF cost to reach the router A LAN 172.16.1.0/24 from B?",
      "img": "images/ensa-pf-q34.png",
      "alt": "Exhibit for question 34",
      "o": [
        "782",
        "74",
        "128",
        "65"
      ],
      "a": [
        3
      ],
      "why": "The formula used to calculate the OSPF cost is as follows:\nCost = reference bandwidth / interface bandwidth\nThe default reference bandwidth is 10^8 (100,000,000); therefore, the formula is\nCost = 100,000,000 bps / interface bandwidth in bps\nThus the cost to reach the A LAN 172.16.1.0/24 from B is as follows:\nSerial link (1544 Kbps) from B to A cost => 100,000,000 / 1,544,000 = 64\nGigabit Ethernet link on A cost => 100,000,000 / 1,000,000,000 = 1\nTotal cost to reach 172.16.1.0/24 = 64 + 1 = 65"
    },
    {
      "n": 35,
      "q": "What is the port density of a switch?",
      "o": [
        "the bandwidth of a port",
        "the throughput of a port",
        "the number of available ports on a switch",
        "the combined bandwidth of all ports on a switch"
      ],
      "a": [
        2
      ],
      "why": "Port density refers to the number of available ports on a switch. Bandwidth is the wire speed of a single port on a switch. The combined bandwidth of all ports on a switch is the forwarding rate."
    },
    {
      "n": 36,
      "q": "Which VPN solution allows the use of a web browser to establish a secure, remote-access VPN tunnel to the ASA?",
      "o": [
        "clientless SSL",
        "client-based SSL",
        "site-to-site using a preshared key",
        "site-to-site using an ACL"
      ],
      "a": [
        0
      ],
      "why": "When a web browser is used to securely access the corporate network, the browser must use a secure version of HTTP to provide SSL encryption. A VPN client is not required to be installed on the remote host, so a clientless SSL connection is used."
    },
    {
      "n": 37,
      "q": "Which two methods help to prevent the disruption of network services? (Choose two.)",
      "o": [
        "using VLANs to segment network traffic",
        "changing the routing protocols at regular intervals",
        "installing duplicate equipment to provide failover services",
        "using redundant connections to provide alternate physical paths",
        "removing switches which cause loops"
      ],
      "a": [
        2,
        3
      ],
      "why": "Using duplicate equipment and using redundant paths are two methods to help prevent network disruptions. The use of VLANs would not affect network availability. Changing the routing protocol could actually reduce availability during convergence. Loops, which are created by the provision of redundant paths, are managed by protocols without removing devices."
    },
    {
      "n": 38,
      "q": "Which QoS mechanism allows delay-sensitive data, such as voice, to be sent first before packets in other queues are sent?",
      "o": [
        "CBWFQ",
        "FIFO",
        "LLQ",
        "FCFS"
      ],
      "a": [
        2
      ],
      "why": "Low latency queuing (LLQ) adds a priority queue to CBWFQ from which delay-sensitive traffic, such as voice traffic, can be transmitted ahead of packets in other queues."
    },
    {
      "n": 39,
      "q": "What is a difference between the functions of Cloud computing and virtualization?",
      "o": [
        "Cloud computing utilizes data center technology whereas virtualization is not used in data centers.",
        "Cloud computing requires hypervisor technology whereas virtualization is a fault tolerance technology.",
        "Cloud computing separates the application from the hardware whereas virtualization separates the OS from the underlying hardware.",
        "Cloud computing provides services on web-based access whereas virtualization provides services on data access through virtualized Internet connections."
      ],
      "a": [
        2
      ],
      "why": "Cloud computing separates the application from the hardware. Virtualization separates the OS from the underlying hardware. Virtualization is a typical component within cloud computing. Virtualization is also widely used in data centers. Although the implementation of virtualization facilitates an easy server fault tolerance setup, it is not a fault tolerance technology by design. The Internet connection from a data center or service provider needs redundant physical WAN connections to ISPs.​​"
    },
    {
      "n": 40,
      "q": "Refer to the exhibit. A network administrator has configured OSPFv2 on the two Cisco routers as shown. The routers are unable to form a neighbor adjacency. What should be done to fix the problem?",
      "img": "images/ensa-pf-q40.png",
      "alt": "Exhibit for question 40",
      "o": [
        "Remove the FastEthernet0/0 passive interface configuration on router R1.",
        "Add the command network 192.168.20.1 0.0.0.0 area 0 on router R1.",
        "Add the command network 192.168.30.0 0.0.0.255 area 0 on router R1.",
        "Change the IP address on S0/0 of router R2 to 192.168.20.2."
      ],
      "a": [
        3
      ],
      "why": "In order to form OSPFv2 neighbor adjacencies, two connected router interfaces must share the same subnet. Router R2 is shown in the topology with an IP address of 192.168.20.5 and does not exist on the same subnet as the 192.168.20.1 /30 IP address of S0/0 on router R1."
    },
    {
      "n": 41,
      "q": "Which QoS technique retains excess packets in a separate queue for later transmission?",
      "o": [
        "classifying",
        "marking",
        "queuing",
        "shaping"
      ],
      "a": [
        3
      ],
      "why": "As network traffic exits an interface it is queued and then shaped to smooth out the packet output rate. Classification and marking should occur early on to identify traffic and classify how the traffic should be treated."
    },
    {
      "n": 42,
      "q": "Which two layers of the OSI model are associated with SDN network control plane functions that make forwarding decisions? (Choose two.)​",
      "o": [
        "Layer 1",
        "Layer 2",
        "Layer 3",
        "Layer 4",
        "Layer 5"
      ],
      "a": [
        1,
        2
      ],
      "why": "The SDN control plane uses the Layer 2 ARP table and the Layer 3 routing table to make decisions about forwarding traffic."
    },
    {
      "n": 43,
      "q": "What is a feature of an IPS?",
      "o": [
        "It can stop malicious packets.",
        "It has no impact on latency.",
        "It is deployed in offline mode.",
        "It is primarily focused on identifying possible incidents."
      ],
      "a": [
        0
      ],
      "why": "An advantage of an intrusion prevention systems (IPS) is that it can identify and stop malicious packets. However, because an IPS is deployed inline, it can add latency to the network."
    },
    {
      "n": 44,
      "q": "Which type of Hypervisor is implemented when a user with a laptop running the Mac OS installs a Windows virtual OS instance?",
      "o": [
        "virtual machine",
        "bare metal",
        "type 1",
        "type 2"
      ],
      "a": [
        3
      ],
      "why": "Type 2 hypervisors, also know as hosted hypervisors, are installed on top of an existing operating system, such as Mac OS, Windows, or Linux."
    },
    {
      "n": 45,
      "q": "When JSON data format is being used, what characters are used to hold objects?",
      "o": [
        "double braces { }",
        "double brackets [ ]",
        "double quotations \" \"",
        "double colons : :"
      ],
      "a": [
        0
      ],
      "why": "A JavaScript Object Notation (JSON) object is a key-value data format that is typically rendered in curly braces { }."
    },
    {
      "n": 46,
      "q": "Refer to the exhibit. Which data format is used to represent the data for network automation applications?",
      "img": "images/ensa-pf-q46.png",
      "alt": "Exhibit for question 46",
      "o": [
        "XML",
        "HTML",
        "YAML",
        "JSON"
      ],
      "a": [
        2
      ],
      "why": "Common data formats that are used in many applications including network automation and programmability include these:\n- JavaScript Object Notation (JSON) - In JSON, the data known as an object is one or more key/value pairs enclosed in braces { }. Keys must be strings within double quotation marks Keys and values are separated by a colon.\n- eXtensible Markup Language (XML) - In XML, the data is enclosed within a related set of tags <tag>data</tag>.\n- YAML Ain’t Markup Language (YAML) - In YAML, the data known as an object is one or more key value pairs. Key value pairs are separated by a colon without the use of quotation marks. YAML uses indentation to define its structure, without the use of brackets or commas."
    },
    {
      "n": 47,
      "q": "A user is reading a book from the website https://www.books-info.com/author1a/book2.html#page100. Which part of the web link is called a fragment?",
      "o": [
        "https://",
        "/author1a",
        "#page100",
        "/book2.html"
      ],
      "a": [
        2
      ],
      "why": "In the website URI https://www.books-info.com/author1a/book2.html#page100, the components include the following:\n- Protocol/scheme - HTTPS, FTP, SFTP, mailto, NNTP, etc.\n- Hostname - www.books-info.com\n- Path and file name - /author1a/book2.html\n- Fragment - #page100"
    },
    {
      "n": 48,
      "q": "Which two types of VPNs are examples of enterprise-managed remote access VPNs? (Choose two.)",
      "o": [
        "IPsec VPN",
        "Clientless SSL VPN",
        "GRE over IPsec VPN",
        "Client-based IPsec VPN",
        "IPsec Virtual Tunnel Interface VPN"
      ],
      "a": [
        1,
        3
      ],
      "why": "Enterprise managed VPNs can be deployed in two configurations:\n- Remote Access VPN - This VPN is created dynamically when required to establish a secure connection between a client and a VPN server. Remote access VPNs include client-based IPsec VPNs and clientless SSL VPNs.\n- Site-to-site VPN - This VPN is created when interconnecting devices are preconfigured with information to establish a secure tunnel. VPN traffic is encrypted only between the interconnecting devices, and internal hosts have no knowledge that a VPN is used. Site-to-site VPNs include IPsec, GRE over IPsec, Cisco Dynamic Multipoint (DMVPN), and IPsec Virtual Tunnel Interface (VTI) VPNs."
    },
    {
      "n": 49,
      "q": "Which type of OSPFv2 packet contains an abbreviated list of the LSDB of a sending router and is used by receiving routers to check against the local LSDB?",
      "o": [
        "link-state update",
        "link-state request",
        "database description",
        "link-state acknowledgment"
      ],
      "a": [
        2
      ],
      "why": "The database description (DBD) packet contains an abbreviated list of the LSDB sent by a neighboring router and is used by receiving routers to check against the local LSDB."
    },
    {
      "n": 50,
      "q": "When an OSPF network is converged and no network topology change has been detected by a router, how often will LSU packets be sent to neighboring routers?",
      "o": [
        "every 5 minutes",
        "every 10 minutes",
        "every 30 minutes",
        "every 60 minutes"
      ],
      "a": [
        2
      ],
      "why": "After all LSRs have been satisfied for a given router, the adjacent routers are considered synchronized and in a full state. Updates (LSUs) are sent to neighbors only under the following conditions:\n- when a network topology change is detected (incremental updates)\n- every 30 minutes"
    },
    {
      "n": 51,
      "q": "What defines a two-tier spine-leaf topology?",
      "o": [
        "The spine tier can be implemented with Cisco Nexus 9500 switches connected to each other and to the leaf switches.",
        "Everything is two hops from everything else.",
        "The APIC controller manipulates the data path directly.",
        "The Cisco APICs and all other devices in the network physically attach to leaf switches."
      ],
      "a": [
        3
      ],
      "why": "In this two-tier topology, everything is one hop from everything else. The leaf switches (Cisco Nexus 9300) always attach to the spines (Cisco Nexus 9500), but never to each other. Similarly, the spine switches only attach to the leaf and core switches. The Cisco APICs and all other devices in the network physically attach to leaf switches. When compared to SDN, the APIC controller does not manipulate the data path directly."
    },
    {
      "n": 52,
      "q": "Which step in the link-state routing process is described by a router building a link-state database based on received LSAs?",
      "o": [
        "building the topology table",
        "executing the SPF algorithm",
        "selecting the router ID",
        "declaring a neighbor to be inaccessible"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 53,
      "q": "A technician is tasked with using ACLs to secure a router. When would the technician use the access-class 20 in configuration option or command?",
      "o": [
        "to secure administrative access to the router",
        "to display all restricted traffic",
        "to secure management traffic into the router",
        "to remove all ACLs from the router"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 54,
      "q": "What term describes adding a value to the packet header, as close to the source as possible, so that the packet matches a defined policy?",
      "o": [
        "traffic marking",
        "policing",
        "traffic shaping",
        "weighted random early detection (WRED)",
        "tail drop"
      ],
      "a": [
        0
      ]
    },
    {
      "n": 55,
      "q": "Why would a network administrator use the config-register 0x2102 command on a Cisco network device?",
      "o": [
        "to ensure that the device loads the startup configuration file during startup",
        "to learn device names, IOS versions, and the number and type of interfaces of connected devices",
        "to back up the running configuration onto a USB drive",
        "to monitor and manage network performance, find and solve network problems, and plan for network growth"
      ],
      "a": [
        0
      ]
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.1.6 Check Your Understanding - AI and Machine Learning",
  "questions": [
    {
      "n": 1,
      "q": "TechHealth Innovations is developing a system that can create personalized healthcare plans by analyzing vast amounts of patient data and generating new treatment recommendations tailored to individual needs. Which type of AI is TechHealth Innovations using?",
      "o": [
        "Generative AI",
        "Discriminative AI"
      ],
      "a": [
        0
      ],
      "why": "Generative AI is used to create new content or outputs based on learned patterns from existing data. In this scenario, TechHealth Innovations is using Generative AI to produce personalized healthcare plans by analyzing patient data and generating tailored treatment recommendations."
    },
    {
      "n": 2,
      "q": "Which of the following is an example of Narrow AI?",
      "o": [
        "Google Translate using Neural Machine Translation (NMT)",
        "A system that can perform multiple types of tasks like a human",
        "An AI capable of creating new art and music independently",
        "A general AI that understands and responds to a wide range of human emotions"
      ],
      "a": [
        0
      ],
      "why": "Google Translate, utilizing Neural Machine Translation (NMT), is a prime example of Narrow AI. It excels in translating text between languages but does not possess broader understanding or capabilities beyond this specific task."
    },
    {
      "n": 3,
      "q": "What was significant about Google DeepMind's AlphaZero in the context of AI development?",
      "o": [
        "It learned to play chess by playing against itself using reinforcement learning",
        "It relied on a vast database of chess strategies to win games",
        "It was the first AI to defeat a human chess champion",
        "It utilized rule-based decision trees for gameplay"
      ],
      "a": [
        0
      ],
      "why": "AlphaZero's ability to learn chess by playing against itself using reinforcement learning marked a significant advancement in AI. This self-learning approach enabled it to develop novel strategies without human input."
    },
    {
      "n": 4,
      "q": "What differentiates Machine Learning (ML) from traditional programming?",
      "o": [
        "ML enables machines to learn from data without explicit programming",
        "ML requires detailed, step-by-step instructions for task completion",
        "ML systems cannot improve over time with more data",
        "ML focuses only on processing textual data"
      ],
      "a": [
        0
      ],
      "why": "Machine Learning allows systems to analyze data and recognize patterns without explicit programming. This self-improvement capability distinguishes ML from traditional programming, where detailed instructions are necessary."
    },
    {
      "n": 5,
      "q": "GreenEnergy Solutions is implementing a system to improve the efficiency of their solar panel arrays. The system must analyze incoming data to predict which panels are likely to fail based on historical performance metrics and environmental conditions. Which type of AI is GreenEnergy Solutions using?",
      "o": [
        "Generative AI",
        "Discriminative AI"
      ],
      "a": [
        1
      ],
      "why": "Discriminative AI is used to classify data and predict outcomes based on learned patterns. In this scenario, GreenEnergy Solutions is using Discriminative AI to analyze performance metrics and environmental conditions to predict potential failures in their solar panels."
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.1.14 Check Your Understanding - Vocabulary",
  "questions": [
    {
      "n": 1,
      "q": "Choose the AI term that matches each description (Part 1 of 2).",
      "match": [
        [
          "An approach to machine translation that translates using large amounts of bilingual text data to create translations that are both fluent and accurate.",
          "Neural Machine Translation (NMT)"
        ],
        [
          "Specialized in performing specific tasks with expertise, such as facial recognition or voice assistants.",
          "Narrow AI"
        ],
        [
          "A branch of AI that focuses on the interaction between computers and human language, enabling machines to understand, interpret, and generate human language in a meaningful way.",
          "Natural Language Processing (NLP)"
        ],
        [
          "Involves algorithms that analyze historical data to forecast future events or behaviors, making it invaluable for applications ranging from weather forecasting to personalized shopping experiences.",
          "Predictive AI"
        ],
        [
          "Artificial intelligence systems that can create new content, whether it be text, images, music, or even code, based on the patterns and knowledge they have learned from large datasets.",
          "Generative AI"
        ],
        [
          "Systems and algorithms that focus on understanding past and present data to provide insights and a clear picture of the current state or historical events. This type of AI is often used in data analysis, business intelligence, and reporting tools.",
          "Descriptive AI"
        ]
      ]
    },
    {
      "n": 2,
      "q": "Choose the AI term that matches each description (Part 2 of 2).",
      "match": [
        [
          "The phenomenon where an AI model generates information or responses that are not based on the actual data or reality it was trained on, effectively producing false or misleading outputs.",
          "Hallucination"
        ],
        [
          "Advanced forms of NLP that utilize massive datasets to understand and generate human language with a high degree of complexity, allowing for more nuanced and contextually accurate interactions.",
          "Large Language Models (LLM)"
        ],
        [
          "A technique that helps alleviate the issue of models generating inaccurate and out-of-date responses in LLMs.",
          "Retrieval-Augmented Generation (RAG)"
        ],
        [
          "A class of machine learning frameworks where one neural network creates new data and another network tests how believable it is, continually improving until the created data is quite similar to the real thing. A common application is in creating realistic images or photos from scratch, which can be used in video game design or special effects in movies.",
          "Generative Adversarial Networks (GANs)"
        ],
        [
          "The process of designing and refining input queries to effectively communicate with AI models, thereby guiding them to generate more accurate, relevant, and useful responses.",
          "Prompt engineering"
        ],
        [
          "Computational models inspired by the human brain that consist of layers of interconnected nodes, or \"neurons,\" which work together to recognize patterns and learn from data.",
          "Neural networks"
        ]
      ]
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.2.5 Scenario - Network Upgrade at TechWave Solutions",
  "questions": [
    {
      "n": 1,
      "q": "Scenario and PlayersTechWave Solutions is undergoing a significant network upgrade to support its growing clientele and the increasing demand for more efficient, secure, and scalable network infrastructure. The company is transitioning from traditional network management practices to implementing IBN with integrated AI-driven analytics. TechWave Solutions employees that are responsible for the network include:\n- Khalil Omar: The Chief Technology Officer (CTO) of TechWave Solutions, who oversees the company's technological advancements and strategic implementations.\n- Priya Patel: A network engineer at TechWave Solutions, specializing in network automation and cybersecurity.\n- Ethan Rodriguez: A junior network administrator at TechWave Solutions, currently learning about advanced networking concepts.ProblemDuring the upgrade process, Priya notices several challenges related to the manual configuration of network devices. Despite efforts to automate certain tasks, inconsistencies in network performance and security vulnerabilities persist. Khalil, aware of these issues, decides to leverage IBN and AI to streamline network operations and enhance overall efficiency.\nPriya and Ethan are tasked with deploying the new IBN system, ensuring it integrates seamlessly with the existing network infrastructure while addressing current inefficiencies and vulnerabilities. They need to configure the IBN system to automate network policies, optimize traffic flow, and improve security measures based on AI-driven insights.EvaluationPriya and Ethan have identified the following specific issues in their current network setup:\n- High Latency: Due to inefficient routing and traffic congestion.\n- Security Vulnerabilities: Inconsistent firewall configurations across different network segments.\n- Manual Configuration Errors: Leading to network downtime and performance issues.\n- Scalability Challenges: Difficulty in scaling the network to accommodate new devices and users.They must use their knowledge of IBN and AI to propose and implement solutions that address these issues.QuestionWhich of the following steps should Priya and Ethan prioritize to effectively implement the IBN and AI-driven network management system at TechWave Solutions?",
      "o": [
        "Automate routing configurations and traffic management using AI-driven insights.",
        "Implement a phased rollout of the IBN system to gradually replace the existing network infrastructure.",
        "Develop custom AI models tailored to the company's specific network traffic patterns and security needs.",
        "Integrate IBN with existing network monitoring tools to enhance visibility and control."
      ],
      "a": [
        0
      ],
      "why": "This step is crucial for optimizing traffic flow, reducing latency, and leveraging AI to predict and manage network behavior efficiently."
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.4.4 Practice - In-Band Management",
  "questions": [
    {
      "n": 1,
      "q": "You are managing the network for an international company and notice that the Out-of-Band (OOB) management pathway is temporarily unavailable. What should you do to ensure secure in-band management traffic?",
      "o": [
        "Send management traffic over the in-band pathway, ensuring it is encrypted using a VPN.",
        "Send management traffic over the in-band pathway, but increase monitoring to detect any security issues.",
        "Wait for the OOB management pathway to become available and then resume management activities.",
        "Send management traffic over the in-band pathway, but only during off-peak hours to minimize exposure."
      ],
      "a": [
        0
      ],
      "why": "Ensuring the in-band management traffic is encrypted using a VPN is the best approach to maintain security when OOB management is unavailable."
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.4.6 Scenario - OOB Management",
  "questions": [
    {
      "n": 1,
      "q": "ScenarioYou are the network manager for Globex Corporation, a large multinational company with offices in several countries. Globex relies on its robust network infrastructure to support daily operations, secure financial transactions, and facilitate communication across its global teams.\nRecently, the CEO of Globex Corporation announced the launch of a critical new project that requires setting up a secure, high-performance network segment to handle sensitive financial data. This segment must be operational within a month to meet regulatory compliance and project deadlines.\nYour network comprises hundreds of devices, including routers, switches, and servers, and spans both small and large office environments. You have a mix of in-band and out-of-band management systems already in place. However, you face a significant challenge: the network team has detected unusual traffic patterns, indicating a potential security threat. At the same time, your out-of-band (OOB) management pathway has become temporarily unavailable due to maintenance issues.The ProblemYou need to quickly and securely set up the new network segment for the critical project while ensuring that the current network remains secure and operational. With the OOB management pathway down, you must decide how to proceed with managing and securing the network devices. Additionally, you must address the detected security threat without delaying the project.QuestionGiven this scenario, how would you proceed to achieve the objectives while ensuring the security and performance of the network?",
      "o": [
        "Delay the project until the OOB management pathway is available to ensure maximum security.",
        "Proceed with setting up the new network segment using in-band management with enhanced security measures such as VPNs and secure protocols (IPsec, SSH). Simultaneously, address the security threat by increasing network monitoring and implementing strong access controls.",
        "Set up the new network segment using in-band management with basic security measures (like Telnet). Focus on addressing the security threat thoroughly before implementing enhanced security measures for the new segment.",
        "Set up the new network segment using in-band management with enhanced security measures, but temporarily halt network monitoring to reallocate resources to the new setup. Resume monitoring once the new segment is operational."
      ],
      "a": [
        1
      ],
      "why": "Good plan! This approach balances project deadlines and security needs. Proceeding with in-band management using enhanced security measures (such as VPNs and secure protocols like IPsec and SSH) ensures the new segment is set up on time while maintaining high security. Simultaneously, addressing the security threat by increasing network monitoring and implementing strong access controls helps protect the network from potential breaches. This approach minimizes risks and ensures project deadlines and regulatory compliance are met."
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.4.10 Scenario - Crisis Management at Nova Enterprises",
  "questions": [
    {
      "n": 1,
      "q": "ScenarioNova Enterprises, a multinational corporation, has recently expanded by acquiring several smaller companies, significantly increasing the complexity of its network infrastructure. The expansion has led to frequent network downtimes and security vulnerabilities due to the current network management system's inability to handle the increased load.\nNova Enterprises has a diverse array of old and new network devices across various global locations, including offices, manufacturing plants, and remote workstations.ProblemThe network's instability is affecting business operations. The existing system, which relies on basic WebUI features for individual device management, is overwhelmed by the demands of the growing network. Alex, the network administrator, must choose a robust solution to efficiently manage the entire network, ensuring security, uptime, and streamlined management across all devices and locations.QuestionConsidering the complexity and geographical distribution of Nova Enterprises' network, which management tool should Alex recommend for implementation to ensure optimal network stability and security?",
      "o": [
        "Cisco Catalyst Center, because its advanced management features and on-premises deployment are well-suited for handling large, complex networks that require detailed oversight.",
        "Cisco Meraki Dashboard, due to its user-friendly, cloud-based platform that simplifies remote management across distributed networks, making it ideal for smaller, less complex environments.",
        "Continue using WebUI for individual device management, as upgrading to a more sophisticated system may not be cost-effective.",
        "Implement both Cisco Catalyst Center and Cisco Meraki Dashboard, utilizing each one’s strengths according to different network segments' needs."
      ],
      "a": [
        0
      ],
      "why": "The Cisco Catalyst Center is the most suitable choice for Nova Enterprises. Given the network's large size and complexity, especially after the recent acquisitions, the advanced features and on-premises deployment of the Catalyst Center will provide the necessary control and oversight needed to manage such an extensive infrastructure effectively."
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.7.7 Check Your Understanding - REST-Based Authentication Types",
  "questions": [
    {
      "n": 1,
      "q": "Which authentication method involves obtaining an authorization code and exchanging it for an access token?",
      "o": [
        "Basic authentication",
        "Access token authentication",
        "API key authentication",
        "OAuth authentication"
      ],
      "a": [
        3
      ],
      "why": "OAuth authentication involves obtaining an authorization code and exchanging it for an access token, making it highly secure and suitable for applications requiring user-specific permissions and third-party integrations."
    },
    {
      "n": 2,
      "q": "Which authentication method involves issuing a token after an initial authentication process, with the token sent in the Authorization header of each HTTP request?",
      "o": [
        "Basic authentication",
        "Access token authentication",
        "API key authentication",
        "OAuth authentication"
      ],
      "a": [
        1
      ],
      "why": "Access token authentication involves issuing a token after an initial authentication process. This token is sent in the Authorization header of each HTTP request. It is suitable for scenarios where security is a priority, such as web and mobile applications."
    },
    {
      "n": 3,
      "q": "Which authentication method involves sending a username and password in the Authorization header of each HTTP request?",
      "o": [
        "Basic authentication",
        "Access token authentication",
        "API key authentication",
        "OAuth authentication"
      ],
      "a": [
        0
      ],
      "why": "Basic authentication involves sending a username and password in the Authorization header of each HTTP request. It is simple and quick to implement but less secure since the credentials are sent with every request and do not expire unless manually changed."
    },
    {
      "n": 4,
      "q": "Which authentication method uses a unique identifier embedded in the request for access, typically found in the headers, query parameters, or body?",
      "o": [
        "Basic authentication",
        "Access token authentication",
        "API key authentication",
        "OAuth authentication"
      ],
      "a": [
        2
      ],
      "why": "API key authentication involves embedding a unique identifier, called the API key, in the request. The API key can be found in either the headers, query parameters, or body. This method is common for public APIs and third-party service integrations due to its simplicity in generating, distributing, and managing keys."
    }
  ]
});

COURSES.find(c => c.course === "ENSA").quizzes.push({
  "module": "Module 15: CCNA 200-301 Exam v1.1 Supplemental Module",
  "title": "15.8.2 Module Quiz - CCNA 200-301 Exam v1.1 Supplemental",
  "questions": [
    {
      "n": 1,
      "q": "Match the network technology to the correct evolution order from earliest (first) to most recent development (fifth).",
      "match": [
        [
          "ARPANET",
          "First"
        ],
        [
          "Original Local Area Networks",
          "Second"
        ],
        [
          "Switching and Routing",
          "Third"
        ],
        [
          "VMs and Cloud Computing",
          "Fourth"
        ],
        [
          "Software-Designed Networking",
          "Fifth"
        ]
      ]
    },
    {
      "n": 2,
      "q": "What are four examples of tools or applications that play crucial roles in realizing the potential of AI and IBN-driven networks? (Choose four.)",
      "o": [
        "Python",
        "Ansible",
        "DALL-E",
        "AlphaZero",
        "NETCONF",
        "Google Gemini",
        "Deep Blue",
        "RESTCONF"
      ],
      "a": [
        0,
        1,
        4,
        7
      ],
      "why": "Tools like Python (Netmiko and NAPALM), Ansible, Terraform, NETCONF, and RESTCONF play crucial roles in realizing the potential of AI and IBN-driven networks. Using these tools, network engineers can implement the detailed, dynamic configurations necessary to achieve the sophisticated network behaviors that IBN and AI envision."
    },
    {
      "n": 3,
      "q": "Which AI model makes the AI process and decisions clear and understandable to the user?",
      "o": [
        "UAI",
        "XAI",
        "BlackBox AI",
        "Predictive AI"
      ],
      "a": [
        1
      ],
      "why": "Explainable AI (XAI) models aim to make AI processes and decisions clear and understandable to humans. It ensures transparency and trust in AI decisions, allowing professionals to understand and validate the AI's reasoning."
    },
    {
      "n": 4,
      "q": "What is the main purpose of AI in a network management environment?",
      "o": [
        "AI streamlines configuration, management, and maintains and troubleshoots network issues.",
        "AI makes and approves strategic planning decisions.",
        "AI reduces the need for networking and planning professionals.",
        "AI purchases required hardware based on statistical analysis and budget."
      ],
      "a": [
        0
      ],
      "why": "In Network Management, AI automates critical functions to enhance efficiency and reduce human error. It aids in network planning by predicting future demands, streamlines configuration and management, and proactively maintains and troubleshoots network issues."
    },
    {
      "n": 5,
      "q": "Which AI application can assist in the configuration and troubleshooting of networks?",
      "o": [
        "AlphaZero",
        "Deep Blue",
        "BlackBox AI",
        "ChatGPT"
      ],
      "a": [
        3
      ],
      "why": "ChatGPT, Claude, Gemini or another generative AI LLM are tools that can help configure and troubleshoot networks."
    },
    {
      "n": 6,
      "q": "A router in a remote branch office requires some updates and modifications. Which two applications are the best for the manager to use to make the changes? (Choose two.)",
      "o": [
        "Telnet",
        "SSH",
        "Console Port",
        "HTTPS",
        "BlackBox AI"
      ],
      "a": [
        1,
        3
      ],
      "why": "HTTPS ensures that sensitive information, such as login credentials and configuration settings, remains confidential and cannot be intercepted by unauthorized parties.\nSSH is widely used for remote administration of network devices due to its strong security features, including public-key authentication and data integrity verification."
    },
    {
      "n": 7,
      "q": "To configure a Cisco router with full administrative privileges, a network administrator entered the following commands:\nR1(config)# username admin privilege 0 secret cisco123\nR1(config)# no ip http server\nR1(config)# ip http secure-server\nR1(config)# ip http authentication local\nR1(config)# access-list 10 permit 192.168.1.0 0.0.0.255\nR1(config)# ip http access-class ipv4 10\nWhat configuration error did the administrator make?",
      "o": [
        "There is no error, the configuration will work as required.",
        "The http secure server should have been removed as well as the http server.",
        "The level for full privileges is entered incorrectly.",
        "The http authentication should be remote."
      ],
      "a": [
        2
      ],
      "why": "To access all WebUI features, users must have a privilege level of 15. IOS defines two privilege levels by default: 0 (user mode) and 15 (privileged mode). Users with privilege 15 can use the CLI configuration mode, install software, erase configurations, and reload the router."
    },
    {
      "n": 8,
      "q": "Which technique or application was designed to manage networking devices on a per-device basis?",
      "o": [
        "OOB Management",
        "Meraki Dashboard",
        "Catalyst Center",
        "WebUI"
      ],
      "a": [
        3
      ],
      "why": "WebUI provides basic features on a per-device basis. While it can be useful for a network technician in the field using their smartphone, it's limited in scope and functionality.\nCisco Catalyst Center and Cisco Meraki Dashboard not only support all available features of WebUI, but also allow for centralized management of multiple devices through a single user interface.\nOOB management is generally suitable for large enterprise networks, providing high security and mitigating the risk of insecure management protocols on the production network."
    },
    {
      "n": 9,
      "q": "A network manager is responsible for finding a cloud-based solution for managing small to medium-sized or distributed networks. What solution should the manager select?",
      "o": [
        "Cisco Catalyst Control",
        "Cisco Meraki Dashboard",
        "WebUI",
        "Inbound Management"
      ],
      "a": [
        1
      ],
      "why": "Meraki Dashboard is a better choice for managing a straightforward, cloud-based solution for small to medium-sized or distributed networks. Catalyst Center works well for managing a large enterprise network that needs comprehensive control and advanced features with on-premises deployment."
    },
    {
      "n": 10,
      "q": "In May 2023, what are two critical reasons that AI researchers and Top Executives signed a \"Statement of AI Risks\"? (Choose two.)",
      "o": [
        "To ensure that AI systems use Unsupervised Learning to embrace diversity.",
        "To highlight the devastating potential risks of unregulated AI technologies to humanity.",
        "To call for governance to ensure that AI developments do not pose serious threats to mankind.",
        "To propose that AI training data is both historic and recent.",
        "To ensure that no workers lose their jobs or are affected adversely due to the involvement of AI."
      ],
      "a": [
        1,
        2
      ],
      "why": "The 23-word statement, signed in May 2023, by prominent AI researchers and Business CEOs, highlights the devastating risks of unregulated AI technologies to humanity and urges policymakers to recognize and mitigate these dangers. The coalition calls for comprehensive governance and oversight to ensure AI developments do not pose serious threats to humanity, emphasizing the need for ethical frameworks and regulatory measures."
    },
    {
      "n": 11,
      "q": "Match the different learning methods of AI with a description.",
      "match": [
        [
          "An AI system learns a game using a reward function that gives positive values for winning and negative values for losing.",
          "Reinforcement Learning"
        ],
        [
          "ChatGPT produces incorrect or misleading information because the model relies on patterns in its training data rather than on factual accuracy.",
          "Hallucination"
        ],
        [
          "Predicting security threats by training AI systems with datasets that have already been tagged with outcomes.",
          "Supervised Learning"
        ],
        [
          "This method ensures that the responses to an inquiry are based on real-world information from retrieved documents improving factual accuracy.",
          "Retrieval-Augmented Generation (RAG)"
        ],
        [
          "A streaming service captures the video habits of its customers and recommends specific movies for them to watch next.",
          "Unsupervised Learning"
        ]
      ]
    },
    {
      "n": 12,
      "q": "A ChatGTP processes a customer request for help with a script. The script contains a harmful or risky portion of code. What is this scenario describing?",
      "o": [
        "Private GTP instance",
        "Public GTP instance",
        "Injection attack",
        "GTP Security Attack"
      ],
      "a": [
        2
      ],
      "why": "Injection attacks use the GTP model's capability to process and generate code, potentially leading to scenarios where dangerous commands are packaged as legitimate coding help requests."
    },
    {
      "n": 13,
      "q": "Which statement describes the concept of Infrastructure as Code (IaC)?",
      "o": [
        "IaC enables WebUI interface to make network management tasks easily.",
        "IaC provides out-of-band network management solutions to IT administrators.",
        "IaC is an automation tool that uses CLI commands to configure network devices.",
        "IaC is a concept that involves managing and provisioning IT infrastructure through machine-readable definition files."
      ],
      "a": [
        3
      ],
      "why": "Infrastructure as Code (IaC) is a concept in modern IT that involves managing and provisioning infrastructure through machine-readable definition files, rather than physical hardware configuration or interactive configuration commands (CLI commands) or tools."
    },
    {
      "n": 14,
      "q": "What are two examples of Infrastructure as Code (IaC) tools? (Choose two.)",
      "o": [
        "Ansible",
        "playbook",
        "Terraform",
        "Yet Another Markup Language (Yaml)",
        "HashiCorp Configuration Language (HCL)"
      ],
      "a": [
        0,
        2
      ],
      "why": "Both Ansible and Terraform are automation tools that implement the principles of Infrastructure as Code (IaC). Ansible uses YAML and Playbooks and Terraform uses HashiCorp Configuration Language (HCL)."
    },
    {
      "n": 15,
      "q": "Match the essential components of Ansible architecture to the description.",
      "match": [
        [
          "They list the devices to be managed, including the IP addresses and connection details.",
          "Inventories"
        ],
        [
          "They are the building blocks of tasks providing specific functions like executing commands or configuring interfaces on Cisco IOS devices.",
          "Modules"
        ],
        [
          "Written in YAML, they define a series of tasks to automate, such as configuring a network device. It consists of an implicit loop over the mapped hosts and tasks and defines how to iterate over them.",
          "Playbooks"
        ]
      ]
    },
    {
      "n": 16,
      "q": "A network administrator is considering a computer system to support a native installation of Ansible. Which two options are available for the administrator? (Choose two.)",
      "o": [
        "Linux",
        "macOS",
        "Windows 11 Pro",
        "Window Server 2019",
        "Windows 10 Enterprise"
      ],
      "a": [
        0,
        1
      ],
      "why": "A Linux or macOS system is required to install and get support for Ansible. Ansible cannot run on a Windows host natively, though it can run under the Windows Subsystem for Linux (WSL). The Windows Subsystem for Linux is not supported by Ansible and should not be used for production systems."
    },
    {
      "n": 17,
      "q": "Which Ansible module can a network administrator use to monitor Cisco IOS devices?",
      "o": [
        "ios_facts",
        "ios_config",
        "ios_logging",
        "iso_command"
      ],
      "a": [
        0
      ],
      "why": "Some common Ansible modules for Cisco IOS include:\n- ios_command - used to execute arbitrary commands on Cisco IOS devices and return their output. For example, using the show command such as show ip interface brief.\n- ios_config - used to send or push configuration commands to Cisco IOS devices. For example, configuring device settings such as interfaces, routing protocols, and access lists.\n- ios_facts - used to gather facts about Cisco IOS devices such as the device’s current state and configuration.\n- ios_logging – used to manage logging on network devices"
    },
    {
      "n": 18,
      "q": "What is a difference between Ansible and Terraform?",
      "o": [
        "Ansible uses SSH to directly access network devices while Terraform uses providers.",
        "Ansible uses SSH to directly access network devices while Terraform uses HTTP/HTTPS connections.",
        "Ansible uses plugins that interact with devices through the RSTCONF API while Terraform uses the NETCONF API.",
        "Ansible uses plugins that interact with network devices through APIs while Terraform uses HTTP/HTTPS connections."
      ],
      "a": [
        0
      ],
      "why": "Ansible and Terraform are both IaC with different methods for managing infrastructure. Ansible uses SSH to directly access devices, making it ideal for configuration management on systems where SSH is the main interface. It executes commands and scripts directly on the target device. In contrast, Terraform uses providers, which are plugins that interact with devices through APIs like RESTCONF or NETCONF."
    },
    {
      "n": 19,
      "q": "Which language is used by Terraform to translate Terraform configurations into commands?",
      "o": [
        "JavaScript Object Notation (JSON)",
        "Extensible Markup Language (XML)",
        "Yet Another Markup Language (YAML)",
        "HashCorp Configuration Language (HCL)"
      ],
      "a": [
        3
      ],
      "why": "Terraform uses providers, which are plugins that interact with devices through APIs like RESTCONF or NETCONF. The Terraform provider translates Terraform configurations written in HashCorp Configuration Language (HCL) into commands that specific technologies, like a Cisco router or a cloud service, can understand and execute."
    },
    {
      "n": 20,
      "q": "Which terraform command will download the necessary provider plugins specified in the file?",
      "o": [
        "terraform plan",
        "terraform init",
        "terraform show",
        "terraform apply"
      ],
      "a": [
        1
      ],
      "why": "Terraform commands include:\n- terraform init - initializes the Terraform working directory. It downloads the necessary provider plugins specified in the file\n- terraform plan - creates an execution plan specifying what actions Terraform will take to achieve the desired state defined in the configuration file.\n- terraform apply - applies the changes required to reach the desired state of the configuration."
    },
    {
      "n": 21,
      "q": "Which terraform command creates an execution plan specifying what actions Terraform will take to achieve the desired state defined in the configuration file?",
      "o": [
        "terraform init",
        "terraform plan",
        "terraform apply",
        "terraform show"
      ],
      "a": [
        1
      ],
      "why": "Terraform commands include:\n- terraform init - Initializes the Terraform working directory and downloads the necessary provider plugins specified in the file.\n- terraform plan - Creates an execution plan specifying what actions Terraform will take to achieve the desired state defined in the configuration file.\n- terraform apply - Applies the changes required to reach the desired state of the configuration.\n- terraform show - Provides human-readable output from a state or plan file."
    },
    {
      "n": 22,
      "q": "Match network management tools or protocols to the description.",
      "match": [
        [
          "an automation platform that uses YAML for its playbook scripts",
          "Ansible"
        ],
        [
          "a programming language widely used for scripting automation tasks",
          "Python"
        ],
        [
          "network configuration tools that allow direct interaction with network devices",
          "RESTCONF/NETCONF"
        ],
        [
          "an infrastructure as code tool that manages the lifecycle of IT and network resources through files in HCL",
          "Terraform"
        ]
      ]
    },
    {
      "n": 23,
      "q": "Which two best practices should be considered when using RESTful services? (Choose two.)",
      "o": [
        "use HTTPS",
        "compact the URI length",
        "encrypt the URI resource link",
        "require VPN to be established",
        "implement strong authentication"
      ],
      "a": [
        0,
        4
      ],
      "why": "REST is an important software architecture for designing network APIs. It sets the rules and constraints for these APIs using existing web technologies and protocols. RESTful APIs use the REST architecture to communicate over HTTP with standard methods. However, the convenience of RESTful services comes with a need for security. REST authentication is crucial for protecting sensitive data and ensuring only authorized users can access or modify resources. In addition, REST-based authentication methods should always use HTTPS to prevent credentials from being intercepted."
    },
    {
      "n": 24,
      "q": "Which HTTP client/server method is used when a user sends a basic authentication request to a website using the RESTful API?",
      "o": [
        "PUT",
        "GET",
        "POST",
        "UPDATE"
      ],
      "a": [
        1
      ],
      "why": "RESTful APIs use the REST architecture to communicate over HTTP with standard methods like GET, POST, PUT, and DELETE. A user sends a GET request to a basic authentication protected web-server to authenticate the user credentials."
    },
    {
      "n": 25,
      "q": "What is a difference between access token and basic authentication in REST-based authentication processes?",
      "o": [
        "Basic authentication reduces the risk of exposing credentials compared with access token authentication.",
        "Basic authentication offers enhanced security, flexibility, and ease of integration compared with access token authentication.",
        "Basic authentication requires a user to provide credentials in every request while an access token can be used for multiple API calls.",
        "A user can create their own authentication credentials in basic authentication while an access token must be assigned by a web server administrator."
      ],
      "a": [
        2
      ],
      "why": "Advantages of Access Tokens Over Basic Authentication include:\n- Security - Tokens reduce the risk of exposing credentials (like username and password) in every request. They can be scoped to limit access and can be revoked if compromised.\n- Convenience - Once a token is generated, it can be used for multiple API calls without having to authenticate each time.\n- Control - Multiple tokens can be generated for different purposes or applications, each with its own set of permissions.\nAccess token authentication offers enhanced security, scalability, flexibility, and ease of integration, making it a preferred choice for secure and efficient access to APIs and services."
    },
    {
      "n": 26,
      "q": "A user sends a request to the OpenWeather site to check the weather information in London using the following URI:\nhttps://api.openweathermap.org/data/2.5/weather?q=London&units=metric&appid=9a10ec35316896f84397ab36ac05e6cd\nWhat type of API authentication is used?",
      "o": [
        "basic authentication",
        "OAuth authentication",
        "API key authentication",
        "access token authentication"
      ],
      "a": [
        2
      ],
      "why": "API key authentication is a simple and effective method for securing RESTful APIs. A unique identifier known as an API key is issued to a client. This key acts as a secret token that identifies the client making the request, allowing the server to determine if the request is authorized. The API key is used in headers, query parameters, or the body of HTTP requests to authenticate access to the API. In this example, the API key 9a10ec35316896f84397ab36ac05e6cd is included in the query component of the request URI. Note, the API key shown is only for example purpose."
    },
    {
      "n": 27,
      "q": "Which authentication solution would allow users to access third-party applications and web services using their existing credentials at Google or Facebook sites?",
      "o": [
        "basic authentication",
        "API key authentication",
        "OAuth 2.0 authentication",
        "access token authentication"
      ],
      "a": [
        2
      ],
      "why": "OAuth is a secure protocol that allows third-party applications to access a user's resources without exposing their credentials. OAuth 2.0 lets users access different applications and web services using existing credentials from providers like Google or Facebook. It uses access tokens issued after an initial authentication process."
    },
    {
      "n": 28,
      "q": "What characteristic describes AI?",
      "o": [
        "Enables machines to learn only from programmed data.",
        "Simulates human intelligence using computer systems.",
        "Resolves safety and privacy issues by using human-prepared rules and decision trees.",
        "Requires large, fixed datasets as input to all AI systems."
      ],
      "a": [
        1
      ],
      "why": "Artificial Intelligence (AI) is an umbrella term that can be explained as the simulation of human intelligence by computer systems. This includes understanding language, recognizing patterns, solving complex problems, and learning from experience."
    },
    {
      "n": 29,
      "q": "A phone's keyboard app suggests the next word that might be typed while composing a message. This is an example of what form of AI?",
      "o": [
        "Neural Networks",
        "Descriptive AI",
        "Generative AI",
        "Predictive AI"
      ],
      "a": [
        3
      ],
      "why": "Your phone's keyboard app uses Smartphone Predictive Text to suggest the next word you might type while composing a message."
    },
    {
      "n": 30,
      "q": "What is the importance of prompt engineering when working with generative AI?",
      "o": [
        "It generates highly realistic video and audio recordings, making it appear as if individuals are saying or doing things they never actually did.",
        "It analyzes data to describe what is happening or has happened.",
        "It involves crafting specific and strategic input prompts to optimize the AI's output.",
        "It enhances search capabilities by understanding and generating information across multiple modalities."
      ],
      "a": [
        2
      ],
      "why": "Prompt engineering involves crafting specific and strategic input prompts to optimize the AI's output. Just as a clear question can lead to a more precise answer, well-designed prompts help generative AI models understand and respond accurately to the task at hand.\nGoogle's MUM (Multitask Unified Model) are designed to enhance search capabilities by understanding and generating information across multiple modalities, including text, images, and potentially other data types like audio and video.\nDeepFake Technology generates highly realistic video and audio recordings, making it appear as if individuals are saying or doing things they never actually did.\nDescriptive AI analyzes data to describe what is happening or has happened. It focuses on understanding past and present data to provide insights and a clear picture of current or historical events."
    },
    {
      "n": 31,
      "q": "Match the AI term to its description.",
      "match": [
        [
          "Determines the probability that an observation belongs to a given label.",
          "Discriminative AI"
        ],
        [
          "Excelling in their designated tasks but lacking broader understanding, adaptability, or general problem solving skills.",
          "Narrow AI"
        ],
        [
          "Consists of interconnected layers of nodes inspired by the human brain.",
          "Neural Network"
        ],
        [
          "Creates new content based on patterns and knowledge learned from large datasets.",
          "Generative AI"
        ]
      ]
    },
    {
      "n": 32,
      "q": "Which three applications use Narrow AI? (Choose three.)",
      "o": [
        "Google Translate",
        "Netflix",
        "Spotify",
        "Google Deepmind",
        "Google Gemini",
        "ChatGPT"
      ],
      "a": [
        0,
        1,
        2
      ],
      "why": "Google Translate, Alexa, Google Assistant, Netflix, and Spotify are all examples of the use of Narrow AI."
    },
    {
      "n": 33,
      "q": "What is the main purpose of Generative AI platforms like OpenAI ChatGPT, Google Gemini, and Anthropic Claude?",
      "o": [
        "Recommend movies from a playlist.",
        "Win chess games using vast databases of chess strategies.",
        "Compose responses to user prompts.",
        "Recognition of images, spam detection, and opinion analysis in text."
      ],
      "a": [
        2
      ],
      "why": "Generative AI platforms like OpenAI ChatGPT, Google Gemini, and Anthropic Claude compose responses to user prompts. These models can produce a wide variety of content, including stories, images, articles, code, and even poetry, making them powerful tools for generative tasks in natural language processing."
    },
    {
      "n": 34,
      "q": "How do Artificial Intelligence and Machine Learning interact?",
      "o": [
        "Artificial Intelligence is a subset of Machine Learning.",
        "Machine Learning is a subset of Artificial Intelligence.",
        "Artificial Intelligence always works with Machine Learning.",
        "Artificial Intelligence enables machines to mimic intelligent human behavior while Machine Learning requires programmed data to learn."
      ],
      "a": [
        1
      ],
      "why": "Machine Learning (ML) is a subset of AI. ML enables machines to mimic intelligent human behavior by learning from data without being explicitly programmed. AI can exist without ML."
    }
  ]
});

// ---------- SRWE full exam bank additions (synced from NetAcad) ----------
const extendSrweExam = (title, newQuestions, whyByN) => {
  const exam = COURSES.find(c => c.course === "SRWE").quizzes.find(z => z.title === title);
  if (!exam) return;
  for (const q of exam.questions) {
    const why = whyByN[String(q.n)];
    if (why && !q.why) q.why = why;
  }
  exam.questions.push(...newQuestions);
};

extendSrweExam("Switching Concepts, VLANs, and Inter-VLAN Routing Exam", [
  {
    "n": 34,
    "q": "Which protocol adds security to remote connections?",
    "o": [
      "FTP",
      "HTTP",
      "NetBEUI",
      "POP",
      "SSH"
    ],
    "a": [
      4
    ],
    "why": "SSH allows a technician to securely connect to a remote network device for monitoring and troubleshooting. HTTP establishes web page requests. FTP manages file transfer. NetBEUI is not routed on the Internet. POP downloads email messages from email servers."
  },
  {
    "n": 35,
    "q": "Which impact does adding a Layer 2 switch have on a network?",
    "o": [
      "an increase in the number of dropped frames",
      "an increase in the size of the broadcast domain",
      "an increase in the number of network collisions",
      "an increase in the size of the collision domain"
    ],
    "a": [
      1
    ],
    "why": "Adding a Layer 2 switch to a network increases the number of collision domains and increases the size of the broadcast domain. Layer 2 switches do not decrease the amount of broadcast traffic, do not increase the amount of network collisions and do not increase the number of dropped frames."
  },
  {
    "n": 36,
    "q": "Which command displays information about the auto-MDIX setting for a specific interface?​",
    "o": [
      "show interfaces",
      "show controllers",
      "show processes",
      "show running-config"
    ],
    "a": [
      1
    ],
    "why": "To examine the auto-MDIX setting for a specific interface, the show controllers ethernet-controller command with the phy keyword should be used."
  },
  {
    "n": 37,
    "q": "Under which two occasions should an administrator disable DTP while managing a local area network? (Choose two.)",
    "o": [
      "when connecting a Cisco switch to a non-Cisco switch",
      "when a neighbor switch uses a DTP mode of dynamic auto",
      "when a neighbor switch uses a DTP mode of dynamic desirable",
      "on links that should not be trunking",
      "on links that should dynamically attempt trunking"
    ],
    "a": [
      0,
      3
    ],
    "why": "Cisco best practice recommends disabling DTP on links where trunking is not intended and when a Cisco switch is connected to a non-Cisco switch. DTP is required for dynamic trunk negotiation."
  },
  {
    "n": 38,
    "q": "Match the DTP mode with its function.",
    "match": [
      [
        "Passively waits for the neighbor to initiate trunking",
        "Dynamic auto"
      ],
      [
        "Requires manual configuration of trunking or nontrunking",
        "Nonegotiate"
      ],
      [
        "Actively attempts to convert the link to a trunk",
        "Dynamic desirable"
      ],
      [
        "Permanent trunking mode",
        "Trunk"
      ]
    ]
  },
  {
    "n": 39,
    "q": "Match the DTP mode with its function.",
    "match": [
      [
        "Passively waits for the neighbor to initiate trunking",
        "Dynamic auto"
      ],
      [
        "Requires manual configuration of trunking or nontrunking",
        "Nonegotiate"
      ],
      [
        "Actively attempts to convert the link to a trunk",
        "Dynamic desirable"
      ],
      [
        "Permanent trunking mode",
        "Trunk"
      ]
    ]
  },
  {
    "n": 40,
    "q": "Which command displays the encapsulation type, the voice VLAN ID, and the access mode VLAN for the Fa0/1 interface?",
    "o": [
      "Port Fa0/11 will be shutdown.",
      "An error message would be displayed.",
      "Port Fa0/11 will be returned to VLAN 1.",
      "VLAN 30 will be deleted."
    ],
    "a": [
      2
    ],
    "why": "When the no switchport access vlan command is entered, the port is returned to the default VLAN 1. The port will remain active as a member of VLAN 1, and VLAN 30 will still be intact, even if no other ports are associated with it."
  },
  {
    "n": 41,
    "q": "Which command displays the encapsulation type, the voice VLAN ID, and the access mode VLAN for the Fa0/1 interface?",
    "o": [
      "show vlan brief",
      "show interfaces Fa0/1 switchport",
      "show mac address-table interface Fa0/1",
      "show interfaces trunk"
    ],
    "a": [
      1
    ],
    "why": "The show interfaces switchport command displays the following information for a given port:\nSwitchport\nAdministrative Mode\nOperational Mode\nAdministrative Trunking Encapsulation\nOperational Trunking Encapsulation\nNegotiation of Trunking\nAccess Mode VLAN\nTrunking Native Mode VLAN\nAdministrative Native VLAN tagging\nVoice VLAN"
  },
  {
    "n": 42,
    "q": "Refer to the exhibit. What is the cause of the error that is displayed in the configuration of inter-VLAN routing on router CiscoVille?",
    "img": "images/srwe-cp1-q42.png",
    "alt": "Exhibit for question 42",
    "o": [
      "The gig0/0 interface does not support inter-VLAN routing.",
      "The no shutdown command has not been configured.",
      "The IP address on CiscoVille is incorrect.",
      "The encapsulation dot1Q 20 command has not been configured."
    ],
    "a": [
      3
    ],
    "why": "The steps to configure inter-VLAN routing must be completed in a specific order. Before configuring an IP address on a subinterface, the encapsulation dot1q VLAN_id command must be specified first."
  },
  {
    "n": 43,
    "q": "A high school uses VLAN15 for the laboratory network and VLAN30 for the faculty network. What is required to enable communication between these two VLANs while using the router-on-a-stick approach?",
    "o": [
      "A multilayer switch is needed.",
      "A router with at least two LAN interfaces is needed.",
      "Two groups of switches are needed, each with ports that are configured for one VLAN.",
      "A switch with a port that is configured as a trunk is needed when connecting to the router."
    ],
    "a": [
      3
    ],
    "why": "With router-on-a-stick, inter-VLAN routing is performed by a router with a single router interface that is connected to a switch port configured with trunk mode. Multiple subinterfaces, each configured for a VLAN, can be configured under the single physical router interface. Switches can have ports that are assigned to different VLANs, but communication between those VLANs requires routing function from the router. A multilayer switch is not used in a router-on-a-stick approach to inter-VLAN routing."
  },
  {
    "n": 44,
    "q": "When routing a large number of VLANs, what are two disadvantages of using the router-on-a-stick inter-VLAN routing method rather than the multilayer switch inter-VLAN routing method? (Choose two.)",
    "o": [
      "Multiple SVIs are needed.",
      "A dedicated router is required.",
      "Router-on-a-stick requires subinterfaces to be configured on the same subnets.",
      "Router-on-a-stick requires multiple physical interfaces on a router.",
      "Multiple subinterfaces may impact the traffic flow speed."
    ],
    "a": [
      1,
      4
    ],
    "why": "With the router-on-a-stick inter-VLAN routing method, a dedicated router is required. It only needs one physical interface on the router to route traffic among multiple VLANs, by using subinterfaces on one physical interface. On the other hand, since traffic of all VLANs will have to go through the same physical interfaces, the throughput will be impacted. Also, a multilayer switch can use multiple SVIs to perform inter-VLAN routing."
  },
  {
    "n": 45,
    "q": "Refer to the exhibit. A network administrator is verifying the configuration of inter-VLAN routing. Users complain that PC2 cannot communicate with PC1. Based on the output, what is the possible cause of the problem?",
    "img": "images/srwe-cp1-q45.png",
    "alt": "Exhibit for question 45",
    "o": [
      "Gi0/0 is not configured as a trunk port.",
      "The command interface GigabitEthernet0/0.5 was entered incorrectly.",
      "There is no IP address configured on the interface Gi0/0.",
      "The no shutdown command is not entered on subinterfaces.",
      "The encapsulation dot1Q 5 command contains the wrong VLAN."
    ],
    "a": [
      4
    ],
    "why": "In router-on-a-stick, the subinterface configuration should match the VLAN number in the encapsulation command, in this case, the command encapsulation dot1Q 10 should be used for VLAN 10. Since subinterfaces are used, there is no need to configure IP on the physical interface Gi0/0. The trunk mode is configured on the switch port that connects to the router. The subinterfaces are turned on when they are added."
  },
  {
    "n": 46,
    "q": "If one end of an Ethernet connection is configured for full duplex and the other end of the connection is configured for half duplex, where would late collisions be observed?",
    "o": [
      "on both ends of the connection",
      "on the full-duplex end of the connection",
      "only on serial interfaces",
      "on the half-duplex end of the connection"
    ],
    "a": [
      3
    ],
    "why": "Full-duplex communications do not produce collisions. However, collisions often occur in half-duplex operations. When a connection has two different duplex configurations, the half-duplex end will experience late collisions. Collisions are found on Ethernet networks. Serial interfaces use technologies other than Ethernet."
  },
  {
    "n": 47,
    "q": "Which characteristic describes cut-through switching?",
    "o": [
      "Error-free fragments are forwarded, so switching occurs with lower latency.",
      "Frames are forwarded without any error checking.",
      "Only outgoing frames are checked for errors.",
      "Buffering is used to support different Ethernet speeds."
    ],
    "a": [
      1
    ],
    "why": "Cut-through switching reduces latency by forwarding frames as soon as the destination MAC address and the corresponding switch port are read from the MAC address table. This switching method does not perform any error checking and does not use buffers to support different Ethernet speeds. Error checking and buffers are characteristics of store-and-forward switching."
  },
  {
    "n": 48,
    "q": "On a switch that is configured with multiple VLANs, which command will remove only VLAN 100 from the switch?",
    "o": [
      "Switch# delete flash:vlan.dat",
      "Switch(config-if)# no switchport access vlan 100",
      "Switch(config-if)# no switchport trunk allowed vlan 100",
      "Switch(config)# no vlan 100"
    ],
    "a": [
      3
    ],
    "why": "To remove all VLANs from a switch, the delete flash:vlan.dat command would be used. To change the assigned VLAN for an interface, the no switchport access vlan 100 interface configuration command would be used. To remove VLAN 100 as an allowed VLAN on a trunk, the no switchport trunk allowed vlan 100 would be used, but this would not remove the VLAN from the switch. To delete a single VLAN, such as VLAN 100, the no vlan 100 global configuration command would be used."
  },
  {
    "n": 49,
    "q": "Refer to the exhibit. A network administrator is reviewing port and VLAN assignments on switch S2 and notices that interfaces Gi0/1 and Gi0/2 are not included in the output. Why would the interfaces be missing from the output?",
    "img": "images/srwe-cp1-q49.gif",
    "alt": "Exhibit for question 49",
    "o": [
      "There is a native VLAN mismatch between the switches.",
      "There is no media connected to the interfaces.",
      "They are administratively shut down.",
      "They are configured as trunk interfaces."
    ],
    "a": [
      3
    ],
    "why": "Interfaces that are configured as trunks do not belong to a VLAN and therefore will not show in the output of the show vlan brief commands."
  },
  {
    "n": 50,
    "q": "Refer to the exhibit. All workstations are configured correctly in VLAN 20. Workstations that are connected to switch SW1 are not able to send traffic to workstations on SW2. What could be done to remedy the problem?",
    "img": "images/srwe-cp1-q50.png",
    "alt": "Exhibit for question 50",
    "o": [
      "Allow VLAN 20 on the trunk link.",
      "Enable DTP on both ends of the trunk.",
      "Configure all workstations on SW1 to be part of the default VLAN.",
      "Configure all workstations on SW2 to be part of the native VLAN."
    ],
    "a": [
      0
    ],
    "why": "Enabling DTP on both switches simply allows negotiation of trunking. The \"Negotiation of Trunking\" line in the graphic shows that DTP is already enabled. The graphic also shows how the native VLAN is 1, and the default VLAN for any Cisco switch is 1. The graphic shows the PCs are to be in VLAN 20."
  },
  {
    "n": 51,
    "q": "Refer to the exhibit. A network administrator is configuring RT1 for inter-VLAN routing. The switch is configured correctly and is functional. Host1, Host2, and Host3 cannot communicate with each other. Based on the router configuration, what is causing the problem?",
    "img": "images/srwe-cp1-q51.png",
    "alt": "Exhibit for question 51",
    "o": [
      "Interface Fa0/0 is missing IP address configuration information.",
      "IP addresses on the subinterfaces are incorrectly matched to the VLANs.",
      "Each subinterface of Fa0/0 needs separate no shutdown commands.",
      "Routers do not support 802.1Q encapsulation on subinterfaces."
    ],
    "a": [
      1
    ],
    "why": "Since Host 1 (in VLAN 20) has the IP 172.18.1.10/27, the subinterface Fa0/0.1 should be configured with an IP address in the network 172.168.1.0/27. Similarly, Fa0/0.2 should be with an IP address in the network 172.168.1.64/27 and Fa0/0.3 should be with an IP address in the network 172.168.1.96/27."
  },
  {
    "n": 52,
    "q": "What is a characteristic of a routed port on a Layer 3 switch?",
    "o": [
      "It supports trunking.",
      "It is not assigned to a VLAN.",
      "It is commonly used as a WAN link.",
      "It cannot have an IP address assigned to it."
    ],
    "a": [
      1
    ],
    "why": "A routed port on a Layer 3 switch is commonly used for connecting between distribution and core layer switches or between a Layer 3 switch and a router. This port does not get VLAN or trunking commands assigned to it. Instead, the port is programmed with an IP address. This is commonly used when static routing is configured on the switch or when a routing protocol is being run between the Layer 3 switch and the router or another Layer 3 switch."
  },
  {
    "n": 53,
    "q": "What is a characteristic of an IPv4 loopback interface on a Cisco IOS router?​",
    "o": [
      "The no shutdown command is required to place this interface in an UP state.",
      "It is a logical interface internal to the router.",
      "Only one loopback interface can be enabled on a router.​",
      "It is assigned to a physical port and can be connected to other devices."
    ],
    "a": [
      1
    ],
    "why": "The loopback interface is a logical interface internal to the router and is automatically placed in an UP state, as long as the router is functioning. It is not assigned to a physical port and can therefore never be connected to any other device. Multiple loopback interfaces can be enabled on a router."
  },
  {
    "n": 54,
    "q": "What is the minimum Ethernet frame size that will not be discarded by the receiver as a runt frame?",
    "o": [
      "64 bytes",
      "512 bytes",
      "1024 bytes",
      "1500 bytes"
    ],
    "a": [
      0
    ],
    "why": "The minimum Ethernet frame size is 64 bytes. Frames smaller than 64 bytes are considered collision fragments or runt frames and are discarded."
  },
  {
    "n": 55,
    "q": "Which switch component reduces the amount of packet handling time inside the switch?",
    "o": [
      "ASIC",
      "dual processors",
      "large buffer size",
      "store-and-forward RAM"
    ],
    "a": [
      0
    ],
    "why": "Application-specific integrated circuits (ASICs) are used in Cisco switches to speed up switch operations so that the switch can have an increased number of ports without degrading switch performance."
  },
  {
    "n": 56,
    "q": "Which switching method ensures that the incoming frame is error-free before forwarding?",
    "o": [
      "cut-through",
      "FCS",
      "fragment free",
      "store-and-forward"
    ],
    "a": [
      3
    ],
    "why": "Two methods used by switches to transmit frames are store-and-forward and cut-through switching. The store-and-forward method performs error checking on the frame using the frame check sequence (FCS) value before sending the frame. In contrast, cut-through switching sends the frame as soon as the destination MAC address part of the header has been read and processed."
  },
  {
    "n": 57,
    "q": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config-if)# mdix auto command?",
    "o": [
      "It automatically adjusts the port to allow device connections to use either a straight-through or a crossover cable.",
      "It applies an IPv4 address to the virtual interface.",
      "It applies an IPv6 address to the virtual interface.",
      "It permits an IPv6 address to be configured on a switch physical interface.",
      "It updates the MAC address table for the associated port."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 58,
    "q": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config-if)# ip address 172.18.33.88 255.255.255.0 command?",
    "o": [
      "It applies an IPv4 address to the virtual interface.",
      "It applies an IPv6 address to the virtual interface.",
      "It activates a virtual or physical switch interface.",
      "It permits an IPv6 address to be configured on a switch physical interface.",
      "It updates the MAC address table for the associated port."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 59,
    "q": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config-if)# shutdown command?",
    "o": [
      "It disables a virtual or physical switch interface.",
      "It saves the running configuration to NVRAM.",
      "It activates a virtual or physical switch interface.",
      "It updates the MAC address table for the associated port.",
      "It saves the startup configuration to the running configuration."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 60,
    "q": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config-if)# shutdown command?",
    "o": [
      "It disables a virtual or physical switch interface.",
      "It applies an IPv6 address to the virtual interface.",
      "It applies an IPv4 address to the virtual interface.",
      "It permits an IPv6 address to be configured on a switch physical interface.",
      "It updates the MAC address table for the associated port."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 61,
    "q": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config-if)# ipv6 address 2001:db8:a2b4:88::1/64 command?",
    "o": [
      "It applies an IPv6 address to the virtual interface.",
      "It activates a virtual or physical switch interface.",
      "It applies an IPv4 address to the virtual interface.",
      "It permits an IPv6 address to be configured on a switch physical interface.",
      "It updates the MAC address table for the associated port."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 62,
    "q": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config-if)# exit command?",
    "o": [
      "It returns to global configuration mode.",
      "It returns to privileged mode.",
      "It configures the default gateway for the switch.",
      "It enters user mode.",
      "It saves the startup configuration to the running configuration."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 63,
    "q": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config-if)# duplex full command",
    "o": [
      "It allows data to flow in both directions at the same time on the interface.",
      "It allows data to flow in only one direction at a time on the interface",
      "It automatically adjusts the port to allow device connections to use either a straight-through or a crossover cable.",
      "It configures the switch as the default gateway.",
      "It encrypts user-mode passwords when users connect remotely."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 64,
    "q": "What type of VLAN should not carry voice and network management traffic?",
    "o": [
      "data VLAN",
      "voice VLAN",
      "management VLAN",
      "security VLAN"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 65,
    "q": "What type of VLAN should not carry voice and network management traffic?",
    "o": [
      "data VLAN",
      "trunk VLAN",
      "security VLAN",
      "voice VLAN"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 66,
    "q": "What type of VLAN is designed to reserve bandwidth to ensure IP Phone quality?",
    "o": [
      "voice VLAN",
      "trunk VLAN",
      "security VLAN",
      "management VLAN"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 67,
    "q": "What type of VLAN is initially the management VLAN?",
    "o": [
      "default VLAN",
      "native VLAN",
      "data VLAN",
      "management VLAN"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 68,
    "q": "What type of VLAN is designed to have a delay of less than 150 ms across the network?",
    "o": [
      "voice VLAN",
      "desirable VLAN",
      "trunk VLAN",
      "security VLAN"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 69,
    "q": "What type of VLAN is used to separate the network into groups of users or devices?",
    "o": [
      "data VLAN",
      "management VLAN",
      "voice VLAN",
      "native VLAN"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 70,
    "q": "What type of VLAN is configured specifically for network traffic such as SSH, Telnet, HTTPS, HHTP, and SNMP?",
    "o": [
      "management VLAN",
      "security VLAN",
      "trunk VLAN",
      "voice VLAN"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 71,
    "q": "What type of VLAN is configured specifically for network traffic such as SSH, Telnet, HTTPS, HHTP, and SNMP?",
    "o": [
      "management VLAN",
      "voice VLAN",
      "security VLAN",
      "native VLAN"
    ],
    "a": [
      0
    ]
  }
], {"27": "With legacy inter-VLAN routing methods, the switch ports that connect to the router should be configured as access mode and be assigned appropriate VLANs. In this scenario, the Gi1/1 interface should be in access mode with VLAN 10 assigned. The other options are default settings on the switch and have no effect on legacy inter-VLAN routing."});

extendSrweExam("Redundant Networks Exam", [
  {
    "n": 33,
    "q": "Match the STP protocol with the correct description.",
    "match": [
      [
        "The legacy standard for STP that runs all VLANs in a single spanning-tree instance",
        "STP"
      ],
      [
        "A protocol that allows multiple VLANs to run in a single spanning-tree instance",
        "MSTP"
      ],
      [
        "A Cisco enhancement of RSTP to provide a spanning-tree instance for each VLAN",
        "Rapid PVST+"
      ]
    ]
  },
  {
    "n": 34,
    "q": "In which two port states does a switch learn MAC addresses and process BPDUs in a PVST network? (Choose two.)",
    "o": [
      "blocking",
      "disabled",
      "forwarding",
      "learning",
      "listening"
    ],
    "a": [
      2,
      3
    ],
    "why": "Switches learn MAC addresses at the learning and forwarding port states. They receive and process BPDUs at the blocking, listening, learning, and forwarding port states."
  },
  {
    "n": 35,
    "q": "What is the outcome of a Layer 2 broadcast storm?",
    "o": [
      "Routers will take over the forwarding of frames as switches become congested.",
      "New traffic is discarded by the switch because it is unable to be processed.",
      "CSMA/CD will cause each host to continue transmitting frames.",
      "ARP broadcast requests are returned to the transmitting host."
    ],
    "a": [
      1
    ],
    "why": "When the network is saturated with broadcast traffic that is looping between switches, new traffic is discarded by each switch because it is unable to be processed."
  },
  {
    "n": 36,
    "q": "When the show spanning-tree vlan 33 command is issued on a switch, three ports are shown in the forwarding state. In which two port roles could these interfaces function while in the forwarding state? (Choose two.)",
    "o": [
      "disabled",
      "designated",
      "root",
      "alternate",
      "blocked"
    ],
    "a": [
      1,
      2
    ],
    "why": "The role of each of the three ports will be either designated port or root port. Ports in the disabled state are administratively disabled. Ports in the blocking state are alternate ports."
  },
  {
    "n": 37,
    "q": "Refer to the exhibit. An EtherChannel was configured between switches S1 and S2, but the interfaces do not form an EtherChannel. What is the problem?",
    "img": "images/srwe-cp2-q37.png",
    "alt": "Exhibit for question 37",
    "o": [
      "The interface port-channel number has to be different on each switch.",
      "The switch ports were not configured with speed and duplex mode.",
      "The switch ports have to be configured as access ports with each port having a VLAN assigned.​",
      "The EtherChannel was not configured with the same allowed range of VLANs on each interface."
    ],
    "a": [
      3
    ],
    "why": "The guidelines for configuring an EtherChannel link are:\n- Interfaces which form an EtherChannel can be physically discontiguous, and on different modules.\n- Interfaces in an EtherChannel have to operate at the same speed and in the same duplex mode.\n- Interfaces in the EtherChannel must be assigned to the same VLAN, or be configured as a trunk.\n- Interfaces in the EtherChannel have to support the same allowed range of VLANs."
  },
  {
    "n": 38,
    "q": "What is the value used to determine which port on a non-root bridge will become a root port in a STP network?",
    "o": [
      "the highest MAC address of all the ports in the switch",
      "the lowest MAC address of all the ports in the switch",
      "the VTP revision number",
      "the path cost"
    ],
    "a": [
      3
    ],
    "why": "STP establishes one root port on each non-root bridge. The root port is the lowest-cost path from the non-root bridge to the root bridge, indicating the direction of the best path to the root bridge. This is primarily based on the path cost to the root bridge."
  },
  {
    "n": 39,
    "q": "Which mode configuration setting would allow formation of an EtherChannel link between switches SW1 and SW2 without sending negotiation traffic?",
    "o": [
      "SW1: on\nSW2: on",
      "SW1: desirable\nSW2: desirable",
      "SW1: auto\nSW2: auto\nTrunking enabled on both switches",
      "SW1: auto\nSW2: auto\nPortFast enabled on both switches",
      "SW1: passive\nSW2: active"
    ],
    "a": [
      0
    ],
    "why": "The auto channel-group keyword enables PAgP only if a PAgP device is detected on the opposite side of the link. If the auto keyword is used, the only way to form an EtherChannel link is if the opposite connected device is configured with the desirable keyword. PortFast and trunking technologies are irrelevant to forming an EtherChannel link. Even though an EtherChannel can be formed if both sides are configured in desirable mode, PAgP is active and PAgP messages are being sent constantly across the link, decreasing the amount of bandwidth available for user traffic."
  },
  {
    "n": 40,
    "q": "Which statement is true regarding the use of PAgP to create EtherChannels?",
    "o": [
      "It requires full duplex.",
      "It is Cisco proprietary.",
      "It requires more physical links than LACP does.",
      "It increases the number of ports that are participating in spanning tree.",
      "It mandates that an even number of ports (2, 4, 6, etc.) be used for aggregation."
    ],
    "a": [
      1
    ],
    "why": "PAgP is used to automatically aggregate multiple ports into an EtherChannel bundle, but it only works between Cisco devices. LACP can be used for the same purpose between Cisco and non-Cisco devices. PAgP must have the same duplex mode at both ends and can use two ports or more. The number of ports depends on the switch platform or module. An EtherChannel aggregated link is seen as one port by the spanning-tree algorithm."
  },
  {
    "n": 41,
    "q": "What are two requirements to be able to configure an EtherChannel between two switches? (Choose two.)",
    "o": [
      "The interfaces that are involved need to be contiguous on the switch.",
      "All the interfaces need to work at the same speed.",
      "All the interfaces need to be working in the same duplex mode.",
      "All interfaces need to be assigned to different VLANs.",
      "Different allowed ranges of VLANs must exist on each end."
    ],
    "a": [
      1,
      2
    ],
    "why": "All interfaces in the EtherChannel bundle must be assigned to the same VLAN or be configured as a trunk. If the allowed range of VLANs is not the same, the interfaces do not form an EtherChannel even when set to auto or desirable mode."
  },
  {
    "n": 42,
    "q": "Which two channel group modes would place an interface in a negotiating state using PAgP? (Choose two.)",
    "o": [
      "on",
      "desirable",
      "active",
      "auto",
      "passive"
    ],
    "a": [
      1,
      3
    ],
    "why": "There are three modes available when configuring an interface for PAgP: on, desirable, and auto. Only desirable and auto place the interface in a negotiating state. The active and passive states are used to configure LACP and not PAgP."
  },
  {
    "n": 43,
    "q": "A network administrator configured an EtherChannel link with three interfaces between two switches. What is the result if one of the three interfaces is down?",
    "o": [
      "The EtherChannel fails.",
      "The remaining two interfaces continue to load balance traffic.",
      "The remaining two interfaces become separate links between the two switches.",
      "One interface becomes an active link for data traffic and the other becomes a backup link."
    ],
    "a": [
      1
    ],
    "why": "EtherChannel creates an aggregation that is seen as one logical link. It provides redundancy because the overall link is one logical connection. The loss of one physical link within the channel does not create a change in the topology; the EtherChannel remains functional."
  },
  {
    "n": 44,
    "q": "A network administrator is configuring an EtherChannel link between switches SW1 and SW2 by using the command SW1(config-if-range)# channel-group 1 mode auto. Which command must be used on SW2 to enable this EtherChannel?",
    "o": [
      "SW2(config-if-range)# channel-group 1 mode on",
      "SW2(config-if-range)# channel-group 1 mode active",
      "SW2(config-if-range)# channel-group 1 mode passive",
      "SW2(config-if-range)# channel-group 1 mode desirable"
    ],
    "a": [
      3
    ],
    "why": "The possible combinations to establish an EtherChannel between SW1 and SW2 using LACP or PAgP are as follows:\nPAgP\non on\nauto desirable\ndesirable desirable\nLACP\non on\nactive active\npassive active\nThe EtherChannel mode chosen on each side of the EtherChannel must be compatible in order to enable it."
  },
  {
    "n": 45,
    "q": "Which statement describes an EtherChannel implementation?",
    "o": [
      "EtherChannel operates only at Layer 2.",
      "PAgP cannot be used in conjunction with EtherChannel.",
      "A trunked port can be part of an EtherChannel bundle.",
      "EtherChannel can support up to a maximum of ten separate links."
    ],
    "a": [
      2
    ],
    "why": "Up to 16 links can be grouped in an EtherChannel by using the the PAgP or LACP protocol. EtherChannel can be configured as a Layer 2 bundle or a Layer 3 bundle. Configuring a Layer 3 bundle is beyond the scope of this course. If a trunked port is a part of the EtherChannel bundle, all ports in the bundle need to be trunk ports and the native VLAN must be the same on all of these ports. A best practice is to apply the configuration to the port channel interface. The configuration is then automatically applied to the individual ports."
  },
  {
    "n": 46,
    "q": "Which spanning tree standard supports only one root bridge so that traffic from all VLANs flows over the same path?",
    "o": [
      "Rapid PVST",
      "802.1D",
      "MST",
      "PVST+"
    ],
    "a": [
      1
    ],
    "why": "MST is the Cisco implementation of MSTP, an IEEE standard protocol that provides up to 16 instances of RSTP. PVST+ provides a separate 802.1D spanning-tree instance for each VLAN that is configured in the network. 802.1D is the original STP standard defined by the IEEE and allows for only one root bridge for all VLANs. 802.1w, or RSTP, provides faster convergence but still uses only one STP instance for all VLANs."
  },
  {
    "n": 47,
    "q": "What are two advantages of using LACP? (Choose two.)",
    "o": [
      "LACP allows Fast Ethernet and Gigabit Ethernet interfaces to be mixed within a single EtherChannel.",
      "It eliminates the need for configuring trunk interfaces when deploying VLANs on multiple switches.",
      "It allows directly connected switches to negotiate an EtherChannel link.",
      "It provides a simulated environment for testing link aggregation.",
      "It decreases the amount of configuration that is needed on a switch.",
      "It allows the use of multivendor devices."
    ],
    "a": [
      2,
      5
    ],
    "why": "The Link Aggregation Control Protocol (LACP) allows directly connected multivendor switches to negotiate an EtherChannel link. LACP helps create the EtherChannel link by detecting the configuration of each side and making sure that they are compatible so that the EtherChannel link can be enabled when needed."
  },
  {
    "n": 48,
    "q": "A switch is configured to run STP. What term describes a field that has a default value of 32,768 and is the initial deciding factor when electing a root bridge?",
    "o": [
      "Bridge priority",
      "BPDUs",
      "Bridge ID",
      "Extended system ID"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 49,
    "q": "A switch is configured to run STP. What term describes the reference point for all path calculations?",
    "o": [
      "root bridge",
      "root port",
      "designated port",
      "alternate port"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 50,
    "q": "A switch is configured to run STP. What term describes a field used to specify a VLAN ID?",
    "o": [
      "Extended system ID",
      "Port ID",
      "MAC Address",
      "Bridge priority"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 51,
    "q": "A switch is configured to run STP. What term describes the switch port closest, in terms of overall cost, to the root bridge?",
    "o": [
      "root port",
      "designated port",
      "alternate port",
      "disabled"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 52,
    "q": "A switch is configured to run STP. What term describes the switch port closest, in terms of overall cost, to the root bridge?",
    "o": [
      "root port",
      "designated port",
      "alternate port",
      "root bridge"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 53,
    "q": "A switch is configured to run STP. What term describes the reference point for all path calculations?",
    "o": [
      "root bridge",
      "root port",
      "designated port",
      "disabled"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 54,
    "q": "A switch is configured to run STP. What term describes a field used to specify a VLAN ID?",
    "o": [
      "Extended system ID",
      "Port ID",
      "Bridge priority",
      "Bridge ID"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 55,
    "q": "A switch is configured to run STP. What term describes a field that has a default value of 32,768 and is the initial deciding factor when electing a root bridge?",
    "o": [
      "Bridge priority",
      "MAC Address",
      "Extended system ID",
      "Bridge ID"
    ],
    "a": [
      0
    ]
  }
], {});

extendSrweExam("Available and Reliable Networks Exam", [
  {
    "n": 34,
    "q": "Match each DHCP message type with its description.",
    "match": [
      [
        "A client initiating a message to find a DHCP server",
        "DHCPDISCOVER"
      ],
      [
        "A DHCP server responding to the initial request by a client",
        "DHCPOFFER"
      ],
      [
        "The client accepting the IP address provided by the DHCP server",
        "DHCPREQUEST"
      ],
      [
        "The DHCP server confirming that the address lease has been accepted",
        "DHCPACK"
      ]
    ]
  },
  {
    "n": 35,
    "q": "Match the purpose with its DHCP message type.",
    "match": [
      [
        "A message that is used to identify the explicit server and lease offer to accept",
        "DHCPREQUEST"
      ],
      [
        "A message that is used to locate any available DHCP server on a network",
        "DHCPDISCOVER"
      ],
      [
        "A message that is used to suggest a lease to a client",
        "DHCPOFFER"
      ],
      [
        "A message that is used to acknowledge that the lease is successful",
        "DHCPACK"
      ]
    ]
  },
  {
    "n": 36,
    "q": "A company uses DHCP servers to dynamically assign IPv4 addresses to employee workstations. The address lease duration is set as 5 days. An employee returns to the office after an absence of one week. When the employee boots the workstation, it sends a message to obtain an IP address. Which Layer 2 and Layer 3 destination addresses will the message contain?",
    "o": [
      "FF-FF-FF-FF-FF-FF and 255.255.255.255",
      "both MAC and IPv4 addresses of the DHCP server",
      "MAC address of the DHCP server and 255.255.255.255",
      "FF-FF-FF-FF-FF-FF and IPv4 address of the DHCP server"
    ],
    "a": [
      0
    ],
    "why": "When the lease of a dynamically assigned IPv4 address has expired, a workstation will send a DHCPDISCOVER message to start the process of obtaining a valid IP address. Because the workstation does not know the addresses of DHCP servers, it sends the message via broadcast, with destination addresses of FF-FF-FF-FF-FF-FF and 255.255.255.255."
  },
  {
    "n": 37,
    "q": "A company uses the method SLAAC to configure IPv6 addresses for the workstations of the employees. A network administrator configured the IPv6 address on the LAN interface of the router. The interface status is UP. However, the workstations on the LAN segment did not obtain the correct prefix and prefix length. What else should be configured on the router that is attached to the LAN segment for the workstations to obtain the information?​",
    "o": [
      "R1(config-if)# ipv6 enable",
      "R1(config)# ipv6 unicast-routing",
      "R1(config-if)# ipv6 nd other-config-flag",
      "R1(config)# ipv6 dhcp pool <name of the pool>"
    ],
    "a": [
      1
    ],
    "why": "A PC that is configured to use the SLAAC method obtains the IPv6 prefix and prefix length from a router. When the PC boots, it sends an RS message to inform the routers that it needs the information. A router sends an RA message that includes the required information. For a router to be able to send RA messages, it must be enabled as an IPv6 router by the unicast ipv6-routing command in global configuration mode. The other options are not used to enable IPv6 routing on a router."
  },
  {
    "n": 38,
    "q": "A network administrator configures a router to send RA messages with M flag as 0 and O flag as 1. Which statement describes the effect of this configuration when a PC tries to configure its IPv6 address?",
    "o": [
      "It should contact a DHCPv6 server for all the information that it needs.",
      "It should use the information that is contained in the RA message exclusively.",
      "It should use the information that is contained in the RA message and contact a DHCPv6 server for additional information.",
      "It should contact a DHCPv6 server for the prefix, the prefix-length information, and an interface ID that is both random and unique."
    ],
    "a": [
      2
    ],
    "why": "ICMPv6 RA messages contain two flags to indicate whether a workstation should use SLAAC, a DHCPv6 server, or a combination to configure its IPv6 address. These two flags are M flag and O flag. When both flags are 0 (by default), a client must only use the information in the RA message. When M flag is 0 and O flag is 1, a client should use the information in the RA message and look for the other configuration parameters (such as DNS server addresses) on DHCPv6 servers."
  },
  {
    "n": 39,
    "q": "Refer to the exhibit. A network administrator is configuring a router for DHCPv6 operation. Which conclusion can be drawn based on the commands?",
    "img": "images/srwe-cp3-q39.png",
    "alt": "Exhibit for question 39",
    "o": [
      "The DHCPv6 server name is ACAD_CLASS.",
      "The router is configured for stateless DHCPv6 operation.",
      "Clients would configure the interface IDs above 0010.",
      "The router is configured for stateful DHCPv6 operation, but the DHCP pool configuration is incomplete."
    ],
    "a": [
      1
    ],
    "why": "The DHCPv6 is for the stateless DHCPv6 operation that is indicated by changing the O flag to 1 and leaving the M flag as default, which is 0. Therefore, it is not configured for stateful DHCPv6 operation. Although the DNS server has the interface ID 0010, clients in stateless DHCPv6 operation will configure their interface IDs either by EUI-64 or a random number. The ACAD_CLASS is the name of the DHCP pool, not the DHCP server name."
  },
  {
    "n": 40,
    "q": "Which command will allow a network administrator to check the IP address that is assigned to a particular MAC address?",
    "o": [
      "Router# show ip dhcp binding",
      "Router# show ip dhcp pool",
      "Router# show ip dhcp server statistics",
      "Router# show running-config I section_dhcp"
    ],
    "a": [
      0
    ],
    "why": "The show ip dhcp binding command will show the leases, including IP addresses, MAC addresses, lease expiration, type of lease, client ID, and user name."
  },
  {
    "n": 41,
    "q": "Refer to the exhibit. PC-A is unable to receive an IPv6 address from the stateful DHCPv6 server. What is the problem?",
    "img": "images/srwe-cp3-q41.png",
    "alt": "Exhibit for question 41",
    "o": [
      "The ipv6 dhcp relay command should be applied to interface Gig0/0.",
      "The ipv6 nd managed-config-flag should be applied to interface Gig0/1.",
      "The ipv6 nd managed-config-flag command should be ipv6 nd other-config-flag.",
      "The ipv6 dhcp relay command should use the link-local address of the DHCP server."
    ],
    "a": [
      0
    ],
    "why": "The ipv6 dhcp relay command must be applied to the interface where the clients are located. The ipv6 dhcp relay command can use either the link-local or global unicast address of the DHCPv6 server, or even a multicast address. The ipv6 nd managed-config-flag indicates to the clients that they should use stateful DHCPv6 and is also applied to the interface where the clients are located."
  },
  {
    "n": 42,
    "q": "Refer to the exhibit. A network administrator is configuring a router as a DHCPv6 server. The administrator issues a show ipv6 dhcp pool command to verify the configuration. Which statement explains the reason that the number of active clients is 0?",
    "img": "images/srwe-cp3-q42.png",
    "alt": "Exhibit for question 42",
    "o": [
      "The default gateway address is not provided in the pool.",
      "No clients have communicated with the DHCPv6 server yet.",
      "The IPv6 DHCP pool configuration has no IPv6 address range specified.",
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation."
    ],
    "a": [
      3
    ],
    "why": "Under the stateless DHCPv6 configuration, indicated by the command ipv6 nd other-config-flag, the DHCPv6 server does not maintain the state information, because client IPv6 addresses are not managed by the DHCP server. Because the clients will configure their IPv6 addresses by combining the prefix/prefix-length and a self-generated interface ID, the ipv6 dhcp pool configuration does not need to specify the valid IPv6 address range. And because clients will use the link-local address of the router interface as the default gateway address, the default gateway address is not necessary."
  },
  {
    "n": 43,
    "q": "A company uses DHCP to manage IP address deployment for employee workstations. The IT department deploys multiple DHCP servers in the data center and uses DHCP relay agents to facilitate the DHCP requests from workstations. Which two UDP ports are used to forward DHCP traffic? (Choose two.)",
    "o": [
      "23",
      "53",
      "67",
      "68",
      "80"
    ],
    "a": [
      2,
      3
    ],
    "why": "The DHCP protocol operates with 2 UDP ports. UDP port 67 is the destination port for DHCP servers, and DHCP clients use UDP port 68."
  },
  {
    "n": 44,
    "q": "What information can be verified through the show ip dhcp binding command?",
    "o": [
      "the number of IP addresses remaining in the DHCP pool",
      "the IPv4 addresses that have been excluded from the DHCPv4 pool",
      "that DHCPv4 discover messages are still being received by the DHCP server",
      "the IPv4 addresses that are assigned to hosts by the DHCP server"
    ],
    "a": [
      3
    ],
    "why": "The show ip dhcp binding command shows a list of IPv4 addresses and the MAC addresses of the hosts to which they are assigned. Using this information an administrator can determine which host interfaces have been assigned to specific hosts."
  },
  {
    "n": 45,
    "q": "What is the result of a network technician issuing the command ip dhcp excluded-address 10.0.15.1 10.0.15.15 on a Cisco router?",
    "o": [
      "The Cisco router will exclude 15 IP addresses from being leased to DHCP clients.",
      "The Cisco router will allow only the specified IP addresses to be leased to clients.",
      "The Cisco router will exclude only the 10.0.15.1 and 10.0.15.15 IP addresses from being leased to DHCP clients.",
      "The Cisco router will automatically create a DHCP pool using a /28 mask."
    ],
    "a": [
      0
    ],
    "why": "The ip dhcp excluded-address command is followed by the first and the last addresses to be excluded from being leased to DHCP clients."
  },
  {
    "n": 46,
    "q": "Which FHRP implementation is a nonproprietary IPv4-only election protocol with limited scalability?",
    "o": [
      "VRRPv2",
      "GLBP for IPv6",
      "GLBP",
      "IRDP"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 47,
    "q": "Which FHRP implementation is a Cisco-proprietary protocol that suppports IPv6 load balancing?",
    "o": [
      "GLBP for IPv6",
      "GLBP",
      "VRRPv3",
      "IRDP"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 48,
    "q": "Which FHRP implementation is a Cisco-proprietary protocol that suppports IPv6 load balancing?",
    "o": [
      "GLBP for IPv6",
      "VRRPv3",
      "GLBP",
      "VRRPv2"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 49,
    "q": "Which FHRP implementation is a nonproprietary protocol which relies on ICMP to provide IPv4 redundancy?",
    "o": [
      "IRDP",
      "GLBP for IPv6",
      "GLBP",
      "VRRPv3"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 50,
    "q": "Which FHRP implementation is a nonproprietary protocol which relies on ICMP to provide IPv4 redundancy?",
    "o": [
      "IRDP",
      "HSRP for IPv6",
      "VRRPv2",
      "VRRPv3"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 51,
    "q": "Which FHRP implementation is a nonproprietary IPv4-only election protocol which has one master router per group?",
    "o": [
      "VRRPv2",
      "HSRP for IPv6",
      "VRRPv3",
      "GLBP"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 52,
    "q": "Which FHRP implementation is a nonproprietary IPv4-only election protocol which has one master router per group?",
    "o": [
      "VRRPv2",
      "HSRP",
      "HSRP for IPv6",
      "VRRPv3"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 53,
    "q": "Which FHRP implementation is Cisco-proprietary and permits only one router in a group to forward IPv6 packets?",
    "o": [
      "HSRP for IPv6",
      "HSRP",
      "VRRPv2",
      "VRRPv3"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 54,
    "q": "The address pool of a DHCP server is configured with 172.18.93.0/25. The network administrator reserves 10 IP addresses for web servers. How many IP addresses are left in the pool to be assigned to other hosts?",
    "o": [
      "116",
      "114",
      "106",
      "120",
      "117"
    ],
    "a": [
      0
    ],
    "why": "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts"
  },
  {
    "n": 55,
    "q": "The address pool of a DHCP server is configured with 192.168.184.0/26. The network administrator reserves 18 IP addresses for access points. How many IP addresses are left in the pool to be assigned to other hosts?",
    "o": [
      "44",
      "46",
      "57",
      "54",
      "36"
    ],
    "a": [
      0
    ],
    "why": "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts"
  },
  {
    "n": 56,
    "q": "The address pool of a DHCP server is configured with 172.23.143.0/26. The network administrator reserves 14 IP addresses for file servers. How many IP addresses are left in the pool to be assigned to other hosts?",
    "o": [
      "48",
      "50",
      "61",
      "58",
      "40"
    ],
    "a": [
      0
    ],
    "why": "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts"
  },
  {
    "n": 57,
    "q": "The address pool of a DHCP server is configured with 192.168.234.0/27. The network administrator reserves 22 IP addresses for IP phones. How many IP addresses are left in the pool to be assigned to other hosts?",
    "o": [
      "8",
      "10",
      "21",
      "18",
      "0"
    ],
    "a": [
      0
    ],
    "why": "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts"
  },
  {
    "n": 58,
    "q": "The address pool of a DHCP server is configured with 10.92.71.0/25. The network administrator reserves 8 IP addresses for servers. How many IP addresses are left in the pool to be assigned to other hosts?",
    "o": [
      "118",
      "116",
      "108",
      "122",
      "119"
    ],
    "a": [
      0
    ],
    "why": "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts"
  },
  {
    "n": 59,
    "q": "The address pool of a DHCP server is configured with 10.7.30.0/24. The network administrator reserves 5 IP addresses for printers. How many IP addresses are left in the pool to be assigned to other hosts?",
    "o": [
      "249",
      "247",
      "239",
      "253",
      "250"
    ],
    "a": [
      0
    ],
    "why": "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts"
  },
  {
    "n": 60,
    "q": "The address pool of a DHCP server is configured with 172.21.121.0/25. The network administrator reserves 12 IP addresses for web servers. How many IP addresses are left in the pool to be assigned to other hosts?",
    "o": [
      "114",
      "112",
      "104",
      "118",
      "115"
    ],
    "a": [
      0
    ],
    "why": "Calculate the maximum number of hosts available for the slash value and subtract the required static IP addresses required for the devices.\n/24 = 254 hosts\n/25 = 126 hosts\n/26 = 62 hosts\n/27 = 30 hosts\n/28 = 14 hosts"
  }
], {"21": "Options matched to the correct selection. Stateless DHCPv6Stateful DHCPv6\nenabled in RA messages with the ipv6 nd other-config-flag command — Enabled on the client with the ipv6 address dhcp command\nclients send only DHCPv6 INFORMATION-REQUEST messages to the server — the M flag is set to 1 in RA messages\nenabled on the client with the ipv6 address autoconfig command — uses the address command to create a pool of addresses for clients", "18": "When the IP address lease time of the DHCP client expires, it sends a DHCPREQUEST unicast message directly to the DHCPv4 server that originally offered the IPv4 address."});

extendSrweExam("L2 Security and WLANs Exam", [
  {
    "n": 34,
    "q": "Refer to the exhibit. The Fa0/2 interface on switch S1 has been configured with the switchport port-security mac-address 0023.189d.6456 command and a workstation has been connected. What could be the reason that the Fa0/2 interface is shutdown?",
    "img": "images/srwe-cp4-q34.png",
    "alt": "Exhibit for question 34",
    "o": [
      "The connection between S1 and PC1 is via a crossover cable.",
      "The Fa0/24 interface of S1 is configured with the same MAC address as the Fa0/2 interface.",
      "S1 has been configured with a switchport port-security aging command.",
      "The MAC address of PC1 that connects to the Fa0/2 interface is not the configured MAC address."
    ],
    "a": [
      3
    ],
    "why": "The security violation counter for Fa0/2 has been incremented (evidenced by the 1 in the SecurityViolation column). The most secure addresses allowed on port Fa0/2 is 1 and that address was manually entered. Therefore, PC1 must have a different MAC address than the one configured for port Fa0/2. Connections between end devices and the switch, as well as connections between a router and a switch, are made with a straight-through cable."
  },
  {
    "n": 35,
    "q": "A network administrator is required to upgrade wireless access to end users in a building. To provide data rates up to 1.3 Gb/s and still be backward compatible with older devices, which wireless standard should be implemented?",
    "o": [
      "802.11n",
      "802.11ac",
      "802.11g",
      "802.11b"
    ],
    "a": [
      1
    ],
    "why": "802.11ac provides data rates up to 1.3 Gb/s and is still backward compatible with 802.11a/b/g/n devices. 802.11g and 802.11n are older standards that cannot reach speeds over 1Gb/s. 802.11ad is a newer standard that can offer theoretical speeds of up to 7 Gb/s."
  },
  {
    "n": 36,
    "q": "Which wireless network topology would be used by network engineers to provide a wireless network for an entire college building?",
    "o": [
      "Ad hoc",
      "Hotspot",
      "Infrastructure",
      "Mixed mode"
    ],
    "a": [
      2
    ],
    "why": "Ad hoc mode (also known as independent basic service set or IBSS) is used in a peer-to-peer wireless network such as when Bluetooth is used. A variation of the ad hoc topology exists when a smart phone or tablet with cellular data access is enabled to create a personal wireless hotspot. Mixed mode allows older wireless NICs to attach to an access point that can use a newer wireless standard."
  },
  {
    "n": 37,
    "q": "What is a wireless security mode that requires a RADIUS server to authenticate wireless users?",
    "o": [
      "Enterprise",
      "Personal",
      "Shared key",
      "WEP"
    ],
    "a": [
      0
    ],
    "why": "WPA and WPA2 come in two types: personal and enterprise. Personal is used in home and small office networks. Shared key allows three different authentication techniques: (1) WEP, (2) WPA, and (3) 802.11i/WPA2. WEP is an encryption method."
  },
  {
    "n": 38,
    "q": "What are two protocols that are used by AAA to authenticate users against a central database of usernames and password? (Choose two.)",
    "o": [
      "NTP",
      "TACACS+",
      "SSH",
      "HTTPS",
      "RADIUS",
      "CHAP"
    ],
    "a": [
      1,
      4
    ],
    "why": "By using TACACS+ or RADIUS, AAA can authenticate users from a database of usernames and passwords stored centrally on a server such as a Cisco ACS server."
  },
  {
    "n": 39,
    "q": "Which three parameters would need to be changed if best practices are being implemented for a home wireless AP? (Choose three.)",
    "o": [
      "SSID",
      "AP password",
      "Antenna frequency",
      "Wireless beacon time",
      "Wireless network password",
      "Wireless client operating system password"
    ],
    "a": [
      0,
      1,
      4
    ],
    "why": "As soon as an AP is taken out of a box, the default device password, SSID, and security parameters (wireless network password) should be set. The frequency of a wireless antenna can be adjusted, but doing so is not required. The beacon time is not normally configured. The wireless client operating system password is not affected by the configuration of a home wireless network."
  },
  {
    "n": 40,
    "q": "As part of the new security policy, all switches on the network are configured to automatically learn MAC addresses for each port. All running configurations are saved at the start and close of every business day. A severe thunderstorm causes an extended power outage several hours after the close of business. When the switches are brought back online, the dynamically learned MAC addresses are retained. Which port security configuration enabled this?",
    "o": [
      "Auto secure MAC addresses",
      "Dynamic secure MAC addresses",
      "Static secure MAC addresses",
      "Sticky secure MAC addresses"
    ],
    "a": [
      3
    ],
    "why": "With sticky secure MAC addressing, the MAC addresses can be either dynamically learned or manually configured and then stored in the address table and added to the running configuration file. In contrast, dynamic secure MAC addressing provides for dynamically learned MAC addressing that is stored only in the address table."
  },
  {
    "n": 41,
    "q": "What device is considered a supplicant during the 802.1X authentication process?",
    "o": [
      "The client that is requesting authentication",
      "The switch that is controlling network access",
      "The authentication server that is performing client authentication",
      "The router that is serving as the default gateway"
    ],
    "a": [
      0
    ],
    "why": "The devices involved in the 802.1X authentication process are as follows:\n- The supplicant, which is the client that is requesting network access\n- The authenticator, which is the switch that the client is connecting to and that is actually controlling physical network access\n- The authentication server, which performs the actual authentication"
  },
  {
    "n": 42,
    "q": "Which type of VLAN-hopping attack may be prevented by designating an unused VLAN as the native VLAN?",
    "o": [
      "DTP spoofing",
      "DHCP spoofing",
      "VLAN double-tagging",
      "DHCP starvation"
    ],
    "a": [
      2
    ],
    "why": "Spoofing DTP messages forces a switch into trunking mode as part of a VLAN-hopping attack, but VLAN double tagging works even if trunk ports are disabled. Changing the native VLAN from the default to an unused VLAN reduces the possibility of this type of attack. DHCP spoofing and DHCP starvation exploit vulnerabilities in the DHCP message exchange.​"
  },
  {
    "n": 43,
    "q": "A technician is configuring the channel on a wireless router to either 1, 6, or 11. What is the purpose of adjusting the channel?",
    "o": [
      "To disable broadcasting of the SSID",
      "To enable different 802.11 standards",
      "To provide stronger security modes",
      "To avoid interference from nearby wireless devices"
    ],
    "a": [
      3
    ],
    "why": "Channels 1, 6, and 11 are selected because they are 5 channels apart. thus minimizing the interference with adjacent channels. A channel frequency can interfere with channels on either side of the main frequency. All wireless devices need to be used on nonadjacent channels."
  },
  {
    "n": 44,
    "q": "While attending a conference, participants are using laptops for network connectivity. When a guest speaker attempts to connect to the network, the laptop fails to display any available wireless networks. The access point must be operating in which mode?",
    "o": [
      "Active",
      "Mixed",
      "Open",
      "Passive"
    ],
    "a": [
      0
    ],
    "why": "Active is a mode used to configure an access point so that clients must know the SSID to connect to the access point. APs and wireless routers can operate in a mixed mode meaning that that multiple wireless standards are supported. Open is an authentication mode for an access point that has no impact on the listing of available wireless networks for a client. When an access point is configured in passive mode, the SSID is broadcast so that the name of wireless network will appear in the listing of available networks for clients."
  },
  {
    "n": 45,
    "q": "A company has recently implemented an 802.11n wireless network. Some users are complaining that the wireless network is too slow. Which solution is the best method to enhance the performance of the wireless network?",
    "o": [
      "Replace the wireless NICs on the computers that are experiencing slow connections.",
      "Split the traffic between the 2.4 GHz and 5 GHz frequency bands.",
      "Disable DHCP on the access point and assign static addresses to the wireless clients.",
      "Upgrade the firmware on the wireless access point."
    ],
    "a": [
      1
    ],
    "why": "Because some users are complaining about the network being too slow, the correct option would be to split the traffic so that there are two networks using different frequencies at the same time. Replacing the wireless NICs will not necessarily correct the network being slow and it could be expensive for the company. DHCP versus static addressing should have no impact of the network being slow and it would be a huge task to have all users assigned static addressing for their wireless connection. Upgrading the firmware on the wireless access point is always a good idea. However, if some of the users are experiencing a slow network connection, it is likely that this would not substantially improve network performance."
  },
  {
    "n": 46,
    "q": "An IT security specialist enables port security on a switch port of a Cisco switch. What is the default violation mode in use until the switch port is configured to use a different violation mode?",
    "o": [
      "Restrict",
      "Disabled",
      "Protect",
      "Shutdown"
    ],
    "a": [
      3
    ],
    "why": "If no violation mode is specified when port security is enabled on a switch port, then the security violation mode defaults to shutdown."
  },
  {
    "n": 47,
    "q": "Which protocol should be used to mitigate the vulnerability of using Telnet to remotely manage network devices?",
    "o": [
      "SCP",
      "SSH",
      "TFTP",
      "SNMP"
    ],
    "a": [
      1
    ],
    "why": "Telnet uses plain text to communicate in a network. The username and password can be captured if the data transmission is intercepted. SSH encrypts data communications between two network devices. TFTP and SCP are used for file transfer over the network. SNMP is used in network management solutions."
  },
  {
    "n": 48,
    "q": "Which statement describes the behavior of a switch when the MAC address table is full?",
    "o": [
      "It treats frames as unknown unicast and floods all incoming frames to all ports on the switch.",
      "It treats frames as unknown unicast and floods all incoming frames to all ports within the local VLAN.",
      "It treats frames as unknown unicast and floods all incoming frames to all ports within the collision domain.",
      "It treats frames as unknown unicast and floods all incoming frames to all ports across multiple switches."
    ],
    "a": [
      1
    ],
    "why": "When the MAC address table is full, the switch treats the frame as an unknown unicast and begins to flood all incoming traffic to all ports only within the local VLAN."
  },
  {
    "n": 49,
    "q": "Which feature on a switch makes it vulnerable to VLAN hopping attacks?",
    "o": [
      "The mixed duplex mode enabled for all ports by default",
      "The limited size of content-addressable memory space",
      "Mixed port bandwidth support enabled for all ports by default",
      "The automatic trunking port feature enabled for all ports by default"
    ],
    "a": [
      3
    ],
    "why": "A VLAN hopping attack enables traffic from one VLAN to be seen by another VLAN without routing. In a basic VLAN hopping attack, the attacker takes advantage of the automatic trunking port feature enabled by default on most switch ports."
  },
  {
    "n": 50,
    "q": "Which feature or configuration on a switch makes it vulnerable to VLAN double-tagging attacks?",
    "o": [
      "Mixed duplex mode enabled for all ports by default",
      "The limited size of content-addressable memory space",
      "The automatic trunking port feature enabled for all ports by default",
      "The native VLAN of the trunking port being the same as a user VLAN"
    ],
    "a": [
      3
    ],
    "why": "A double-tagging (or double-encapsulated) VLAN hopping attack takes advantage of the way that hardware on most switches operates. Most switches perform only one level of 802.1Q de-encapsulation, which allows an attacker to embed a hidden 802.1Q tag inside the frame. This tag allows the frame to be forwarded to a VLAN that the original 802.1Q tag did not specify. An important characteristic of the double-encapsulated VLAN hopping attack is that it works even if trunk ports are disabled, because a host typically sends a frame on a segment that is not a trunk link. This type of attack is unidirectional and works only when the attacker is connected to a port residing in the same VLAN as the native VLAN of the trunk port."
  },
  {
    "n": 51,
    "q": "A network administrator is configuring DAI on a switch with the command ip arp inspection validate src-mac. What is the purpose of this configuration command?",
    "o": [
      "It checks the source MAC address in the Ethernet header against the MAC address table.",
      "It checks the source MAC address in the Ethernet header against the user-configured ARP ACLs.",
      "It checks the source MAC address in the Ethernet header against the target MAC address in the ARP body.",
      "It checks the source MAC address in the Ethernet header against the sender MAC address in the ARP body."
    ],
    "a": [
      3
    ],
    "why": "DAI can be configured to check for both destination or source MAC and IP addresses:\n- Destination MAC - Checks the destination MAC address in the Ethernet header against the target MAC address in the ARP body.\n- Source MAC - Checks the source MAC address in the Ethernet header against the sender MAC address in the ARP body.\n- IP address - Checks the ARP body for invalid and unexpected IP addresses including addresses 0.0.0.0, 255.255.255.255, and all IP multicast addresses."
  },
  {
    "n": 52,
    "q": "Which two commands can be used to enable BPDU guard on a switch? (Choose two.)",
    "o": [
      "S1(config)# spanning-tree bpduguard default",
      "S1(config-if)# spanning-tree bpduguard enable",
      "S1(config-if)# enable spanning-tree bpduguard",
      "S1(config-if)# spanning-tree portfast bpduguard",
      "S1(config)# spanning-tree portfast bpduguard default"
    ],
    "a": [
      1,
      4
    ],
    "why": "BPDU guard can be enabled on all PortFast-enabled ports by using the spanning-tree portfast bpduguard default global configuration command. Alternatively, BPDU guard can be enabled on a PortFast-enabled port through the use of the spanning-tree bpduguard enable interface configuration command."
  },
  {
    "n": 53,
    "q": "On a Cisco 3504 WLC dashboard, which option provides access to the full menu of features?",
    "o": [
      "Rogues",
      "Advanced",
      "Access Points",
      "Network Summary"
    ],
    "a": [
      1
    ],
    "why": "The Cisco 3504 WLC dashboard displays when a user logs into the WLC. It provides some basic settings and menus that users can quickly access to implement a variety of common configurations. By clicking the Advanced button, the user will access the advanced Summary page and access all the features of the WLC."
  },
  {
    "n": 54,
    "q": "Which protocol can be used to monitor the network?",
    "o": [
      "AAA",
      "SNMP",
      "DHCP",
      "RADIUS"
    ],
    "a": [
      1
    ],
    "why": "Simple Network Management Protocol (SNMP) is used to monitor the network."
  },
  {
    "n": 55,
    "q": "A network administrator deploys a wireless router in a small law firm. Employee laptops join the WLAN and receive IP addresses in the 10.0.10.0/24 network. Which service is used on the wireless router to allow the employee laptops to access the internet?",
    "o": [
      "DNS",
      "NAT",
      "DHCP",
      "RADIUS"
    ],
    "a": [
      1
    ],
    "why": "Any address with the 10 in the first octet is a private IPv4 address and cannot be routed on the internet. The wireless router will use a service called Network Address Translation (NAT) to convert private IPv4 addresses to internet-routable IPv4 addresses for wireless devices to gain access to the internet."
  },
  {
    "n": 56,
    "q": "Which step is required before creating a new WLAN on a Cisco 3500 series WLC?",
    "o": [
      "Create a new SSID.",
      "Create a new VLAN interface.",
      "Build or have an SNMP server available.",
      "Build or have a RADIUS server available."
    ],
    "a": [
      1
    ],
    "why": "Each new WLAN configured on a Cisco 3500 series WLC needs its own VLAN interface. Thus it is required that a new VLAN interface to be created first before a new WLAN can be created."
  },
  {
    "n": 57,
    "q": "A network administrator is working to improve WLAN performance on a dual-band wireless router. What is a simple way to achieve a split-the-traffic result?",
    "o": [
      "Require all wireless devices to use the 802.11n standard.",
      "Check and keep the firmware of the wireless router updated.",
      "Make sure that different SSIDs are used for the 2.4 GHz and 5 GHz bands.",
      "Add a Wi-Fi range extender to the WLAN and set the AP and the range extender to serve different bands."
    ],
    "a": [
      2
    ],
    "why": "By default, dual-band routers and APs use the same network name on both the 2.4 GHz band and the 5 GHz band. The simplest way to segment traffic is to rename one of the wireless networks."
  },
  {
    "n": 58,
    "q": "Which access control component, implementation, or protocol controls what users can do on the network?",
    "o": [
      "Authorization",
      "Authentication",
      "Accounting",
      "802.1X"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 59,
    "q": "Which access control component, implementation, or protocol is implemented either locally or as a server-based solution?",
    "o": [
      "Authentication",
      "Authorization",
      "Accounting",
      "802.1X"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 60,
    "q": "Which access control component, implementation, or protocol audits what users actions are performed on the network?",
    "o": [
      "Accounting",
      "Authorization",
      "802.1X",
      "Authentication"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 61,
    "q": "Which access control component, implementation, or protocol restricts LAN access through publicly accessible switch ports?",
    "o": [
      "802.1X",
      "Accounting",
      "Authorization",
      "Authentication"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 62,
    "q": "Which access control component, implementation, or protocol logs EXEC and configuration commands configured by a user?",
    "o": [
      "Accounting",
      "802.1X",
      "Authorization",
      "Authentication"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 63,
    "q": "Which access control component, implementation, or protocol controls who is permitted to access a network?",
    "o": [
      "Authentication",
      "Authorization",
      "Accounting",
      "802.1X"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 64,
    "q": "Which access control component, implementation, or protocol collects and reports usage data?",
    "o": [
      "Accounting",
      "Authorization",
      "802.1X",
      "Authentication"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 65,
    "q": "Which access control component, implementation, or protocol indicates success or failure of a client-requested service with a PASS or FAIL message?",
    "o": [
      "Authorization",
      "Accounting",
      "Authentication",
      "802.1X"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 66,
    "q": "Which access control component, implementation, or protocol is based upon usernames and passwords?",
    "o": [
      "Authentication",
      "Authorization",
      "Accounting",
      "802.1X"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 67,
    "q": "Which type of wireless network uses transmitters to provide coverage over an extensive geographic area?",
    "o": [
      "Wireless wide-area network",
      "Wireless metropolitan-area network",
      "Wireless local-area network",
      "Wireless personal-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 68,
    "q": "Which type of wireless network commonly uses Bluetooth or ZigBee devices?",
    "o": [
      "Wireless personal-area network",
      "Wireless local-area network",
      "Wireless metropolitan-area network",
      "Wireless wide-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 69,
    "q": "Which type of wireless network uses transmitters to provide wireless service over a large urban region?",
    "o": [
      "Wireless metropolitan-area network",
      "Wireless local-area network",
      "Wireless wide-area network",
      "Wireless personal-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 70,
    "q": "Which type of wireless network often makes use of devices mounted on buildings?",
    "o": [
      "Wireless metropolitan-area network",
      "Wireless wide-area network",
      "Wireless local-area network",
      "Wireless personal-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 71,
    "q": "Which type of wireless network is suitable for national and global communications?",
    "o": [
      "Wireless wide-area network",
      "Wireless metropolitan-area network",
      "Wireless local-area network",
      "Wireless personal-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 72,
    "q": "Which type of wireless network uses transmitters to cover a medium-sized network, usually up to 300 feet (91.4 meters)?",
    "o": [
      "Wireless local-area network",
      "Wireless personal-area network",
      "Wireless metropolitan-area network",
      "Wireless wide-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 73,
    "q": "Which type of wireless network is based on the 802.11 standard and a 2.4-GHz or 5-GHz radio frequency?",
    "o": [
      "Wireless local-area network",
      "Wireless metropolitan-area network",
      "Wireless personal-area network",
      "Wireless wide-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 74,
    "q": "Which type of wireless network is suitable for providing wireless access to a city or district?",
    "o": [
      "Wireless metropolitan-area network",
      "Wireless local-area network",
      "Wireless wide-area network",
      "Wireless personal-area network"
    ],
    "a": [
      0
    ]
  },
  {
    "n": 75,
    "q": "Which type of wireless network uses low powered transmitters for a short-range network, usually 20 to 30 ft. (6 to 9 meters)?",
    "o": [
      "Wireless personal-area network",
      "Wireless local-area network",
      "Wireless metropolitan-area network",
      "Wireless wide-area network"
    ],
    "a": [
      0
    ]
  }
], {"31": "A wireless laptop normally does not have an antenna attached unless a repair has recently been implemented. If the wireless NIC is enabled, the correct media, radio, will be used. When the NIC detects an access point, the correct frequency is automatically used."});

extendSrweExam("Routing Concepts and Configuration Exam", [
  {
    "n": 34,
    "q": "Refer to the exhibit. What will the router do with a packet that has a destination IP address of 192.168.12.227?",
    "img": "images/srwe-cp5-q34.jpg",
    "alt": "Exhibit for question 34",
    "o": [
      "Drop the packet.",
      "Send the packet out the Serial0/0/0 interface.",
      "Send the packet out the GigabitEthernet0/0 interface.",
      "Send the packet out the GigabitEthernet0/1 interface."
    ],
    "a": [
      1
    ],
    "why": "After a router determines the destination network by ANDing the destination IP address with the subnet mask, the router examines the routing table for the resulting destination network number. When a match is found, the packet is sent to the interface associated with the network number. When no routing table entry is found for the particular network, the default gateway or gateway of last resort (if configured or known) is used. If there is no gateway of last resort, the packet is dropped. In this instance, the 192.168.12.224 network is not found in the routing table and the router uses the gateway of last resort. The gateway of last resort is the IP address of 209.165.200.226. The router knows this is an IP address that is associated with the 209.165.200.224 network. The router then proceeds to transmit the packet out the Serial0/0/0 interface, or the interface that is associated with 209.165.200.224."
  },
  {
    "n": 35,
    "q": "Refer to the exhibit. What command would be used to configure a static route on R1 so that traffic from both LANs can reach the 2001:db8:1:4::/64 remote network?",
    "img": "images/srwe-cp5-q35.jpg",
    "alt": "Exhibit for question 35",
    "o": [
      "ipv6 route ::/0 serial0/0/0",
      "ipv6 route 2001:db8:1:4::/64 2001:db8:1:3::1",
      "ipv6 route 2001:db8:1:4::/64 2001:db8:1:3::2",
      "ipv6 route 2001:db8:1::/65 2001:db8:1:3::1"
    ],
    "a": [
      2
    ],
    "why": "To configure an IPv6 static route, use the ipv6 route command followed by the destination network. Then add either the IP address of the adjacent router or the interface R1 will use to transmit a packet to the 2001:db8:1:4::/64 network."
  },
  {
    "n": 36,
    "q": "Refer to the exhibit. Which default static route command would allow R1 to potentially reach all unknown networks on the Internet?",
    "img": "images/srwe-cp5-q36.gif",
    "alt": "Exhibit for question 36",
    "o": [
      "R1(config)# ipv6 route 2001:db8:32::/64 G0/0",
      "R1(config)# ipv6 route ::/0 G0/0 fe80::2",
      "R1(config)# ipv6 route ::/0 G0/1 fe80::2",
      "R1(config)# ipv6 route 2001:db8:32::/64 G0/1 fe80::2"
    ],
    "a": [
      2
    ],
    "why": "To route packets to unknown IPv6 networks a router will need an IPv6 default route. The static route ipv6 route ::/0 G0/1 fe80::2 will match all networks and send packets out the specified exit interface G0/1 toward R2."
  },
  {
    "n": 37,
    "q": "Match the characteristic to the corresponding type of routing.",
    "match": [
      [
        "typically used on stub networks",
        "static routing"
      ],
      [
        "less routing overhead",
        "static routing"
      ],
      [
        "new networks are added automatically to the routing table",
        "dynamic routing"
      ],
      [
        "best choice for large networks",
        "dynamic routing"
      ],
      [
        "not suitable for topologies where more than one router is required",
        "static routing"
      ]
    ]
  },
  {
    "n": 38,
    "q": "On which two routers would a default static route be configured? (Choose two.)",
    "o": [
      "stub router connection to the rest of the corporate or campus network",
      "any router where a backup route to dynamic routing is needed for reliability",
      "edge router connection to the ISP",
      "any router running an IOS prior to 12.0",
      "the router that serves as the gateway of last resort"
    ],
    "a": [
      0,
      2
    ],
    "why": "A stub router or an edge router connected to an ISP has only one other router as a connection. A default static route works in those situations because all traffic will be sent to one destination. The destination router is the gateway of last resort. The default route is not configured on the gateway, but on the router sending traffic to the gateway. The router IOS does not matter."
  },
  {
    "n": 39,
    "q": "Refer to the exhibit.\nWhat does R1 use as the MAC address of the destination when constructing the frame that will go from R1 to Server B?",
    "img": "images/srwe-cp5-q39.jpg",
    "alt": "Exhibit for question 39",
    "o": [
      "If the destination MAC address that corresponds to the IPv4 address is not in the ARP cache, R1 sends an ARP request.",
      "The packet is encapsulated into a PPP frame, and R1 adds the PPP destination address to the frame.",
      "R1 uses the destination MAC address of S1.",
      "R1 leaves the field blank and forwards the data to the PC."
    ],
    "a": [
      0
    ],
    "why": "Communication inside a local network uses Address Resolution Protocol to obtain a MAC address from a known IPv4 address. A MAC address is needed to construct the frame in which the packet is encapsulated."
  },
  {
    "n": 40,
    "q": "Refer to the exhibit. This network has two connections to the ISP, one via router C and one via router B. The serial link between router A and router C supports EIGRP and is the primary link to the Internet. If the primary link fails, the administrator needs a floating static route that avoids recursive route lookups and any potential next-hop issues caused by the multiaccess nature of the Ethernet segment with router B. What should the administrator configure?",
    "img": "images/srwe-cp5-q40.png",
    "alt": "Exhibit for question 40",
    "o": [
      "Create a static route pointing to Fa0/0 with an AD of 1.",
      "Create a static route pointing to 10.1.1.1 with an AD of 1.",
      "Create a static route pointing to 10.1.1.1 with an AD of 95.",
      "Create a fully specified static route pointing to Fa0/0 with an AD of 1.",
      "Create a fully specified static route pointing to Fa0/0 with an AD of 95."
    ],
    "a": [
      4
    ],
    "why": "A floating static route is a static route with an administrative distance higher than that of another route already in the routing table. If the route in the table disappears, the floating static route will be put into the routing table in its place. Internal EIGRP has an AD of 90, so a floating static route in this scenario would need to have an AD higher than 90. Also, when creating a static route to a multiaccess interface like a FastEthernet segment a fully specified route should be used, with both a next-hop IP address and an exit interface. This prevents the router from doing a recursive lookup, but still ensures the correct next-hop device on the multiaccess segment forwards the packet."
  },
  {
    "n": 41,
    "q": "What happens to a static route entry in a routing table when the outgoing interface associated with that route goes into the down state?",
    "o": [
      "The static route is removed from the routing table.",
      "The router polls neighbors for a replacement route.",
      "The static route remains in the table because it was defined as static.",
      "The router automatically redirects the static route to use another interface."
    ],
    "a": [
      0
    ],
    "why": "When the interface associated with a static route goes down, the router will remove the route because it is no longer valid."
  },
  {
    "n": 42,
    "q": "Which value in a routing table represents trustworthiness and is used by the router to determine which route to install into the routing table when there are multiple routes toward the same destination?",
    "o": [
      "administrative distance",
      "metric",
      "outgoing interface",
      "routing protocol"
    ],
    "a": [
      0
    ],
    "why": "The administrative distance represents the trustworthiness of a particular route. The lower an administrative distance, the more trustworthy the learned route is. When a router learns multiple routes toward the same destination, the router uses the administrative distance value to determine which route to place into the routing table. A metric is used by a routing protocol to compare routes received from the routing protocol. An exit interface is the interface used to send a packet in the direction of the destination network. A routing protocol is used to exchange routing updates between two or more adjacent routers."
  },
  {
    "n": 43,
    "q": "Consider the following command:\nip route 192.168.10.0 255.255.255.0 10.10.10.2 5\nWhat does the 5 at the end of the command signify?",
    "o": [
      "metric",
      "exit interface",
      "administrative distance",
      "maximum number of hops to the 192.168.10.0/24 network"
    ],
    "a": [
      2
    ],
    "why": "The 5 at the end of the command signifies administrative distance. This value is added to floating static routes or routes that only appear in the routing table when the preferred route has gone down. The 5 at the end of the command signifies administrative distance configured for the static route. This value indicates that the floating static route will appear in the routing table when the preferred route (with an administrative distance less than 5) is down."
  },
  {
    "n": 44,
    "q": "When would it be more beneficial to use a dynamic routing protocol instead of static routing?",
    "o": [
      "in an organization with a smaller network that is not expected to grow in size",
      "on a stub network that has a single exit point",
      "in an organization where routers suffer from performance issues",
      "on a network where there is a lot of topology changes"
    ],
    "a": [
      3
    ],
    "why": "Dynamic routing protocols consume more router resources, are suitable for larger networks, and are more useful on networks that are growing and changing."
  },
  {
    "n": 45,
    "q": "Which route would be used to forward a packet with a source IP address of 192.168.10.1 and a destination IP address of 10.1.1.1?",
    "o": [
      "C 192.168.10.0/30 is directly connected, GigabitEthernet0/1",
      "S 10.1.0.0/16 is directly connected, GigabitEthernet0/0",
      "O 10.1.1.0/24 [110/65] via 192.168.200.2, 00:01:20, Serial0/1/0",
      "S* 0.0.0.0/0 [1/0] via 172.16.1.1"
    ],
    "a": [
      2
    ],
    "why": "Even though OSPF has a higher administrative distance value (less trustworthy), the best match is the route in the routing table that has the most number of far left matching bits."
  },
  {
    "n": 46,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, as a backup route to a static route in the routing table, the \"distance\" command is used with ......",
    "o": [
      "an administrative distance of 2.",
      "a destination host route with a /128 prefix.",
      "the next-hop address of two different adjacent routers.",
      "the \"show ipv6 route static\" command."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 47,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, as a backup route to a static route in the routing table, the \"distance\" command is used with ......",
    "o": [
      "an administrative distance of 2.",
      "a destination host route with a /128 prefix.",
      "the \"show ipv6 route static\" command.",
      "the interface type and interface number."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 48,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, the installation of the route can be verified with ......",
    "o": [
      "the \"show ipv6 route static\" command.",
      "a destination host route with a /128 prefix.",
      "an administrative distance of 2.",
      "the interface type and interface number."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 49,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, it is first necessary to configure ......",
    "o": [
      "the \"ipv6 unicast-routing\" command.",
      "the next-hop address of two different adjacent routers.",
      "an administrative distance of 2.",
      "a directly connected multiaccess network."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 50,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, it is first necessary to configure ......",
    "o": [
      "the \"ipv6 unicast-routing\" command.",
      "the next-hop address of two different adjacent routers.",
      "an administrative distance of 2.",
      "an IPv6 link-local address on the adjacent router."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 51,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, the next-hop address can be ......",
    "o": [
      "an IPv6 link-local address on the adjacent router.",
      "the interface type and interface number.",
      "the \"show ipv6 route static\" command.",
      "a destination host route with a /128 prefix."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 52,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, the next-hop address can be ......",
    "o": [
      "an IPv6 link-local address on the adjacent router.",
      "the interface type and interface number.",
      "the \"show ipv6 route static\" command.",
      "::/0."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 53,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, a fully-specified configuration should be used with ......",
    "o": [
      "a directly connected multiaccess network.",
      "::/0.",
      "the \"ipv6 unicast-routing\" command.",
      "the next-hop address of two different adjacent routers."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 54,
    "q": "What characteristic completes the following statement?\nWhen an IPv6 static route is configured, the installation of the route can be verified with ......",
    "o": [
      "the \"show ipv6 route static\" command.",
      "the interface type and interface number.",
      "the \"ipv6 unicast-routing\" command.",
      "the next-hop address of two different adjacent routers."
    ],
    "a": [
      0
    ]
  },
  {
    "n": 55,
    "q": "Refer to the exhibit. Which set of commands will configure static routes that will allow the Park and the Alta routers to a) forward packets to each LAN and b) direct all other traffic to the Internet?",
    "img": "images/srwe-cp5-q55.png",
    "alt": "Exhibit for question 55",
    "o": [
      "Park(config)# ip route 0.0.0.0 0.0.0.0 192.168.14.1\nAlta(config)# ip route 10.0.234.0 255.255.255.0 192.168.14.2\nAlta(config)# ip route 0.0.0.0 0.0.0.0 s0/0/0",
      "Park(config)# ip route 0.0.0.0 0.0.0.0 192.168.14.1\nAlta(config)# ip route 10.0.234.0 255.255.255.0 192.168.14.2\nAlta(config)# ip route 198.18.222.0 255.255.255.255 s0/0/0",
      "Park(config)# ip route 172.16.67.0 255.255.255.0 192.168.14.1\nPark(config)# ip route 0.0.0.0 0.0.0.0 192.168.14.1\nAlta(config)# ip route 10.0.234.0 255.255.255.0 192.168.14.2",
      "Park(config)# ip route 172.16.67.0 255.255.255.0 192.168.14.1\nAlta(config)# ip route 10.0.234.0 255.255.255.0 192.168.14.2\nAlta(config)# ip route 0.0.0.0 0.0.0.0 s0/0/1"
    ],
    "a": [
      0
    ],
    "why": "The LAN connected to the router Park is a stub network, therefore, a default route should be used to forward network traffic destined to non-local networks. The router Alta connects to both the internet and the Park router, it would require two static routes configured, one toward the internet and the other toward the LAN connected to the router Park."
  }
], {});
