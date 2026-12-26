window.COURSES = [
 {
  "course": "SRWE",
  "quizzes": [
   {
    "module": "Module 1: Basic Device Configuration",
    "title": "1.5.11 Questions",
    "questions": [
     {
      "q": "Which command will display a summary of all IPv6-enabled interfaces on a router that includes the IPv6 address and operational status?",
      "o": [
       "show ip interface brief",
       "show ipv6 route",
       "show ipv6 interface brief",
       "show running-config interface"
      ],
      "a": [
       2
      ],
      "why": "It gives a short summary of IPv6 interfaces, their addresses and status."
     },
     {
      "q": "When verifying routes, what code is used to identify directly connected routes in the routing table?",
      "o": [
       "L",
       "R",
       "D",
       "C"
      ],
      "a": [
       3
      ],
      "why": "C marks a network plugged directly into the router."
     },
     {
      "q": "Which command will display packet flow counts, collisions, and buffer failures on an interface?",
      "o": [
       "show ip interface",
       "show interface",
       "show running-config interface"
      ],
      "a": [
       1
      ],
      "why": "It shows detailed traffic and error counts."
     },
     {
      "q": "An IPv6-enabled interface is required to have which type of address?",
      "o": [
       "Static",
       "Global unicast",
       "Loopback",
       "Link-local"
      ],
      "a": [
       3
      ],
      "why": "IPv6 needs a link-local address to work on the local connection."
     },
     {
      "q": "What character is used to enable the filtering of commands?",
      "o": [
       "Colon :",
       "Pipe |",
       "Semi colon ;",
       "Comma ,"
      ],
      "a": [
       1
      ],
      "why": "The pipe goes after a show command, followed by the filter."
     },
     {
      "q": "Which filtering expression will show all output lines starting from the line matching the filtering expression?",
      "o": [
       "Section",
       "Begin",
       "Include"
      ],
      "a": [
       1
      ],
      "why": "Begin starts at the first match and shows everything after it."
     }
    ]
   },
   {
    "module": "Module 1: Basic Device Configuration",
    "title": "1.6.4 Module Quiz",
    "questions": [
     {
      "q": "Which tasks can be accomplished by using the command history feature? (Choose two.)",
      "o": [
       "View a list of commands entered in a previous session.",
       "Recall up to 15 command lines by default.",
       "Set the command history buffer size.",
       "Recall previously entered commands.",
       "Save command lines in a log file for future reference."
      ],
      "a": [
       2,
       3
      ],
      "why": "History lets you reuse earlier commands and change how many are kept."
     },
     {
      "q": "Which statement describes the system LED operation on Cisco Catalyst switches? (Choose two.)",
      "o": [
       "If the LED is blinking green, the system is operating normally.",
       "If the LED is amber, the system is not powered on.",
       "If the LED is blinking amber, the switch is performing POST.",
       "If the LED is amber, the system is receiving power but it is not functioning properly."
      ],
      "a": [
       0,
       3
      ],
      "why": "Green means normal. Amber means powered but faulty."
     },
     {
      "q": "Which type of Ethernet cable would be used to connect one switch to another switch when neither switch supports the auto-MDIX feature?",
      "o": [
       "Straight-through",
       "Crossover",
       "Coaxial",
       "Rollover"
      ],
      "a": [
       1
      ],
      "why": "Like devices need a crossover cable."
     },
     {
      "q": "What advantage does SSH offer over Telnet?",
      "o": [
       "Encryption",
       "More connection lines",
       "Connection-oriented services",
       "Username and password authentication"
      ],
      "a": [
       0
      ],
      "why": "SSH scrambles the data sent. Telnet sends it as readable text."
     },
     {
      "q": "A network administrator has configured VLAN 99 as the management VLAN and has configured it with an IP address and subnet mask. The administrator issues the show interface vlan 99 command and notices that the line protocol is down. Which action can change the state of the line protocol to up?",
      "o": [
       "Connect a host to an interface associated with VLAN 99.",
       "Configure a default gateway.",
       "Remove all access ports from VLAN 99.",
       "Configure a transport input method on the vty lines."
      ],
      "a": [
       0
      ],
      "why": "The VLAN interface comes up when the VLAN has an active port."
     },
     {
      "q": "Which statement describes SVIs?",
      "o": [
       "An SVI is created automatically for each VLAN on a multilayer switch.",
       "Creating an SVI automatically creates an associated VLAN",
       "A default SVI is created for VLAN 1 for switch administration.",
       "An SVI can only be created for the management VLAN."
      ],
      "a": [
       2
      ],
      "why": "VLAN 1 has one by default for managing the switch."
     },
     {
      "q": "Which prompt is displayed when a network administrator successfully accesses the boot loader on a switch to recover from a system crash?",
      "o": [
       "System:",
       "System#",
       "Switch:",
       "Switch#"
      ],
      "a": [
       2
      ],
      "why": "The boot loader uses the switch: prompt."
     },
     {
      "q": "Which router bootup sequence is correct?",
      "o": [
       "1) POST and load Cisco IOS  2) load startup configuration or setup mode  3) load bootstrap",
       "1) POST and load bootstrap  2) load startup configuration or setup mode  3) load Cisco IOS",
       "1) POST and load startup configuration  2) load bootstrap  3) load Cisco IOS",
       "1) POST and load bootstrap  2) load Cisco IOS  3) load startup configuration or setup mode"
      ],
      "a": [
       3
      ],
      "why": "Hardware test, then the operating system, then settings."
     },
     {
      "q": "What is the first action in the boot sequence when a switch is powered on?",
      "o": [
       "Load the default Cisco IOS software",
       "Load boot loader software",
       "Low-level CPU initialization",
       "Load a power-on self-test program"
      ],
      "a": [
       3
      ],
      "why": "The self-test (POST) runs first."
     },
     {
      "q": "What must an administrator have in order to reset a lost password on a router?",
      "o": [
       "A TFTP server",
       "A crossover cable",
       "Access to another router",
       "Physical access to the router"
      ],
      "a": [
       3
      ],
      "why": "Recovery is done through the console port."
     },
     {
      "q": "When configuring a switch for SSH access, what other command that is associated with the login local command is required to be entered on the switch?",
      "o": [
       "enable secret password",
       "password password",
       "username username secret secret",
       "login block-for seconds attempts number within seconds"
      ],
      "a": [
       2
      ],
      "why": "login local checks usernames stored on the device."
     },
     {
      "q": "Which command will provide information about the status of all interfaces including the number of giants, runts, and collisions on the interface?",
      "o": [
       "show interfaces",
       "show ip interface brief",
       "show history",
       "show running-config"
      ],
      "a": [
       0
      ],
      "why": "It gives the most detailed interface counts."
     }
    ]
   },
   {
    "module": "Module 2: Switching Concepts",
    "title": "2.2.4 Switching Domains",
    "questions": [
     {
      "q": "Which port speed will be autonegotiated between a host with a 1 Gbps NIC connecting to a Cisco Catalyst 2960 switch with a 100 Mbps port?",
      "o": [
       "10 Mbps",
       "100 Mbps",
       "1 Gbps",
       "10 Gbps"
      ],
      "a": [
       1
      ],
      "why": "Both ends use the highest speed they share."
     },
     {
      "q": "Which device separates broadcast domains?",
      "o": [
       "Access point",
       "Hub",
       "Router",
       "Switch"
      ],
      "a": [
       2
      ],
      "why": "Routers do not pass broadcasts between networks."
     },
     {
      "q": "Which two special characteristics do LAN switches use to alleviate network congestion? (Choose two.)",
      "o": [
       "Fast port speeds",
       "Fast internal switching",
       "Low port densities",
       "Small frame buffers"
      ],
      "a": [
       0,
       1
      ],
      "why": "Quick ports and quick internal handling stop data piling up."
     }
    ]
   },
   {
    "module": "Module 2: Switching Concepts",
    "title": "2.3.2 Module Quiz",
    "questions": [
     {
      "q": "Which statement is true about broadcast and collision domains?",
      "o": [
       "Adding a router to a network will increase the size of the collision domain.",
       "The size of the collision domain can be reduced by adding hubs to a network.",
       "The more interfaces a router has the larger the resulting broadcast domain.",
       "Adding a switch to a network will increase the size of the broadcast domain."
      ],
      "a": [
       3
      ],
      "why": "Switches pass broadcasts on, so the broadcast area grows."
     },
     {
      "q": "What is one function of a Layer 2 switch?",
      "o": [
       "Forwards data based on logical addressing",
       "Duplicates the electrical signal of each frame to every port",
       "Learns the port assigned to a host by examining the destination MAC address",
       "Determines which interface is used to forward a frame based on the destination MAC address"
      ],
      "a": [
       3
      ],
      "why": "It looks up the destination hardware (MAC) address to pick a port."
     },
     {
      "q": "What is the significant difference between a hub and a Layer 2 LAN switch?",
      "o": [
       "A hub divides collision domains, and a switch divides broadcast domains.",
       "A switch creates many smaller collision domains, and a hub increases the size of a single collision domain.",
       "Each port of a hub is a collision domain, and each port of a switch is a broadcast domain.",
       "A hub forwards frames, and a switch forwards only packets."
      ],
      "a": [
       1
      ],
      "why": "Each switch port is its own collision area."
     },
     {
      "q": "What will a Cisco LAN switch do if it receives an incoming frame and the destination MAC address is not listed in the MAC address table?",
      "o": [
       "Drop the frame.",
       "Send the frame to the default gateway address.",
       "Use ARP to resolve the port that is related to the frame.",
       "Forward the frame out all ports except the port where the frame is received."
      ],
      "a": [
       3
      ],
      "why": "It sends to every other port to find the device."
     },
     {
      "q": "Which switch characteristic helps alleviate network congestion when a 10 Gbps port is forwarding data to a 1 Gbps port?",
      "o": [
       "Fast internal switching",
       "High port density",
       "Fast port speed",
       "Frame buffering"
      ],
      "a": [
       3
      ],
      "why": "Buffers hold data until the slower port can send it."
     },
     {
      "q": "Which switching method makes use of the FCS value?",
      "o": [
       "Broadcast",
       "Cut-through",
       "Large frame buffer",
       "Store-and-forward"
      ],
      "a": [
       3
      ],
      "why": "It checks the whole frame for errors before sending."
     },
     {
      "q": "What does the term \"port density\" represent for an Ethernet switch?",
      "o": [
       "The memory space that is allocated to each switch port",
       "The number of available ports",
       "The numbers of hosts that are connected to each switch port",
       "The speed of each port"
      ],
      "a": [
       1
      ],
      "why": "It means how many ports the switch has."
     },
     {
      "q": "Which information does a switch use to keep the MAC address table information current?",
      "o": [
       "The destination MAC address and the incoming port",
       "The destination MAC address and the outgoing port",
       "The source and destination MAC addresses and the incoming port",
       "The source and destination MAC addresses and the outgoing port",
       "The source MAC address and the incoming port",
       "The source MAC address and the outgoing port"
      ],
      "a": [
       4
      ],
      "why": "It learns who sent the frame and where it came in."
     },
     {
      "q": "Which two statements are true about half-duplex and full-duplex communications? (Choose two.)",
      "o": [
       "Full duplex offers 100 percent potential use of the bandwidth.",
       "Half duplex has only one channel.",
       "All modern NICs support both half-duplex and full-duplex communication.",
       "Full duplex allows both ends to transmit and receive simultaneously.",
       "Full duplex increases the effective bandwidth."
      ],
      "a": [
       3,
       4
      ],
      "why": "Both ends can send at once, which gives more usable capacity."
     },
     {
      "q": "Which type of address does a switch use to build the MAC address table?",
      "o": [
       "Destination IP address",
       "Source IP address",
       "Destination MAC address",
       "Source MAC address"
      ],
      "a": [
       3
      ],
      "why": "It learns from the sender's MAC address."
     },
     {
      "q": "Which option correctly describes a switching method?",
      "o": [
       "Cut-through: makes a forwarding decision after receiving the entire frame",
       "Store-and-forward: forwards the frame immediately after examining its destination MAC address",
       "Cut-through: provides the flexibility to support any mix of Ethernet speeds",
       "Store-and-forward: ensures that the frame is free of physical and data-link errors"
      ],
      "a": [
       3
      ],
      "why": "It receives and checks the whole frame first."
     },
     {
      "q": "Which network device can serve as a boundary to divide a Layer 2 broadcast domain?",
      "o": [
       "Router",
       "Ethernet bridge",
       "Ethernet hub",
       "Access point"
      ],
      "a": [
       0
      ],
      "why": "Routers block broadcasts."
     },
     {
      "q": "What is the purpose of frame buffers on a switch?",
      "o": [
       "They provide a basic security scan on received frames.",
       "They provide temporary storage of the frame checksum.",
       "They execute checksum values before transmission.",
       "They hold traffic, thus alleviating network congestion."
      ],
      "a": [
       3
      ],
      "why": "They store waiting data so it is not dropped."
     },
     {
      "q": "Which network device can be used to eliminate collisions on an Ethernet network?",
      "o": [
       "Firewall",
       "Hub",
       "Router",
       "Switch"
      ],
      "a": [
       3
      ],
      "why": "A switch gives each device its own link."
     }
    ]
   },
   {
    "module": "Module 3: VLANs",
    "title": "3.1.5 Overview of VLANs",
    "questions": [
     {
      "q": "True or False? VLANs improve network performance by segmenting broadcast domains.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ],
      "why": "Smaller broadcast areas mean less unwanted traffic."
     },
     {
      "q": "True or False? VLANs can improve security by isolating sensitive data from the rest of the network.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ],
      "why": "Separate VLANs keep groups apart."
     },
     {
      "q": "Which type of VLAN is assigned to 802.1Q trunk ports to carry untagged traffic?",
      "o": [
       "Default",
       "Native",
       "Data",
       "Management"
      ],
      "a": [
       1
      ],
      "why": "Untagged frames on a trunk belong to the native VLAN."
     },
     {
      "q": "True or False? It is a best practice to configure the native VLAN as VLAN 1.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "Use an unused VLAN instead of VLAN 1 for safety."
     },
     {
      "q": "Which is true of VLAN 1? (Choose all that apply.)",
      "o": [
       "All switch ports are assigned to VLAN 1 by default.",
       "The native VLAN is VLAN 1 by default.",
       "The management VLAN is VLAN 1 by default.",
       "VLAN 1 cannot be renamed or deleted."
      ],
      "a": [
       0,
       1,
       2,
       3
      ],
      "why": "VLAN 1 is the built-in default for all of these."
     }
    ]
   },
   {
    "module": "Module 3: VLANs",
    "title": "3.2.9 Multi-Switch VLANs",
    "questions": [
     {
      "q": "Exhibit: PC1-PC3 are on a left switch and PC4-PC6 on a right switch, joined through a middle switch. PC1 and PC4 are in VLAN 10, PC2 and PC5 in VLAN 20, PC3 and PC6 in VLAN 30. PC1 sends an ARP broadcast frame. Which PC will receive it?",
      "o": [
       "PC4",
       "PC2",
       "PC6",
       "PC3",
       "PC5"
      ],
      "a": [
       0
      ],
      "why": "A broadcast stays inside its own VLAN. Only PC4 shares VLAN 10 with PC1."
     },
     {
      "q": "Exhibit: PC1 is in VLAN 10. PC2, PC3, PC4 and PC6 are in VLAN 30. PC5 is in VLAN 20. PC2 sends an ARP broadcast frame. Which PCs will receive it? (Choose all that apply.)",
      "o": [
       "PC6",
       "PC3",
       "PC4",
       "PC5",
       "PC1"
      ],
      "a": [
       0,
       1,
       2
      ],
      "why": "PC3, PC4 and PC6 are in VLAN 30, the same as PC2."
     },
     {
      "q": "Exhibit: PC1, PC4 and PC6 are in VLAN 30. PC2 is in VLAN 20. PC3 and PC5 are in VLAN 10. PC3 sends an ARP broadcast frame. Which PC will receive it?",
      "o": [
       "PC2",
       "PC6",
       "PC4",
       "PC5",
       "PC1"
      ],
      "a": [
       3
      ],
      "why": "PC5 is the only other PC in VLAN 10."
     }
    ]
   },
   {
    "module": "Module 3: VLANs",
    "title": "3.5.6 Dynamic Trunking Protocol",
    "questions": [
     {
      "q": "True or false? DTP is an open standard IEEE protocol that specifies auto negotiation of switch trunk links.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "DTP belongs to Cisco. It is not an IEEE open standard."
     },
     {
      "q": "What is the default switchport mode for Cisco Catalyst switches?",
      "o": [
       "Access",
       "Trunk",
       "Dynamic auto",
       "Dynamic desirable"
      ],
      "a": [
       2
      ],
      "why": "Dynamic auto is the default. It waits for the other side to ask for a trunk."
     },
     {
      "q": "True or false? Two switchports on a link both configured as dynamic auto will successfully negotiate a trunk.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "Both sides wait, so neither one starts the trunk. The link stays an access link."
     },
     {
      "q": "Which two DTP modes will form a trunk with an interface that is configured as dynamic auto? (Choose two.)",
      "o": [
       "Access",
       "Trunk",
       "Dynamic auto",
       "Dynamic desirable"
      ],
      "a": [
       1,
       3
      ],
      "why": "Trunk and dynamic desirable both ask the other side to form a trunk."
     }
    ]
   },
   {
    "module": "Module 3: VLANs",
    "title": "3.6.4 Module Quiz",
    "questions": [
     {
      "q": "What happens to a port that is associated with VLAN 10 when the administrator deletes VLAN 10 from the switch?",
      "o": [
       "The port becomes inactive.",
       "The port goes back to the default VLAN.",
       "The port automatically associates itself with the native VLAN.",
       "The port creates the VLAN again."
      ],
      "a": [
       0
      ],
      "why": "The port cannot pass traffic until its VLAN exists again or it is moved."
     },
     {
      "q": "In which memory location are the VLAN configurations of normal range VLANs stored on a Catalyst switch?",
      "o": [
       "Flash",
       "NVRAM",
       "RAM",
       "ROM"
      ],
      "a": [
       0
      ],
      "why": "They are saved in the vlan.dat file in flash."
     },
     {
      "q": "A trunk link between a Cisco switch and another vendor's switch is failing, and the switches are not negotiating a trunk. What is a probable cause?",
      "o": [
       "Both switches are in trunk mode.",
       "Both switches are in nonegotiate mode.",
       "Switches from other vendors do not support DTP.",
       "DTP frames are flooding the entire network."
      ],
      "a": [
       2
      ],
      "why": "DTP belongs to Cisco, so other brands cannot use it."
     },
     {
      "q": "What is the purpose of the vlan.dat file on a switch?",
      "o": [
       "It holds the running configuration.",
       "It holds the saved configuration.",
       "It holds the VLAN database.",
       "It holds the operating system."
      ],
      "a": [
       2
      ],
      "why": "It lists the VLAN numbers and names."
     },
     {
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
      "why": "Stray untagged traffic then does not compete with user traffic."
     },
     {
      "q": "When a Cisco switch receives untagged frames on a 802.1Q trunk port, which VLAN ID is the traffic switched to by default?",
      "o": [
       "Unused VLAN ID",
       "Native VLAN ID",
       "Data VLAN ID",
       "Management VLAN ID"
      ],
      "a": [
       1
      ],
      "why": "Untagged frames on a trunk go to the native VLAN."
     },
     {
      "q": "Which two types of point-to-point connections utilize VLAN trunking? (Choose two.)",
      "o": [
       "Between two switches that utilize multiple VLANs",
       "Between a switch and a client PC",
       "Between a switch and a server that has an 802.1Q NIC",
       "Between a switch and a network printer",
       "Between two switches that share a common VLAN"
      ],
      "a": [
       0,
       2
      ],
      "why": "A trunk is used when one link must carry several VLANs."
     },
     {
      "q": "What are three primary benefits of using VLANs? (Choose three.)",
      "o": [
       "Security",
       "A reduction in the number of trunk links",
       "Cost reduction",
       "End user satisfaction",
       "Improved IT Staff efficiency"
      ],
      "a": [
       0,
       2,
       4
      ],
      "why": "VLANs improve safety, save money and make management easier."
     },
     {
      "q": "On a Cisco switch, where is extended range VLAN information stored?",
      "o": [
       "Running configuration file",
       "Startup configuration file",
       "NVRAM",
       "Flash"
      ],
      "a": [
       0
      ],
      "why": "VLANs 1006 to 4094 are kept in the running configuration, not in vlan.dat."
     },
     {
      "q": "In which location are the normal range VLANs stored on a Cisco switch by default?",
      "o": [
       "Flash memory",
       "Startup-config",
       "Running-config",
       "RAM"
      ],
      "a": [
       0
      ],
      "why": "They are in vlan.dat in flash memory."
     },
     {
      "q": "Which distinct type of VLAN is used by an administrator to access and configure a switch?",
      "o": [
       "Default VLAN",
       "Native VLAN",
       "Data VLAN",
       "Management VLAN"
      ],
      "a": [
       3
      ],
      "why": "It is used to reach the switch remotely for setup."
     },
     {
      "q": "For what reason would a network administrator use the show interfaces trunk command on a switch?",
      "o": [
       "To view the native VLAN",
       "To examine DTP negotiation as it occurs",
       "To verify port association with a particular VLAN",
       "To display an IP address for any existing VLAN"
      ],
      "a": [
       0
      ],
      "why": "The command lists trunk ports, their native VLAN and allowed VLANs."
     },
     {
      "q": "Where is the vlan.dat file stored on a switch?",
      "o": [
       "In RAM",
       "In NVRAM",
       "In flash memory",
       "On the externally attached storage media or internal hard drive"
      ],
      "a": [
       2
      ],
      "why": "It stays in flash memory."
     },
     {
      "q": "If an organization is changing to include Cisco IP phones in its network, what design feature must be considered to ensure voice quality?",
      "o": [
       "Voice traffic needs to be tagged with the native VLAN.",
       "A separate VLAN is needed for voice traffic.",
       "Additional switch ports that are dedicated to Cisco IP phones are required.",
       "Voice traffic and data traffic require separate trunk links between switches."
      ],
      "a": [
       1
      ],
      "why": "A separate voice VLAN lets the switch give calls priority."
     },
     {
      "q": "A Cisco switch allows VLANs 10 and 20 across trunk port Fa0/5. What is the effect of issuing switchport trunk allowed vlan 30 on Fa0/5?",
      "o": [
       "It allows VLANs 1 to 30 on Fa0/5.",
       "It allows VLANs 10, 20, and 30 on Fa0/5.",
       "It allows only VLAN 30 on Fa0/5.",
       "It allows a native VLAN of 30 to be implemented on Fa0/5."
      ],
      "a": [
       2
      ],
      "why": "The command replaces the old list instead of adding to it."
     }
    ]
   },
   {
    "module": "Module 4: Inter-VLAN Routing",
    "title": "4.1.5 Inter-VLAN Routing",
    "questions": [
     {
      "q": "Refer to the three scenario diagrams (A: a Layer 3 switch with virtual VLAN interfaces; B: legacy routing; C: router-on-a-stick). Which statements best describe the types of inter-VLAN routing? (Choose all that apply.)",
      "o": [
       "Scenario B and C are both Router-on-a-stick inter-VLAN solutions.",
       "Scenario A is a Layer 3 inter-VLAN solution.",
       "Scenario C is a router-on-a-stick inter-VLAN solution.",
       "Scenario A is a legacy inter-VLAN solution.",
       "Scenario B is a Layer 3 inter-VLAN solution.",
       "Scenario B is a legacy inter-VLAN solution."
      ],
      "a": [
       1,
       2,
       5
      ],
      "why": "A routes inside the switch. B uses the older one-link-per-VLAN method. C uses one shared router link."
     }
    ]
   },
   {
    "module": "Module 4: Inter-VLAN Routing",
    "title": "4.4.7 Troubleshoot Inter-VLAN",
    "questions": [
     {
      "q": "Which command verifies that the subinterfaces are in the routing table?",
      "o": [
       "show ip interface brief",
       "show interfaces interface-id switchport",
       "show interfaces",
       "show vlan",
       "show ip route"
      ],
      "a": [
       4
      ],
      "why": "The routing table is shown by show ip route."
     },
     {
      "q": "Which command checks the list of VLANs and their assigned ports?",
      "o": [
       "show ip interface brief",
       "show interfaces interface-id switchport",
       "show interfaces",
       "show vlan",
       "show ip route"
      ],
      "a": [
       3
      ],
      "why": "show vlan lists each VLAN with its ports."
     },
     {
      "q": "Which command verifies the status of an access port and its access mode VLAN?",
      "o": [
       "show ip interface brief",
       "show interfaces interface-id switchport",
       "show interfaces",
       "show vlan",
       "show ip route"
      ],
      "a": [
       1
      ],
      "why": "The switchport view shows the port's mode and VLAN."
     },
     {
      "q": "Which command verifies the status and IP address of all interfaces in a condensed format?",
      "o": [
       "show ip interface brief",
       "show interfaces interface-id switchport",
       "show interfaces",
       "show vlan",
       "show ip route"
      ],
      "a": [
       0
      ],
      "why": "The word brief gives a short one-line summary for each interface."
     }
    ]
   },
   {
    "module": "Module 4: Inter-VLAN Routing",
    "title": "4.5.4 Module Quiz",
    "questions": [
     {
      "q": "A PC is to access a web server on another network. Which inter-VLAN method will provide the highest bandwidth at Layer 3 and also provide a default gateway for the PC?",
      "o": [
       "Router on a stick",
       "Multilayer switch with routing enabled",
       "Trunked interface between the router and the switch",
       "Multiple physical interfaces on the router, all connected to a Layer 2 switch"
      ],
      "a": [
       1
      ],
      "why": "A multilayer switch routes inside its own hardware, which is fastest."
     },
     {
      "q": "Which scalable method must be implemented to provide inter-VLAN routing on a switched network with more than 1000 VLANs?",
      "o": [
       "Configuring static routes on a Layer 2 switch device",
       "Routing traffic internally to a Layer 3 switch device",
       "Connecting each physical router interface to a different physical switch port, with each switch port assigned to a different VLAN",
       "Connecting a router interface to a switch port in trunk mode to route packets between VLANs, with each VLAN assigned to a router subinterface"
      ],
      "a": [
       1
      ],
      "why": "A Layer 3 switch copes with very large numbers of VLANs. A single router link does not."
     },
     {
      "q": "When configuring a router for router-on-a-stick routing, where should the IP address be assigned?",
      "o": [
       "To the interface",
       "To the subinterface",
       "To the SVI",
       "To the VLAN"
      ],
      "a": [
       1
      ],
      "why": "Each VLAN gets its own subinterface and address."
     },
     {
      "q": "A small college uses VLAN 10 for classrooms and VLAN 20 for the office. What is needed to enable communication between them using legacy inter-VLAN routing?",
      "o": [
       "A router with at least two LAN interfaces should be used.",
       "Two groups of switches are needed, each with ports configured for one VLAN.",
       "A router with one VLAN interface is needed to connect to the SVI on a switch.",
       "A switch with a trunk port is needed to connect to a router."
      ],
      "a": [
       0
      ],
      "why": "Legacy routing uses one router port for each VLAN."
     },
     {
      "q": "What is a disadvantage of using multilayer switches for inter-VLAN routing?",
      "o": [
       "Multilayer switches have higher latency for Layer 3 routing.",
       "Multilayer switches are more expensive than router-on-a-stick implementations.",
       "Spanning tree must be disabled to implement routing on a multilayer switch.",
       "Multilayer switches are limited to using trunk links for Layer 3 routing."
      ],
      "a": [
       1
      ],
      "why": "The hardware costs more."
     },
     {
      "q": "Which type of inter-VLAN design requires the configuration of multiple subinterfaces?",
      "o": [
       "Router on a stick",
       "Routing via a multilayer switch",
       "Routing for the management VLAN",
       "Legacy inter-VLAN routing"
      ],
      "a": [
       0
      ],
      "why": "One router port is split into a subinterface for each VLAN."
     },
     {
      "q": "What is a disadvantage of using router-on-a-stick inter-VLAN routing?",
      "o": [
       "Does not support VLAN-tagged packets",
       "Requires more physical interfaces than legacy inter-VLAN routing",
       "Does not scale well beyond 50 VLANs",
       "Requires multiple router interfaces configured as access links"
      ],
      "a": [
       2
      ],
      "why": "All VLANs share one link, which becomes crowded."
     },
     {
      "q": "What is the meaning of the number 10 in the encapsulation dot1Q 10 native router subinterface command?",
      "o": [
       "The interface number",
       "The subinterface number",
       "The subnet number",
       "The VLAN ID"
      ],
      "a": [
       3
      ],
      "why": "The number tells the router which VLAN the subinterface serves."
     },
     {
      "q": "On a multilayer switch, an administrator issues no switchport on an interface connected to another switch. What is the purpose?",
      "o": [
       "To create a routed port for a single network",
       "To provide a static trunk link",
       "To create a switched virtual interface",
       "To provide an access link that tags VLAN traffic"
      ],
      "a": [
       0
      ],
      "why": "The port then works like a router port."
     },
     {
      "q": "What is the purpose of these commands on a Cisco 3560 switch: interface gigabitethernet 0/1, then no switchport?",
      "o": [
       "To shut down the Gi0/1 port",
       "To make the Gi0/1 port a routed port",
       "To enable the Gi0/1 port as a switch virtual interface",
       "To enable the Gi0/1 port as a bridge virtual interface"
      ],
      "a": [
       1
      ],
      "why": "no switchport turns a switch port into a routed port."
     },
     {
      "q": "What mode should be used on a switch port that connects to a router for router-on-a-stick routing?",
      "o": [
       "Trunk",
       "Access",
       "Dynamic auto",
       "Dynamic desirable"
      ],
      "a": [
       0
      ],
      "why": "A trunk carries all the VLANs to the router."
     },
     {
      "q": "Which sentence correctly describes the SVI inter-VLAN routing method?",
      "o": [
       "Subinterfaces have to be created.",
       "The encapsulation type must be configured on the SVI.",
       "An SVI is needed for each VLAN.",
       "A physical interface is needed for every VLAN created."
      ],
      "a": [
       2
      ],
      "why": "Each VLAN has one virtual interface that acts as its gateway."
     },
     {
      "q": "How is traffic routed between multiple VLANs on a multilayer switch?",
      "o": [
       "Via physical interfaces",
       "Via internal VLAN interfaces",
       "It is broadcast out all physical interfaces",
       "Via subinterfaces"
      ],
      "a": [
       1
      ],
      "why": "The switch routes between its virtual VLAN interfaces."
     },
     {
      "q": "What is required to perform router-on-a-stick inter-VLAN routing?",
      "o": [
       "A Layer 2 switch with multiple trunk ports",
       "A router with multiple physical interfaces",
       "A multilayer switch",
       "A router configured with multiple subinterfaces"
      ],
      "a": [
       3
      ],
      "why": "One subinterface serves each VLAN."
     },
     {
      "q": "A router-on-a-stick problem relates to VLAN settings on the router subinterfaces. Which two commands can identify it on the router? (Choose two.)",
      "o": [
       "show controllers",
       "show ip interface",
       "show ip protocols",
       "show running-config",
       "show vlan"
      ],
      "a": [
       1,
       3
      ],
      "why": "They show the subinterface settings and their status. show vlan is a switch command."
     }
    ]
   },
   {
    "module": "Module 5: STP Concepts",
    "title": "5.1.10 Purpose of STP",
    "questions": [
     {
      "q": "Which statement describes STP?",
      "o": [
       "STP is a Layer 2 routing protocol.",
       "STP is a Layer 3 routing protocol for Ethernet LANs.",
       "STP is a Layer 2 loop prevention protocol for Ethernet LANs.",
       "STP is a Layer 3 loop prevention protocol for IP networks."
      ],
      "a": [
       2
      ],
      "why": "STP blocks spare links so frames cannot circle forever."
     },
     {
      "q": "Without STP on the Ethernet LAN, which three types of frames could cause a catastrophic loop? (Choose three.)",
      "o": [
       "Unicast",
       "Unknown unicast",
       "Multicast",
       "Broadcast"
      ],
      "a": [
       1,
       2,
       3
      ],
      "why": "Switches copy these frames out many ports, so they keep circling."
     },
     {
      "q": "What device is elected by the Spanning Tree Algorithm, to which all other switches find a least-cost path?",
      "o": [
       "Root bridge",
       "Dedicated bridge",
       "Default gateway",
       "Core switch"
      ],
      "a": [
       0
      ],
      "why": "The root bridge is the reference point for the whole tree."
     }
    ]
   },
   {
    "module": "Module 5: STP Concepts",
    "title": "5.2.12 STP Operations",
    "questions": [
     {
      "q": "By default (without any configuration), what determines which switch is the root bridge?",
      "o": [
       "The bridge priority",
       "The extended system ID",
       "The MAC address of the switch",
       "The bridge ID"
      ],
      "a": [
       2
      ],
      "why": "Priority is the same on all switches by default, so the lowest MAC address wins."
     },
     {
      "q": "The root bridge will be the switch with the:",
      "o": [
       "Lowest bridge ID",
       "Highest bridge ID",
       "Lowest port priority",
       "Highest port priority"
      ],
      "a": [
       0
      ],
      "why": "The lowest number wins the election."
     },
     {
      "q": "The port closest to the root bridge in terms of least overall cost is the:",
      "o": [
       "Designated port",
       "Blocked port or non-designated port",
       "Root port",
       "Routed Port"
      ],
      "a": [
       2
      ],
      "why": "Each non-root switch has one root port, its best path to the root."
     },
     {
      "q": "The port on the segment (with two switches) that has the lowest path cost to the root bridge is the:",
      "o": [
       "Designated port",
       "Blocked port or non-designated port",
       "Root port",
       "Routed Port"
      ],
      "a": [
       0
      ],
      "why": "Each link has one designated port that forwards traffic for it."
     },
     {
      "q": "Which ports will forward Ethernet frames? (Choose two.)",
      "o": [
       "Designated port",
       "Blocked port or non-dedicated port",
       "Root port"
      ],
      "a": [
       0,
       2
      ],
      "why": "Root and designated ports forward. Blocked ports do not."
     },
     {
      "q": "The sum of individual port costs along the path from the switch to the root bridge is known as the:",
      "o": [
       "Least cost path",
       "Shortest path cost",
       "Best path cost",
       "Root path cost"
      ],
      "a": [
       3
      ],
      "why": "It is the total cost to reach the root."
     },
     {
      "q": "How often does a switch send a BPDU?",
      "o": [
       "Every 2 seconds",
       "Every 15 seconds",
       "Every 20 seconds",
       "Only when there is a change in the topology"
      ],
      "a": [
       0
      ],
      "why": "The default hello time is 2 seconds."
     }
    ]
   },
   {
    "module": "Module 5: STP Concepts",
    "title": "5.3.6 Evolution of STP",
    "questions": [
     {
      "q": "Which three STP port states are merged into the RSTP discarding state? (Choose three.)",
      "o": [
       "Disabled",
       "Blocking",
       "Listening",
       "Learning",
       "Forwarding"
      ],
      "a": [
       0,
       1,
       2
      ],
      "why": "None of these three forward user traffic, so RSTP groups them."
     },
     {
      "q": "Which protocol was designed to bring faster convergence to STP?",
      "o": [
       "PortFast",
       "RSTP",
       "PVST",
       "MSTP"
      ],
      "a": [
       1
      ],
      "why": "RSTP is the rapid version of STP."
     },
     {
      "q": "Which technology solves a device failing to get a DHCP address because of STP forwarding delay?",
      "o": [
       "PortFast",
       "BPDU guard",
       "PVST",
       "MSTP"
      ],
      "a": [
       0
      ],
      "why": "PortFast lets an end-device port forward right away."
     }
    ]
   },
   {
    "module": "Module 5: STP Concepts",
    "title": "5.4.2 Module Quiz STP",
    "questions": [
     {
      "q": "Which port state will switch ports immediately move to when configured for PortFast?",
      "o": [
       "Listening",
       "Learning",
       "Forwarding",
       "Blocking"
      ],
      "a": [
       2
      ],
      "why": "PortFast skips listening and learning."
     },
     {
      "q": "After the root bridge is elected, how will switches find the best paths to it?",
      "o": [
       "Analyze neighbor port states and use designated ports",
       "Analyze neighbor BIDs and use the lowest",
       "Add up all port costs to the root and use the lowest total",
       "Count hops and use the fewest"
      ],
      "a": [
       2
      ],
      "why": "STP picks the path with the lowest total cost."
     },
     {
      "q": "Which is the default STP operation mode on Cisco Catalyst switches?",
      "o": [
       "RSTP",
       "PVST+",
       "MST",
       "MSTP",
       "Rapid PVST+"
      ],
      "a": [
       1
      ],
      "why": "PVST+ runs one spanning tree per VLAN by default."
     },
     {
      "q": "What determines the root bridge when all switches have default STP settings?",
      "o": [
       "VLAN ID",
       "MAC address",
       "Extended system ID",
       "Bridge priority"
      ],
      "a": [
       1
      ],
      "why": "Priorities are equal, so the lowest MAC address wins."
     },
     {
      "q": "All switches are rebooted. What is the first step of the spanning tree election?",
      "o": [
       "Switches with a lower root ID will not send BPDUs",
       "All switches send BPDUs advertising themselves as root",
       "Each switch determines the best path",
       "Each switch decides which port to block"
      ],
      "a": [
       1
      ],
      "why": "Each switch assumes it is root until it hears a better one."
     },
     {
      "q": "Which two concepts relate to a port meant only for end devices? (Choose two.)",
      "o": [
       "Bridge ID",
       "Edge port",
       "Extended system ID",
       "PortFast",
       "PVST+"
      ],
      "a": [
       1,
       3
      ],
      "why": "Edge ports use PortFast."
     },
     {
      "q": "Which three port states are used by Rapid PVST+? (Choose three.)",
      "o": [
       "Discarding",
       "Blocking",
       "Trunking",
       "Listening",
       "Learning",
       "Forwarding"
      ],
      "a": [
       0,
       4,
       5
      ],
      "why": "Rapid versions use only these three states."
     },
     {
      "q": "With PVST, which state takes part in BPDU forwarding but does not forward data frames?",
      "o": [
       "Blocking",
       "Listening",
       "Forwarding",
       "Disabled"
      ],
      "a": [
       1
      ],
      "why": "A listening port sends and receives BPDUs only."
     },
     {
      "q": "Which port role is taken if no other port has a lower cost to the root bridge?",
      "o": [
       "Designated port",
       "Root port",
       "Alternate",
       "Disabled port"
      ],
      "a": [
       1
      ],
      "why": "The lowest cost port becomes the root port."
     },
     {
      "q": "Which two statements describe a port configured with PortFast? (Choose two.)",
      "o": [
       "Moves from listening to forwarding immediately",
       "Moves from blocking to forwarding immediately",
       "Should never receive BPDUs",
       "Processes BPDUs before forwarding",
       "Sends DHCP requests before forwarding"
      ],
      "a": [
       1,
       2
      ],
      "why": "It is for end devices, which do not send BPDUs."
     },
     {
      "q": "What is one way to correct a spanning tree failure?",
      "o": [
       "Replace all STP with RSTP",
       "Add redundant links",
       "Replace cables on failed links",
       "Manually remove redundant links"
      ],
      "a": [
       3
      ],
      "why": "Removing the extra links breaks the loop."
     },
     {
      "q": "What extra information is in the 12-bit extended system ID of a BPDU?",
      "o": [
       "MAC address",
       "VLAN ID",
       "IP address",
       "Port ID"
      ],
      "a": [
       1
      ],
      "why": "It identifies the VLAN."
     },
     {
      "q": "Which command verifies whether a switch is the root bridge?",
      "o": [
       "show spanning-tree",
       "show running-config",
       "show startup-config",
       "show vlan"
      ],
      "a": [
       0
      ],
      "why": "It shows the root ID and this switch's ID."
     },
     {
      "q": "What is an accurate description of redundancy?",
      "o": [
       "A router with a complete MAC database",
       "A switch with security that filters all traffic",
       "Multiple virtual devices for the best path",
       "Multiple paths between switches so there is no single point of failure"
      ],
      "a": [
       3
      ],
      "why": "A backup path keeps the network up."
     }
    ]
   },
   {
    "module": "Module 6: EtherChannel",
    "title": "6.1.10 EtherChannel Operation",
    "questions": [
     {
      "q": "Which are benefits of EtherChannel technology? (Choose all that apply.)",
      "o": [
       "Fault-tolerance",
       "Load sharing",
       "Increased bandwidth",
       "Link redundancy"
      ],
      "a": [
       0,
       1,
       2,
       3
      ],
      "why": "Bundling links gives all four."
     },
     {
      "q": "True or False? FastEthernet and GigabitEthernet links can be combined into a single EtherChannel.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "All links must be the same type and speed."
     },
     {
      "q": "True or False? PAgP and LACP are both Cisco proprietary protocols.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "Only PAgP is Cisco's own. LACP is an open standard."
     },
     {
      "q": "Which three are PAgP interface modes? (Choose three.)",
      "o": [
       "On",
       "Auto",
       "Active",
       "Passive",
       "Desirable"
      ],
      "a": [
       0,
       1,
       4
      ],
      "why": "Active and passive belong to LACP."
     },
     {
      "q": "Which PAgP mode will initiate negotiation with other interfaces?",
      "o": [
       "On",
       "Desirable",
       "Auto"
      ],
      "a": [
       1
      ],
      "why": "Desirable starts the talk. Auto only replies."
     },
     {
      "q": "Which combinations of PAgP modes will form an EtherChannel? (Choose all that apply.)",
      "o": [
       "Auto > desirable",
       "Desirable > on",
       "Auto > on",
       "On > on",
       "On > active",
       "Active > passive"
      ],
      "a": [
       0,
       3
      ],
      "why": "On only works with on. Auto needs desirable."
     }
    ]
   },
   {
    "module": "Module 6: EtherChannel",
    "title": "6.4.4 Module Quiz EtherChannel",
    "questions": [
     {
      "q": "An EtherChannel using LACP was formed between S1 and S2. Which mode combination could be used?",
      "o": [
       "S1-on and S2-passive",
       "S1-passive and S2-passive",
       "S1-on and S2-active",
       "S1-passive and S2-active"
      ],
      "a": [
       3
      ],
      "why": "LACP needs at least one active side."
     },
     {
      "q": "Which mode makes PAgP initiate the EtherChannel negotiation?",
      "o": [
       "Active",
       "Auto",
       "Desirable",
       "Passive"
      ],
      "a": [
       2
      ],
      "why": "Desirable starts the talk."
     },
     {
      "q": "Which three interface settings must match for an EtherChannel to form? (Choose three.)",
      "o": [
       "Allowed VLANs",
       "EtherChannel mode",
       "Native VLAN",
       "PortFast mode",
       "Spanning-tree state",
       "Trunking mode"
      ],
      "a": [
       0,
       2,
       5
      ],
      "why": "VLAN and trunk settings must be the same on all ports."
     },
     {
      "q": "What are three advantages of EtherChannel? (Choose three.)",
      "o": [
       "It uses multiple logical links for redundancy",
       "Configuration can be done on the EtherChannel interface",
       "No need to upgrade to faster links for more bandwidth",
       "Load balancing is not needed",
       "STP shuts down unused interfaces in the bundle",
       "No spanning tree recalculation when one link in the channel fails"
      ],
      "a": [
       1,
       2,
       5
      ],
      "why": "One logical link is easier to manage and stays stable."
     },
     {
      "q": "What happens when one of two physical ports in an EtherChannel fails?",
      "o": [
       "The link fails",
       "An STP recalculation is needed",
       "It stops sending until restarted",
       "It keeps sending with reduced bandwidth"
      ],
      "a": [
       3
      ],
      "why": "The remaining link carries the traffic."
     },
     {
      "q": "Bundled physical interfaces form which type of logical connection?",
      "o": [
       "Interface range",
       "Loopback",
       "VLAN interface",
       "Port channel"
      ],
      "a": [
       3
      ],
      "why": "The bundle is called a port channel."
     },
     {
      "q": "Which PAgP mode forms the channel only if the port receives PAgP packets?",
      "o": [
       "Active",
       "Auto",
       "Desirable",
       "Passive"
      ],
      "a": [
       1
      ],
      "why": "Auto waits and only replies."
     },
     {
      "q": "Which two load balancing methods can EtherChannel use? (Choose two.)",
      "o": [
       "Destination MAC to destination IP",
       "Destination IP to destination MAC",
       "Source MAC to destination MAC",
       "Source IP to destination IP",
       "Destination MAC to source MAC",
       "Destination IP to source IP"
      ],
      "a": [
       2,
       3
      ],
      "why": "Traffic is spread by source and destination pairs."
     },
     {
      "q": "Which function is provided by EtherChannel?",
      "o": [
       "Spreading traffic across WAN links",
       "Dividing one link into time slots",
       "Carrying many VLANs over one Layer 2 link",
       "Creating one logical link from multiple physical links between two LAN switches"
      ],
      "a": [
       3
      ],
      "why": "Several cables act as one."
     },
     {
      "q": "Which statement is true about EtherChannel?",
      "o": [
       "All configuration must be done on individual ports",
       "It uses existing switch ports",
       "Links must be upgraded",
       "STP does not run on EtherChannel links"
      ],
      "a": [
       1
      ],
      "why": "No new hardware is needed."
     },
     {
      "q": "Which two mode combinations successfully negotiate an EtherChannel? (Choose two.)",
      "o": [
       "Active; passive",
       "Passive; auto",
       "Desirable; active",
       "Auto; auto",
       "Desirable; desirable",
       "Active; on"
      ],
      "a": [
       0,
       4
      ],
      "why": "Both sides must use the same protocol, with one side starting."
     },
     {
      "q": "Which two protocols are link aggregation protocols? (Choose two.)",
      "o": [
       "802.3ad",
       "PAgP",
       "STP",
       "EtherChannel",
       "RSTP"
      ],
      "a": [
       0,
       1
      ],
      "why": "802.3ad is the LACP standard."
     },
     {
      "q": "Which mode makes LACP initiate the EtherChannel negotiation?",
      "o": [
       "Active",
       "Auto",
       "Desirable",
       "Passive"
      ],
      "a": [
       0
      ],
      "why": "Active starts the talk."
     },
     {
      "q": "What happens if one port in a bundle is put into a different VLAN?",
      "o": [
       "Stays up only with PAgP",
       "Stays up only with LACP",
       "Stays up with either",
       "Stays up with no negotiation",
       "The EtherChannel will fail"
      ],
      "a": [
       4
      ],
      "why": "All ports in the bundle must share the same settings."
     },
     {
      "q": "Which mode enables LACP only if the port receives LACP packets?",
      "o": [
       "Active",
       "Auto",
       "Desirable",
       "Passive"
      ],
      "a": [
       3
      ],
      "why": "Passive waits and only replies."
     }
    ]
   },
   {
    "module": "Module 7: DHCPv4",
    "title": "7.1.5 DHCPv4 Concepts",
    "questions": [
     {
      "q": "Which message does a DHCPv4 client send to start getting a lease?",
      "o": [
       "DHCPDISCOVER",
       "DHCPOFFER",
       "DHCPREQUEST",
       "DHCPACK"
      ],
      "a": [
       0
      ],
      "why": "The client first looks for a server."
     },
     {
      "q": "Which two DHCPv4 messages does the server send in the lease process? (Choose two.)",
      "o": [
       "DHCPDISCOVER",
       "DHCPOFFER",
       "DHCPREQUEST",
       "DHCPACK"
      ],
      "a": [
       1,
       3
      ],
      "why": "The server offers, then confirms."
     },
     {
      "q": "Which two DHCPv4 messages are used to renew a lease? (Choose two.)",
      "o": [
       "DHCPDISCOVER",
       "DHCPOFFER",
       "DHCPREQUEST",
       "DHCPACK"
      ],
      "a": [
       2,
       3
      ],
      "why": "Renewal skips straight to request and confirm."
     }
    ]
   },
   {
    "module": "Module 7: DHCPv4",
    "title": "7.4.4 Module Quiz DHCPv4",
    "questions": [
     {
      "q": "During which two steps does a booting DHCP client use broadcast messages? (Choose two.)",
      "o": [
       "DHCPDISCOVER",
       "DHCPACK",
       "DHCPOFFER",
       "DHCPREQUEST",
       "DHCPNAK"
      ],
      "a": [
       0,
       3
      ],
      "why": "The client's two messages are broadcast."
     },
     {
      "q": "interface g0/1 then ip address dhcp. What is the administrator trying to do?",
      "o": [
       "Make the router a DHCPv4 server",
       "Make the router get IP settings from a DHCPv4 server",
       "Make the router a relay agent",
       "Make the router resolve address conflicts"
      ],
      "a": [
       1
      ],
      "why": "The interface asks for an address."
     },
     {
      "q": "Why is the DHCPREQUEST for an initial lease sent as a broadcast?",
      "o": [
       "The client does not know the server's IP address",
       "The server may be on another subnet",
       "The client has no MAC address yet",
       "Offers may have come from several servers, and the broadcast declines the others"
      ],
      "a": [
       3
      ],
      "why": "All servers hear which offer was chosen."
     },
     {
      "q": "Which message has destination 255.255.255.255 and client address, gateway and mask all 0.0.0.0?",
      "o": [
       "DHCPACK",
       "DHCPDISCOVER",
       "DHCPOFFER",
       "DHCPREQUEST"
      ],
      "a": [
       1
      ],
      "why": "The client has nothing configured yet."
     },
     {
      "q": "What message is sent by a DHCPv4 client requesting an IP address?",
      "o": [
       "DHCPDISCOVER broadcast",
       "DHCPDISCOVER unicast",
       "DHCPOFFER unicast",
       "DHCPACK unicast"
      ],
      "a": [
       0
      ],
      "why": "It does not know where the server is."
     },
     {
      "q": "As a lease is about to expire, what does the client send the server?",
      "o": [
       "DHCPDISCOVER",
       "DHCPOFFER",
       "DHCPREQUEST",
       "DHCPACK"
      ],
      "a": [
       2
      ],
      "why": "It asks to keep the address."
     },
     {
      "q": "What is the destination IP address of a DHCPDISCOVER?",
      "o": [
       "255.255.255.255",
       "224.0.0.1",
       "0.0.0.0",
       "192.168.1.1"
      ],
      "a": [
       0
      ],
      "why": "It is a broadcast."
     },
     {
      "q": "With more than one DHCP server, in which order are messages sent?",
      "o": [
       "Request, discover, offer, acknowledgment",
       "Acknowledgment, request, offer, discover",
       "Discover, offer, request, acknowledgment",
       "Request, acknowledgment, discover, offer"
      ],
      "a": [
       2
      ],
      "why": "The order does not change."
     },
     {
      "q": "When would a router WAN interface most likely be a DHCP client of an ISP?",
      "o": [
       "A public web server is on the LAN",
       "The router is also a LAN gateway",
       "It is a SOHO or home broadband router",
       "The router is a DHCP server"
      ],
      "a": [
       2
      ],
      "why": "Home routers usually get their address from the ISP."
     },
     {
      "q": "Which DHCPv4 method assigns addresses for a limited lease period?",
      "o": [
       "Manual allocation",
       "Pre-allocation",
       "Automatic allocation",
       "Dynamic allocation"
      ],
      "a": [
       3
      ],
      "why": "Dynamic addresses are leased. Automatic ones are permanent."
     },
     {
      "q": "Why is DHCPREQUEST sent as a broadcast?",
      "o": [
       "To tell other DHCP servers on the subnet the address was leased",
       "To tell hosts not to request the same address",
       "So other subnets receive it",
       "So routers fill routing tables"
      ],
      "a": [
       0
      ],
      "why": "Other servers can withdraw their offers."
     },
     {
      "q": "How does a DHCPDISCOVER reach a DHCP server?",
      "o": [
       "Server IP as destination",
       "Multicast address as destination",
       "Broadcast address as destination",
       "Default gateway as destination"
      ],
      "a": [
       2
      ],
      "why": "Every device on the network receives it."
     },
     {
      "q": "Which destination address does the client use for the first Discover packet?",
      "o": [
       "127.0.0.1",
       "224.0.0.1",
       "255.255.255.255",
       "Default gateway address"
      ],
      "a": [
       2
      ],
      "why": "It is the local broadcast address."
     },
     {
      "q": "Under which two circumstances would a router usually be a DHCPv4 client? (Choose two.)",
      "o": [
       "It is used as a SOHO gateway",
       "It must act as a relay agent",
       "It provides addresses to hosts",
       "It is an ISP requirement",
       "It has a fixed IP address"
      ],
      "a": [
       0,
       3
      ],
      "why": "The ISP hands out the address."
     },
     {
      "q": "Which address does a server target when sending a DHCPOFFER?",
      "o": [
       "Client IP address",
       "Client hardware address",
       "Gateway IP address",
       "Broadcast MAC address"
      ],
      "a": [
       1
      ],
      "why": "The client has a MAC address but no IP yet."
     }
    ]
   },
   {
    "module": "Module 8: SLAAC and DHCPv6",
    "title": "8.1.5 IPv6 GUA Assignment",
    "questions": [
     {
      "q": "Which address type is created automatically on a host interface when no RAs are received?",
      "o": [
       "Global unicast address",
       "Link-local address",
       "MAC address"
      ],
      "a": [
       1
      ],
      "why": "A link-local address needs no router."
     },
     {
      "q": "Which method best describes stateless DHCP?",
      "o": [
       "SLAAC only",
       "SLAAC with stateless DHCPv6 server",
       "Stateful DHCPv6 server"
      ],
      "a": [
       1
      ],
      "why": "SLAAC gives the address. DHCPv6 adds extras like DNS."
     }
    ]
   },
   {
    "module": "Module 8: SLAAC and DHCPv6",
    "title": "8.2.7 SLAAC",
    "questions": [
     {
      "q": "Which two ICMPv6 messages are used in the SLAAC process? (Choose two.)",
      "o": [
       "Router Advertisements (RA)",
       "Router Solicitation (RS)",
       "Neighbor Solicitation (NS)",
       "Neighbor Advertisements (NA)"
      ],
      "a": [
       0,
       1
      ],
      "why": "The host asks with RS. The router answers with RA."
     },
     {
      "q": "Which command lets a router join the all-routers multicast address ff02::2?",
      "o": [
       "ipv6 address (address) link-local",
       "ipv6 unicast-routing",
       "ipv6 address (address/prefix-length)",
       "ip routing"
      ],
      "a": [
       1
      ],
      "why": "It turns on IPv6 routing."
     },
     {
      "q": "What are the flag settings for the SLAAC only option?",
      "o": [
       "A=0, M=1, O=1",
       "A=1, M=1, O=0",
       "A=1, M=0, O=0",
       "A=1, M=0, O=1"
      ],
      "a": [
       2
      ],
      "why": "Build your own address, with no DHCPv6."
     },
     {
      "q": "Which ICMPv6 message does a host send to find an IPv6 router?",
      "o": [
       "Router Advertisements (RA)",
       "Neighbor Advertisements (NA)",
       "Router Solicitation (RS)",
       "Neighbor Solicitation (NS)"
      ],
      "a": [
       2
      ],
      "why": "RS asks routers to reply."
     },
     {
      "q": "How does a host check an IPv6 address is unique before using it?",
      "o": [
       "ARP",
       "SLAAC",
       "DAD",
       "PING"
      ],
      "a": [
       2
      ],
      "why": "Duplicate Address Detection checks the local network."
     }
    ]
   },
   {
    "module": "Module 8: SLAAC and DHCPv6",
    "title": "8.3.6 DHCPv6",
    "questions": [
     {
      "q": "What destination UDP port do DHCPv6 clients use to send DHCPv6 messages?",
      "o": [
       "547",
       "546",
       "68",
       "67"
      ],
      "a": [
       0
      ],
      "why": "Clients send to port 547 and listen on port 546."
     },
     {
      "q": "What DHCPv6 message does a host send to look for a DHCPv6 server?",
      "o": [
       "REQUEST",
       "ADVERTISE",
       "SOLICIT",
       "INFORMATION-REQUEST"
      ],
      "a": [
       2
      ],
      "why": "SOLICIT is the message that searches for a server."
     },
     {
      "q": "What DHCPv6 message does a host send to the DHCPv6 server if it is using stateful DHCPv6?",
      "o": [
       "REQUEST",
       "SOLICIT",
       "ADVERTISE",
       "INFORMATION-REQUEST"
      ],
      "a": [
       0
      ],
      "why": "With stateful DHCPv6 the host asks for an address with REQUEST."
     },
     {
      "q": "What flag settings combination is used for stateless DHCP?",
      "o": [
       "A=1, M=0, O=1",
       "A=1, M=0, O=0",
       "A=0, M=1, O=0",
       "A=0, M=1, O=1"
      ],
      "a": [
       0
      ],
      "why": "The host makes its own address (A=1) and gets other settings from the server (O=1)."
     },
     {
      "q": "What M flag setting indicates that stateful DHCPv6 is used?",
      "o": [
       "M=1",
       "M=0"
      ],
      "a": [
       0
      ],
      "why": "M=1 tells hosts to get their address from a DHCPv6 server."
     }
    ]
   },
   {
    "module": "Module 8: SLAAC and DHCPv6",
    "title": "8.4.9 DHCPv6 Server",
    "questions": [
     {
      "q": "Which three DHCPv6 roles can a router perform? (Choose all that apply.)",
      "o": [
       "DHCPv6 pool",
       "DHCPv6 server",
       "DHCPv6 relay agent",
       "DHCPv6 client"
      ],
      "a": [
       1,
       2,
       3
      ],
      "why": "A router can be a server, a relay or a client. A pool is only a group of settings."
     },
     {
      "q": "Which command is not configured in stateless DHCPv6?",
      "o": [
       "domain-name name",
       "ipv6 dhcp server pool-name",
       "dns-server server address",
       "address prefix ipv6-address/prefix"
      ],
      "a": [
       3
      ],
      "why": "Stateless DHCPv6 does not hand out addresses, so no address range is set."
     },
     {
      "q": "An IPv6-enabled router is to acquire its IPv6 GUA from another IPv6 router using SLAAC. Which interface configuration command should be configured on the client router?",
      "o": [
       "ipv6 address auto config",
       "ipv6 address autoconfig",
       "ipv6 address dhcp",
       "ipv6 address dhcpv6"
      ],
      "a": [
       1
      ],
      "why": "autoconfig tells the router to build its own address using SLAAC."
     },
     {
      "q": "A router is to provide DHCPv6 server services. Which command should be configured on the client facing interface?",
      "o": [
       "ipv6 nd other-config-flag",
       "ipv6 enable",
       "ipv6 dhcp pool POOL-NAME",
       "ipv6 dhcp server POOL-NAME"
      ],
      "a": [
       3
      ],
      "why": "This links the pool to the interface that faces the clients."
     },
     {
      "q": "An IPv6-enabled router is to acquire its IPv6 GUA from a DHCPv6 server. Which interface configuration command should be configured on client router?",
      "o": [
       "ipv6 address dhcp",
       "ipv6 address dhcpv6",
       "ipv6 address autoconfig",
       "ipv6 address auto config"
      ],
      "a": [
       0
      ],
      "why": "ipv6 address dhcp asks a DHCPv6 server for the address."
     },
     {
      "q": "Which DHCPv6 verification command would display the link-local and GUA assigned address for each active client?",
      "o": [
       "show ip dhcp pool",
       "show ipv6 dhcp interface",
       "show ipv6 dhcp binding",
       "show ipv6 dhcp pool"
      ],
      "a": [
       2
      ],
      "why": "The binding list shows which address each client holds."
     },
     {
      "q": "Which command is configured on the client LAN interface of the DHCPv6 relay agent?",
      "o": [
       "ipv6 enable",
       "ip helper-address",
       "ipv6 helper-address",
       "ipv6 dhcp relay destination"
      ],
      "a": [
       3
      ],
      "why": "This command forwards client requests to the DHCPv6 server."
     }
    ]
   },
   {
    "module": "Module 8: SLAAC and DHCPv6",
    "title": "8.5.3 Module Quiz",
    "questions": [
     {
      "q": "How does an IPv6 client ensure that it has a unique address after it configures its IPv6 address using the SLAAC allocation method?",
      "o": [
       "It sends an ARP message with the IPv6 address as the destination IPv6 address.",
       "It contacts the DHCPv6 server via a special formed ICMPv6 message.",
       "It checks with the IPv6 address database that is hosted by the SLAAC server.",
       "It sends an ICMPv6 Neighbor Solicitation message with the IPv6 address as the target IPv6 address."
      ],
      "a": [
       3
      ],
      "why": "If no device replies, the address is free."
     },
     {
      "q": "Which method would an IPv6-enabled host using SLAAC employ to learn the address of the default gateway?",
      "o": [
       "Advertise messages that are received from the DHCPv6 server",
       "Reply messages that are received from the DHCPv6 server",
       "Neighbor advertisements that are received from link neighbors",
       "Router advertisements that are received from the link router"
      ],
      "a": [
       3
      ],
      "why": "The router announces itself in these messages."
     },
     {
      "q": "What two methods can be used to generate an interface ID by an IPv6 host that is using SLAAC? (Choose two.)",
      "o": [
       "DAD",
       "Random generation",
       "ARP",
       "EUI-64",
       "Stateful DHCPv6"
      ],
      "a": [
       1,
       3
      ],
      "why": "The host makes the ID at random or builds it from its hardware address (EUI-64)."
     },
     {
      "q": "A client is using SLAAC to obtain an IPv6 address for its interface. After an address has been generated and applied to the interface, what must the client do before it can begin to use this IPv6 address?",
      "o": [
       "It must send an ICMPv6 Neighbor Solicitation message to ensure that the address is not already in use on the network.",
       "It must send a DHCPv6 REQUEST message to the DHCPv6 server to request permission to use this address.",
       "It must send an ICMPv6 Router Solicitation message to determine what default gateway it should use.",
       "It must send a DHCPv6 INFORMATION-REQUEST message to request the address of the DNS server."
      ],
      "a": [
       0
      ],
      "why": "This checks that no other device has the same address."
     },
     {
      "q": "Which command should be configured on a router interface to set the router as a stateful DHCPv6 client?",
      "o": [
       "ipv6 dhcp server stateful",
       "ipv6 address dhcp",
       "ipv6 enable",
       "ipv6 address autoconfigure"
      ],
      "a": [
       1
      ],
      "why": "This asks a DHCPv6 server for an address."
     },
     {
      "q": "What message informs IPv6 enabled interfaces to use stateful DHCPv6 for obtaining an IPv6 address?",
      "o": [
       "The ICMPv6 Router Advertisement",
       "The DHCPv6 Advertise message",
       "The ICMPv6 Router Solicitation",
       "The DHCPv6 Reply message"
      ],
      "a": [
       0
      ],
      "why": "The router's message carries the M flag that says to use DHCPv6."
     },
     {
      "q": "Which destination IP address is used when an IPv6 host sends a DHCPv6 SOLICIT message to locate a DHCPv6 server?",
      "o": [
       "FF02::2",
       "FF02::1:2",
       "FF02::1",
       "FE80::1"
      ],
      "a": [
       0
      ],
      "why": "Course answer key: FF02::2. Note: the official networking standard is FF02::1:2, so the course key appears to be wrong."
     },
     {
      "q": "In which alternative to DHCPv6 does a router dynamically provide IPv6 configuration information to hosts?",
      "o": [
       "ICMPv6",
       "SLAAC",
       "ARP",
       "EUI-64"
      ],
      "a": [
       1
      ],
      "why": "SLAAC lets hosts set up addresses from router messages."
     },
     {
      "q": "A company implements the stateless DHCPv6 method for configuring IPv6 addresses on employee workstations. After a workstation receives messages from multiple DHCPv6 servers to indicate their availability for DHCPv6 service, which message does it send to a server for configuration information?",
      "o": [
       "DHCPv6 REQUEST",
       "DHCPv6 ADVERTISE",
       "DHCPv6 INFORMATION-REQUEST",
       "DHCPv6 SOLICIT"
      ],
      "a": [
       2
      ],
      "why": "Stateless hosts only need extra settings, not an address."
     },
     {
      "q": "What process is used in ICMPv6 for a host to verify that an IPv6 address is unique before configuring it on an interface?",
      "o": [
       "EUI-64",
       "ARP",
       "SLAAC",
       "DAD"
      ],
      "a": [
       3
      ],
      "why": "DAD means Duplicate Address Detection."
     },
     {
      "q": "What are two characteristics of the SLAAC method for IPv6 address configuration? (Choose two.)",
      "o": [
       "Clients send router advertisement messages to routers to request IPv6 addressing.",
       "IPv6 addressing is dynamically assigned to clients through the use of ICMPv6.",
       "The default gateway of an IPv6 client on a LAN will be the link-local address of the router interface attached to the LAN.",
       "Router solicitation messages are sent by the router to offer IPv6 addressing to clients.",
       "This stateful method of acquiring an IPv6 address requires at least one DHCPv6 server."
      ],
      "a": [
       1,
       2
      ],
      "why": "SLAAC uses ICMPv6 router messages, and the router's link-local address is the gateway."
     },
     {
      "q": "After booting, a client receives an ICMPv6 RA message with the M flag set to 0 and the O flag set to 1. What does this indicate?",
      "o": [
       "The client should automatically configure an IPv6 address without contacting a DHCPv6 server.",
       "The client should request an IPv6 address directly from a DHCPv6 server.",
       "The client should be statically configured with an IPv6 address because the local router does not support autoconfiguration.",
       "The client should automatically configure an IPv6 address and then contact a DHCPv6 server for more information."
      ],
      "a": [
       3
      ],
      "why": "This is the stateless DHCPv6 setup."
     },
     {
      "q": "A network administrator is entering the command ipv6 unicast-routing to start configuring DHCPv6 operation on a router. Which statement describes the function of this command?",
      "o": [
       "It is required for enabling DNS service in DHCPv6 configurations.",
       "It is required to configure stateful DHCPv6 server on the router.",
       "It is required to configure stateless DHCPv6 server on the router.",
       "It is required for sending ICMPv6 RA messages."
      ],
      "a": [
       3
      ],
      "why": "It turns on IPv6 routing, which lets the router send RA messages."
     }
    ]
   },
   {
    "module": "Module 9: FHRP Concepts",
    "title": "9.1.5 FHRP",
    "questions": [
     {
      "q": "What type of device routes traffic destined to network segments beyond the source network segment for which the sending node may not have explicit routing information?",
      "o": [
       "Virtual router",
       "Standby router",
       "Default gateway",
       "Layer 3 switch"
      ],
      "a": [
       2
      ],
      "why": "The default gateway is the way out of the local network."
     },
     {
      "q": "What device presents the illusion of a single router to hosts on a LAN segment but actually represents a set of routers working together?",
      "o": [
       "Virtual router",
       "Forwarding router",
       "Default gateway",
       "Layer 3 switch"
      ],
      "a": [
       0
      ],
      "why": "Several routers share one virtual identity."
     },
     {
      "q": "What device is part of a virtual router group assigned the role of alternate default gateway?",
      "o": [
       "Virtual router",
       "Standby router",
       "Default gateway",
       "Layer 3 switch"
      ],
      "a": [
       1
      ],
      "why": "The standby router is the backup."
     },
     {
      "q": "What device that is part of a virtual router group assigned to the role of default gateway?",
      "o": [
       "Virtual router",
       "Forwarding router",
       "Default gateway",
       "Layer 3 switch"
      ],
      "a": [
       1
      ],
      "why": "The forwarding router handles the traffic."
     },
     {
      "q": "Which FHRPs are Cisco proprietary? (Choose two.)",
      "o": [
       "IRDP",
       "HSRP",
       "HSRP for IPv6",
       "VRRPv2"
      ],
      "a": [
       1,
       2
      ],
      "why": "HSRP and HSRP for IPv6 belong to Cisco."
     }
    ]
   },
   {
    "module": "Module 9: FHRP Concepts",
    "title": "9.2.4 HSRP",
    "questions": [
     {
      "q": "What is the default HSRP priority?",
      "o": [
       "50",
       "100",
       "150",
       "255"
      ],
      "a": [
       1
      ],
      "why": "Routers start at 100 unless changed."
     },
     {
      "q": "True or False? If a router with a higher HSRP priority joins the network, it will take over the active router roll from an existing active router which has a lower priority.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "It only takes over if preempt is turned on."
     },
     {
      "q": "During which HSRP state does an interface begin sending periodic hello messages?",
      "o": [
       "Initial",
       "Listen",
       "Speak",
       "Active"
      ],
      "a": [
       2
      ],
      "why": "Hello messages start in the Speak state."
     },
     {
      "q": "Which is a characteristic of the HSRP learn state?",
      "o": [
       "The router has not determined the virtual IP address",
       "The router knows the virtual IP address",
       "The router sends periodic hello messages",
       "The router actively participates in the active/standby election process"
      ],
      "a": [
       0
      ],
      "why": "In this state it is still waiting to learn the shared address."
     }
    ]
   },
   {
    "module": "Module 9: FHRP Concepts",
    "title": "9.3.2 Module Quiz",
    "questions": [
     {
      "q": "What is the purpose of HSRP?",
      "o": [
       "It provides a continuous network connection when a router fails.",
       "It prevents a rogue switch from becoming the STP root.",
       "It enables an access port to immediately transition to the forwarding state.",
       "It prevents malicious hosts from connecting to trunk ports."
      ],
      "a": [
       0
      ],
      "why": "A backup router takes over if the main one fails."
     },
     {
      "q": "Which nonproprietary protocol provides router redundancy for a group of routers which support IPv4 LANs?",
      "o": [
       "HSRP",
       "VRRPv2",
       "GLBP",
       "SLB"
      ],
      "a": [
       1
      ],
      "why": "VRRP is an open standard."
     },
     {
      "q": "A network administrator is analyzing first-hop router redundancy protocols. What is a characteristic of VRRPv3?",
      "o": [
       "VRRPv3 is Cisco proprietary.",
       "It supports IPv6 and IPv4 addressing.",
       "It works together with HSRP.",
       "It allows load balancing between routers."
      ],
      "a": [
       1
      ],
      "why": "Version 3 works with both address types."
     },
     {
      "q": "What is a potential disadvantage when implementing HSRP as compared to GLBP?",
      "o": [
       "HSRP does not function in a multivendor environment.",
       "HSRP does not provide load balancing with multiple active routers.",
       "HSRP does not have the capability to support IPv6 addresses.",
       "HSRP provides default gateway failover only when the active router fails."
      ],
      "a": [
       1
      ],
      "why": "Only one HSRP router forwards traffic at a time."
     },
     {
      "q": "A network engineer is configuring a LAN with a redundant first hop to make better use of the available network resources. Which protocol should the engineer implement?",
      "o": [
       "FHRP",
       "GLBP",
       "HSRP",
       "VRRP"
      ],
      "a": [
       1
      ],
      "why": "GLBP shares traffic across several routers."
     },
     {
      "q": "When first hop redundancy protocols are used, which two items will be shared by a set of routers that are presenting the illusion of being a single router? (Choose two.)",
      "o": [
       "Hostname",
       "IP address",
       "BID",
       "Static route",
       "MAC address"
      ],
      "a": [
       1,
       4
      ],
      "why": "The group shares a virtual IP address and MAC address."
     },
     {
      "q": "In FHRP terminology, what represents a set of routers that present the illusion of a single router to hosts?",
      "o": [
       "Standby router",
       "Virtual router",
       "Forwarding router",
       "Default gateway"
      ],
      "a": [
       1
      ],
      "why": "This is the virtual router."
     },
     {
      "q": "A user needs to add redundancy to the routers in a company. What are the three options the user can use? (Choose three.)",
      "o": [
       "HSRP",
       "VRRP",
       "STP",
       "IPFIX",
       "RAID",
       "GLBP"
      ],
      "a": [
       0,
       1,
       5
      ],
      "why": "All three are router backup protocols."
     },
     {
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
      "why": "The others protect switch links, not gateways."
     },
     {
      "q": "A network administrator is overseeing the implementation of first hop redundancy protocols. Which two protocols are Cisco proprietary? (Choose two.)",
      "o": [
       "HSRP",
       "VRRP",
       "GLBP",
       "IRDP",
       "VRRPv2"
      ],
      "a": [
       0,
       2
      ],
      "why": "Cisco created HSRP and GLBP."
     },
     {
      "q": "Which statement describes a characteristic of GLBP?",
      "o": [
       "It does not provide support for IPv6.",
       "It provides load balancing for a maximum of four gateways.",
       "It provides multiple virtual IP addresses and multiple virtual MAC addresses.",
       "It provides automatic rerouting if any router in the group fails."
      ],
      "a": [
       3
      ],
      "why": "If a router fails, another one takes over its traffic."
     },
     {
      "q": "A network administrator is analyzing the features that are supported by different first-hop router redundancy protocols. Which statement is a feature that is associated with GLBP?",
      "o": [
       "GLBP allows load balancing between routers.",
       "It is nonproprietary.",
       "It uses a virtual router master.",
       "It works together with VRRP."
      ],
      "a": [
       0
      ],
      "why": "Load sharing is the main benefit of GLBP."
     }
    ]
   },
   {
    "module": "Module 10: LAN Security Concepts",
    "title": "10.1.6 Endpoint",
    "questions": [
     {
      "q": "Which attack encrypts the data on hosts in an attempt to extract a monetary payment from the victim?",
      "o": [
       "DDoS",
       "Data breach",
       "Malware",
       "Ransomware"
      ],
      "a": [
       3
      ],
      "why": "Ransomware locks files until money is paid."
     },
     {
      "q": "Which devices are specifically designed for network security? (Choose three)",
      "o": [
       "VPN-enabled router",
       "NGFW",
       "Switch",
       "WLC",
       "NAC"
      ],
      "a": [
       0,
       1,
       4
      ],
      "why": "These three are built to protect the network."
     },
     {
      "q": "Which device monitors SMTP traffic to block threats and encrypt outgoing messages to prevent data loss?",
      "o": [
       "NGFW",
       "ESA",
       "NAC",
       "WSA"
      ],
      "a": [
       1
      ],
      "why": "ESA is the email security device."
     },
     {
      "q": "Which device monitors HTTP traffic to block access to risky sites and encrypt outgoing messages?",
      "o": [
       "NGFW",
       "ESA",
       "NAC",
       "WSA"
      ],
      "a": [
       3
      ],
      "why": "WSA is the web security device."
     }
    ]
   },
   {
    "module": "Module 10: LAN Security Concepts",
    "title": "10.2.7 Access Control",
    "questions": [
     {
      "q": "Which AAA component is responsible for collecting and reporting usage data for auditing and billing purposes?",
      "o": [
       "Authentication",
       "Authorization",
       "Accounting"
      ],
      "a": [
       2
      ],
      "why": "Accounting keeps the records."
     },
     {
      "q": "Which AAA component is responsible for controlling who is permitted to access the network?",
      "o": [
       "Authentication",
       "Authorization",
       "Accounting"
      ],
      "a": [
       0
      ],
      "why": "Authentication checks who you are."
     },
     {
      "q": "Which AAA component is responsible for determining what the user can access?",
      "o": [
       "Authentication",
       "Authorization",
       "Accounting"
      ],
      "a": [
       1
      ],
      "why": "Authorization sets what you are allowed to do."
     },
     {
      "q": "In an 802.1X implementation, which device is responsible for relaying responses?",
      "o": [
       "Supplicant",
       "Authenticator",
       "Router",
       "Authentication server",
       "Client"
      ],
      "a": [
       1
      ],
      "why": "The authenticator (switch or access point) passes messages between client and server."
     }
    ]
   },
   {
    "module": "Module 10: LAN Security Concepts",
    "title": "10.3.4 L2 Threats",
    "questions": [
     {
      "q": "Which of the following mitigation techniques are used to protect Layer 3 through Layer 7 of the OSI Model? (Choose three.)",
      "o": [
       "DHCP snooping",
       "VPN",
       "Firewalls",
       "IPSG",
       "IPS devices"
      ],
      "a": [
       1,
       2,
       4
      ],
      "why": "The other two protect the switch layer."
     },
     {
      "q": "Which of the following mitigation techniques prevents many types of attacks including MAC address table overflow and DHCP starvation attacks?",
      "o": [
       "IPSG",
       "DHCP snooping",
       "DAI",
       "Port security"
      ],
      "a": [
       3
      ],
      "why": "Port security limits which and how many devices can use a port."
     },
     {
      "q": "Which of the following mitigation techniques prevents MAC and IP address spoofing?",
      "o": [
       "IPSG",
       "DHCP snooping",
       "DAI",
       "Port security"
      ],
      "a": [
       0
      ],
      "why": "IPSG blocks traffic with faked addresses."
     },
     {
      "q": "Which of the following mitigation techniques prevents ARP spoofing and ARP poisoning attacks?",
      "o": [
       "IPSG",
       "DHCP snooping",
       "DAI",
       "Port security"
      ],
      "a": [
       2
      ],
      "why": "DAI checks ARP messages."
     },
     {
      "q": "Which of the following mitigation techniques prevents DHCP starvation and DHCP spoofing attacks?",
      "o": [
       "IPSG",
       "DHCP snooping",
       "DAI",
       "Port security"
      ],
      "a": [
       1
      ],
      "why": "DHCP snooping allows server replies only from trusted ports."
     }
    ]
   },
   {
    "module": "Module 10: LAN Security Concepts",
    "title": "10.4.4 MAC Table",
    "questions": [
     {
      "q": "What is the behavior of a switch as a result of a successful MAC address table attack?",
      "o": [
       "The switch will shut down.",
       "The switch interfaces will transition to the error disabled state.",
       "The switch will forward all received frames to all other ports within the VLAN.",
       "The switch will drop all received frames."
      ],
      "a": [
       2
      ],
      "why": "With a full table, the switch floods traffic."
     },
     {
      "q": "What would be the primary reason a threat actor would launch a MAC address overflow attack?",
      "o": [
       "So that the threat actor can see frames that are destined for other devices.",
       "So that the threat actor can execute arbitrary code on the switch.",
       "So that the switch stops forwarding traffic.",
       "So that legitimate hosts cannot obtain a MAC address."
      ],
      "a": [
       0
      ],
      "why": "Flooded traffic can be captured by the attacker."
     },
     {
      "q": "What mitigation technique must be implemented to prevent MAC address overflow attacks?",
      "o": [
       "IPSG",
       "DAI",
       "Port security",
       "DHCP snooping"
      ],
      "a": [
       2
      ],
      "why": "Port security limits the addresses learned on a port."
     }
    ]
   },
   {
    "module": "Module 10: LAN Security Concepts",
    "title": "10.5.11 LAN Attacks",
    "questions": [
     {
      "q": "A threat actor changes the MAC address of the threat actor's device to the MAC address of the default gateway. What type of attack is this?",
      "o": [
       "Address spoofing",
       "ARP spoofing",
       "CDP reconnaissance",
       "DHCP starvation",
       "STP attack",
       "VLAN hopping"
      ],
      "a": [
       0
      ],
      "why": "Faking another device's address is spoofing."
     },
     {
      "q": "A threat actor sends a BPDU message with priority 0. What type of attack is this?",
      "o": [
       "Address spoofing",
       "ARP spoofing",
       "CDP reconnaissance",
       "DHCP starvation",
       "STP attack",
       "VLAN hopping"
      ],
      "a": [
       4
      ],
      "why": "The attacker tries to become the STP root."
     },
     {
      "q": "A threat actor leases all the available IP addresses on a subnet. What type of attack is this?",
      "o": [
       "Address spoofing",
       "ARP spoofing",
       "CDP reconnaissance",
       "DHCP starvation",
       "STP attack",
       "VLAN hopping"
      ],
      "a": [
       3
      ],
      "why": "No addresses are left for real users."
     },
     {
      "q": "A threat actor sends a message that causes all other devices to believe the MAC address of the threat actor's device is the default gateway. What type of attack is this?",
      "o": [
       "Address spoofing",
       "ARP spoofing",
       "CDP reconnaissance",
       "DHCP starvation",
       "STP attack",
       "VLAN hopping"
      ],
      "a": [
       1
      ],
      "why": "False ARP messages redirect traffic."
     },
     {
      "q": "A threat actor configures a host with the 802.1Q protocol and forms a trunk with the connected switch. What type of attack is this?",
      "o": [
       "Address spoofing",
       "ARP spoofing",
       "CDP reconnaissance",
       "DHCP starvation",
       "STP attack",
       "VLAN hopping"
      ],
      "a": [
       5
      ],
      "why": "A trunk lets the attacker reach other VLANs."
     },
     {
      "q": "A threat actor discovers the IOS version and IP addresses of the local switch. What type of attack is this?",
      "o": [
       "Address spoofing",
       "ARP spoofing",
       "CDP reconnaissance",
       "DHCP starvation",
       "STP attack",
       "VLAN hopping"
      ],
      "a": [
       2
      ],
      "why": "CDP messages reveal device details."
     }
    ]
   },
   {
    "module": "Module 10: LAN Security Concepts",
    "title": "10.6.2 Module Quiz",
    "questions": [
     {
      "q": "What two protocols are supported on Cisco devices for AAA communications? (Choose two.)",
      "o": [
       "VTP",
       "LLDP",
       "HSRP",
       "RADIUS",
       "TACACS+"
      ],
      "a": [
       3,
       4
      ],
      "why": "These are the two AAA server protocols."
     },
     {
      "q": "Which service is enabled on a Cisco router by default that can reveal significant information about the router and potentially make it more vulnerable to attack?",
      "o": [
       "HTTP",
       "CDP",
       "FTP",
       "LLDP"
      ],
      "a": [
       1
      ],
      "why": "CDP shares device details with neighbors."
     },
     {
      "q": "When security is a concern, which OSI Layer is considered to be the weakest link in a network system?",
      "o": [
       "Layer 4",
       "Layer 2",
       "Layer 3",
       "Layer 7"
      ],
      "a": [
       1
      ],
      "why": "If Layer 2 is broken, higher layers are exposed."
     },
     {
      "q": "Which Layer 2 attack will result in a switch flooding incoming frames to all ports?",
      "o": [
       "ARP poisoning",
       "IP address spoofing",
       "MAC address overflow",
       "Spanning Tree Protocol manipulation"
      ],
      "a": [
       2
      ],
      "why": "A full address table makes the switch flood."
     },
     {
      "q": "Why is authentication with AAA preferred over a local database method?",
      "o": [
       "It uses less network bandwidth.",
       "It requires a login and password combination on the console, vty lines, and aux ports.",
       "It provides a fallback authentication method if the administrator forgets the username or password.",
       "It specifies a different password for each line or port."
      ],
      "a": [
       2
      ],
      "why": "AAA can try a second method if the first is not available."
     },
     {
      "q": "In a server-based AAA implementation, which protocol will allow the router to successfully communicate with the AAA server?",
      "o": [
       "SSH",
       "RADIUS",
       "TACACS",
       "802.1x"
      ],
      "a": [
       1
      ],
      "why": "RADIUS carries messages between router and AAA server."
     },
     {
      "q": "Which Cisco solution helps prevent MAC and IP address spoofing attacks?",
      "o": [
       "Port Security",
       "DHCP Snooping",
       "IP Source Guard",
       "Dynamic ARP Inspection"
      ],
      "a": [
       2
      ],
      "why": "It blocks traffic with faked source addresses."
     },
     {
      "q": "What is the purpose of AAA accounting?",
      "o": [
       "To collect and report application usage",
       "To determine which resources the user can access",
       "To prove users are who they say they are",
       "To determine which operations the user can perform"
      ],
      "a": [
       0
      ],
      "why": "Accounting records what was used."
     },
     {
      "q": "Which Layer 2 attack will result in legitimate users not getting valid IP addresses?",
      "o": [
       "ARP spoofing",
       "DHCP starvation",
       "IP address spoofing",
       "MAC address flooding"
      ],
      "a": [
       1
      ],
      "why": "The attacker uses up all addresses."
     },
     {
      "q": "Which three Cisco products focus on endpoint security solutions? (Choose three.)",
      "o": [
       "IPS Sensor Appliance",
       "Web Security Appliance",
       "Email Security Appliance",
       "SSL/IPsec VPN Appliance",
       "Adaptive Security Appliance",
       "NAC Appliance"
      ],
      "a": [
       1,
       2,
       5
      ],
      "why": "These protect user devices."
     },
     {
      "q": "True or False? In the 802.1X standard, the client attempting to access the network is referred to as the supplicant.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ],
      "why": "Supplicant is the client."
     },
     {
      "q": "What is involved in an IP address spoofing attack?",
      "o": [
       "A legitimate network IP address is hijacked by a rogue node.",
       "A rogue node replies to an ARP request with its own MAC address indicated for the target IP address.",
       "A rogue DHCP server provides false IP configuration parameters to legitimate DHCP clients.",
       "Bogus DHCPDISCOVER messages are sent to consume all the available IP addresses on a DHCP server."
      ],
      "a": [
       0
      ],
      "why": "The attacker uses someone else's IP address."
     },
     {
      "q": "What three services are provided by the AAA framework? (Choose three.)",
      "o": [
       "Accounting",
       "Automation",
       "Authorization",
       "Authentication",
       "Autobalancing",
       "Autoconfiguration"
      ],
      "a": [
       0,
       2,
       3
      ],
      "why": "AAA stands for these three."
     },
     {
      "q": "Because of implemented security controls, a user can only access a server with FTP. Which AAA component accomplishes this?",
      "o": [
       "Accessibility",
       "Accounting",
       "Auditing",
       "Authentication",
       "Authorization"
      ],
      "a": [
       4
      ],
      "why": "Authorization limits what a user can do."
     },
     {
      "q": "What mitigation plan is best for thwarting a DoS attack that is creating a MAC address table overflow?",
      "o": [
       "Disable DTP.",
       "Disable STP.",
       "Enable port security.",
       "Place unused ports in an unused VLAN."
      ],
      "a": [
       2
      ],
      "why": "Port security limits addresses per port."
     }
    ]
   },
   {
    "module": "Module 11: Switch Security Configuration",
    "title": "11.6.4 Module Quiz",
    "questions": [
     {
      "q": "What is a recommended best practice when dealing with the native VLAN?",
      "o": [
       "Turn off DTP.",
       "Use port security.",
       "Assign it to an unused VLAN.",
       "Assign the same VLAN number as the management VLAN."
      ],
      "a": [
       2
      ],
      "why": "An unused native VLAN helps block VLAN hopping."
     },
     {
      "q": "On what switch ports should PortFast be enabled to enhance STP stability?",
      "o": [
       "All end user ports",
       "Only ports that attach to a neighboring switch",
       "All trunk ports that are not root ports",
       "Only ports that are elected as designated ports"
      ],
      "a": [
       0
      ],
      "why": "End devices can start forwarding right away."
     },
     {
      "q": "Which command would be best to use on an unused switch port if a company adheres to the best practices as recommended by Cisco?",
      "o": [
       "shutdown",
       "ip dhcp snooping",
       "switchport port-security mac-address sticky",
       "switchport port-security violation shutdown",
       "switchport port-security mac-address sticky mac-address"
      ],
      "a": [
       0
      ],
      "why": "A port that is off cannot be misused."
     },
     {
      "q": "Which two features on a Cisco Catalyst switch can be used to mitigate DHCP starvation and DHCP spoofing attacks? (Choose two.)",
      "o": [
       "Port security",
       "Extended ACL",
       "DHCP snooping",
       "DHCP server failover",
       "Strong password on DHCP servers"
      ],
      "a": [
       0,
       2
      ],
      "why": "Together they limit fake requests and fake servers."
     },
     {
      "q": "What is the best way to prevent a VLAN hopping attack?",
      "o": [
       "Disable STP on all nontrunk ports.",
       "Use ISL encapsulation on all trunk links.",
       "Use VLAN 1 as the native VLAN on trunk ports.",
       "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports."
      ],
      "a": [
       3
      ],
      "why": "This stops attackers from forming a trunk."
     },
     {
      "q": "Which procedure is recommended to mitigate the chances of ARP spoofing?",
      "o": [
       "Enable port security globally.",
       "Enable DHCP snooping on selected VLANs.",
       "Enable DAI on the management VLAN.",
       "Enable IP Source Guard on trusted ports."
      ],
      "a": [
       1
      ],
      "why": "ARP checks rely on the records DHCP snooping builds."
     },
     {
      "q": "What are two types of switch ports that are used on Cisco switches as part of the defense against DHCP spoofing attacks? (Choose two.)",
      "o": [
       "Unknown port",
       "Untrusted port",
       "Unauthorized port",
       "Trusted DHCP port",
       "Authorized DHCP port",
       "Established DHCP port"
      ],
      "a": [
       1,
       3
      ],
      "why": "Ports are either trusted or untrusted."
     },
     {
      "q": "Which two commands can be used to enable PortFast on a switch? (Choose two.)",
      "o": [
       "S1(config-if)# spanning-tree portfast",
       "S1(config-line)# spanning-tree portfast",
       "S1(config)# spanning-tree portfast default",
       "S1(config-if)# enable spanning-tree portfast",
       "S1(config)# enable spanning-tree portfast default"
      ],
      "a": [
       0,
       2
      ],
      "why": "One works on a single port, the other on all access ports."
     },
     {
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
      "why": "Turning the port off and on clears the error."
     },
     {
      "q": "A network administrator is configuring DHCP snooping on a switch. Which configuration command should be used first?",
      "o": [
       "ip dhcp snooping",
       "ip dhcp snooping vlan",
       "ip dhcp snooping trust",
       "ip dhcp snooping limit rate"
      ],
      "a": [
       0
      ],
      "why": "It turns the feature on."
     },
     {
      "q": "A network administrator is configuring DAI on a switch with the command ip arp inspection validate dst-mac. What is the purpose of this configuration command?",
      "o": [
       "To check the destination MAC address in the Ethernet header against the MAC address table",
       "To check the destination MAC address in the Ethernet header against the user-configured ARP ACLs",
       "To check the destination MAC address in the Ethernet header against the target MAC address in the ARP body",
       "To check the destination MAC address in the Ethernet header against the source MAC address in the ARP body"
      ],
      "a": [
       2
      ],
      "why": "The two target addresses should match."
     },
     {
      "q": "Which security feature should be enabled in order to prevent an attacker from overflowing the MAC address table of a switch?",
      "o": [
       "BPDU filter",
       "Port security",
       "Storm control",
       "Root guard"
      ],
      "a": [
       1
      ],
      "why": "It limits addresses per port."
     },
     {
      "q": "What Layer 2 attack is mitigated by disabling Dynamic Trunking Protocol?",
      "o": [
       "VLAN hopping",
       "DHCP spoofing",
       "ARP poisoning",
       "ARP spoofing"
      ],
      "a": [
       0
      ],
      "why": "Without DTP, a fake trunk cannot be negotiated."
     },
     {
      "q": "A network administrator is configuring DAI on a switch. Which command should be used on the uplink interface that connects to a router?",
      "o": [
       "ip arp inspection vlan",
       "ip arp inspection trust",
       "ip dhcp snooping",
       "spanning-tree portfast"
      ],
      "a": [
       1
      ],
      "why": "The uplink to the router is trusted."
     },
     {
      "q": "Where are dynamically learned MAC addresses stored when sticky learning is enabled with the switchport port-security mac-address sticky command?",
      "o": [
       "ROM",
       "RAM",
       "NVRAM",
       "Flash"
      ],
      "a": [
       1
      ],
      "why": "They go into the running settings, which sit in RAM."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.1.7 Check Understanding",
    "questions": [
     {
      "q": "Which of the following wireless networks typically uses lower powered transmitters for short ranges?",
      "o": [
       "WPAN",
       "WLAN",
       "WMAN",
       "WWAN"
      ],
      "a": [
       0
      ],
      "why": "Personal networks only cover a few meters."
     },
     {
      "q": "Which of the following wireless networks are specified in the IEEE 802.11 standards for the 2.4 GHz and 5 GHz radio frequencies?",
      "o": [
       "WPAN",
       "WLAN",
       "WMAN",
       "WWAN"
      ],
      "a": [
       1
      ],
      "why": "802.11 is the standard for Wi-Fi local networks."
     },
     {
      "q": "Which of the following is an IEEE 802.15 WPAN standard that uses a device-pairing process to communicate?",
      "o": [
       "Cellular",
       "WiMAX",
       "Wi-Fi",
       "Bluetooth"
      ],
      "a": [
       3
      ],
      "why": "Bluetooth devices are paired before use."
     },
     {
      "q": "Which 802.11 standards exclusively use the 5 GHz radio frequency? (Choose 2)",
      "o": [
       "802.11a",
       "802.11g",
       "802.11n",
       "802.11ac",
       "802.11ax"
      ],
      "a": [
       0,
       3
      ],
      "why": "Both run only on 5 GHz."
     },
     {
      "q": "Which standards organization is responsible for allocating radio frequencies?",
      "o": [
       "IEEE",
       "ITU-R",
       "Wi-Fi Alliance"
      ],
      "a": [
       1
      ],
      "why": "ITU-R manages radio spectrum worldwide."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.2.7 Check Understanding",
    "questions": [
     {
      "q": "True or False: Laptops that do not have an integrated wireless NIC can only be attached to the network through a wired connection.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "A USB wireless adapter can be added."
     },
     {
      "q": "Which of the following components are integrated in a wireless home router? (Choose three.)",
      "o": [
       "Access point",
       "Switch",
       "Router",
       "Range extender"
      ],
      "a": [
       0,
       1,
       2
      ],
      "why": "A home router combines these three."
     },
     {
      "q": "True or False: When you need to expand the coverage of a small network, the best solution is to use a range extender.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "Adding access points is the better choice."
     },
     {
      "q": "Which of the following is a standalone device, like a home router, where the entire WLAN configuration resides on the device?",
      "o": [
       "Range extender",
       "Autonomous AP",
       "Controller-based AP",
       "USB Wireless NIC"
      ],
      "a": [
       1
      ],
      "why": "It holds its own settings."
     },
     {
      "q": "Which of the following antennas provide 360 degrees of coverage?",
      "o": [
       "Wireless NIC",
       "Directional",
       "Omnidirectional",
       "MIMO"
      ],
      "a": [
       2
      ],
      "why": "It sends signal in all directions."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.3.8 Check Understanding",
    "questions": [
     {
      "q": "Which wireless topology mode is used by two devices to connect in a peer-to-peer network?",
      "o": [
       "Ad hoc",
       "Infrastructure",
       "Tethering"
      ],
      "a": [
       0
      ],
      "why": "No access point is needed."
     },
     {
      "q": "True or False: An ESS is created when two or more BSSs need to be joined to support roaming clients.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ],
      "why": "It links several access point areas."
     },
     {
      "q": "How many address fields are in the 802.11 wireless frame?",
      "o": [
       "2",
       "3",
       "4",
       "5"
      ],
      "a": [
       2
      ],
      "why": "A wireless frame has four address fields."
     },
     {
      "q": "What is the term for an AP that openly advertises its service periodically?",
      "o": [
       "Active",
       "Infrastructure",
       "Ad hoc",
       "Passive"
      ],
      "a": [
       3
      ],
      "why": "Clients just listen for its beacons."
     },
     {
      "q": "What is the term for an AP that does not send a beacon, but waits for clients to send probes?",
      "o": [
       "Active",
       "Infrastructure",
       "Ad hoc",
       "Passive"
      ],
      "a": [
       0
      ],
      "why": "The client must actively ask."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.4.6 Check Understanding",
    "questions": [
     {
      "q": "What IP versions does CAPWAP support?",
      "o": [
       "IPv4 only",
       "IPv6 only",
       "IPv4 by default, but can configure IPv6",
       "IPv6 by default, but can configure IPv4"
      ],
      "a": [
       2
      ],
      "why": "IPv4 is the normal setting."
     },
     {
      "q": "What UDP ports and IP protocols are used by CAPWAP for IPv4? (Choose three.)",
      "o": [
       "17",
       "136",
       "5246",
       "5247",
       "802.11"
      ],
      "a": [
       0,
       2,
       3
      ],
      "why": "IPv4 uses protocol 17 with ports 5246 and 5247."
     },
     {
      "q": "What UDP ports and IP protocols are used by CAPWAP for IPv6? (Choose three.)",
      "o": [
       "17",
       "136",
       "5246",
       "5247",
       "802.11"
      ],
      "a": [
       1,
       2,
       3
      ],
      "why": "IPv6 uses protocol 136 with the same ports."
     },
     {
      "q": "In the split MAC architecture for CAPWAP, which of the following are the responsibility of the AP? (Choose four.)",
      "o": [
       "Authentication",
       "Packet acknowledgments and retransmissions",
       "Beacons and probe responses",
       "Association and re-association of roaming clients",
       "MAC layer data encryption and decryption",
       "Termination of 802.11 traffic on a wired interface",
       "Frame translation to other protocols",
       "Frame queuing and packet prioritization"
      ],
      "a": [
       1,
       2,
       4,
       7
      ],
      "why": "The AP handles time-critical radio tasks."
     },
     {
      "q": "In the split MAC architecture for CAPWAP, which of the following are the responsibility of the WLC? (Choose four.)",
      "o": [
       "Authentication",
       "Packet acknowledgments and retransmissions",
       "Beacons and probe responses",
       "Association and re-association of roaming clients",
       "MAC layer data encryption and decryption",
       "Termination of 802.11 traffic on a wired interface",
       "Frame translation to other protocols",
       "Frame queuing and packet prioritization"
      ],
      "a": [
       0,
       3,
       5,
       6
      ],
      "why": "The controller handles central tasks."
     },
     {
      "q": "True or False: DTLS is enabled by default on the control and data CAPWAP tunnels.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "Only the control tunnel is encrypted by default."
     },
     {
      "q": "Which of the following statements are true about modes of operation for a FlexConnect AP? (Choose two.)",
      "o": [
       "In connect mode, the WLC is unreachable and the AP switches local traffic and performs client authentication locally",
       "In standalone mode, the WLC is unreachable and the AP switches local traffic and performs client authentication locally",
       "In connect mode, the WLC is reachable and performs all its CAPWAP functions",
       "In standalone mode, the WLC is reachable and performs all its CAPWAP functions"
      ],
      "a": [
       1,
       2
      ],
      "why": "The mode depends on whether the controller can be reached."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.5.4 Check Understanding",
    "questions": [
     {
      "q": "Which of the following modulation techniques rapidly switches a signal among frequency channels?",
      "o": [
       "DSSS",
       "FHSS",
       "OFDM",
       "OFDMA"
      ],
      "a": [
       1
      ],
      "why": "It hops between channels."
     },
     {
      "q": "Which of the following modulation techniques spreads a signal over a larger frequency band?",
      "o": [
       "DSSS",
       "FHSS",
       "OFDM",
       "OFDMA"
      ],
      "a": [
       0
      ],
      "why": "It spreads the signal wider."
     },
     {
      "q": "Which of the following modulation techniques is used in the new 802.11ax standard?",
      "o": [
       "DSSS",
       "FHSS",
       "OFDM",
       "OFDMA"
      ],
      "a": [
       3
      ],
      "why": "802.11ax uses OFDMA to serve several users at once."
     },
     {
      "q": "How many channels are available for the 2.4 GHz band in Europe?",
      "o": [
       "11",
       "13",
       "14",
       "24"
      ],
      "a": [
       1
      ],
      "why": "Europe allows 13 channels."
     },
     {
      "q": "How many channels are available for the 5 GHz band?",
      "o": [
       "11",
       "13",
       "14",
       "24"
      ],
      "a": [
       3
      ],
      "why": "The course lists 24 channels."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.6.6 Check Understanding",
    "questions": [
     {
      "q": "Which of the following is most likely NOT the source of a wireless DoS attack?",
      "o": [
       "Radio interference",
       "Improperly configured devices",
       "Rogue AP",
       "Malicious user"
      ],
      "a": [
       2
      ],
      "why": "A rogue AP is mainly an unauthorized entry point."
     },
     {
      "q": "True or False: A rogue AP is a misconfigured AP connected to the network and a possible source of DoS attacks.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "A rogue AP is one added without permission."
     },
     {
      "q": "What type of attack is an \"evil twin AP\" attack?",
      "o": [
       "DoS",
       "MITM",
       "Wireless intruder",
       "Radio interference"
      ],
      "a": [
       1
      ],
      "why": "The fake AP sits between the user and the network."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.7.9 Check Understanding",
    "questions": [
     {
      "q": "What are the best ways to secure WLANs? (Choose two.)",
      "o": [
       "Authentication",
       "SSID cloaking",
       "Encryption",
       "MAC address filtering"
      ],
      "a": [
       0,
       2
      ],
      "why": "Hiding names and filtering addresses are easy to bypass."
     },
     {
      "q": "Which of the following authentication methods does not use a password shared between the wireless client and the AP?",
      "o": [
       "WEP",
       "WPA",
       "WPA2",
       "WPA3",
       "Open"
      ],
      "a": [
       4
      ],
      "why": "Open needs no password."
     },
     {
      "q": "Which encryption method is used by the original 802.11 specification?",
      "o": [
       "AES",
       "TKIP",
       "AES or TKIP",
       "RC4"
      ],
      "a": [
       3
      ],
      "why": "The original standard used WEP with RC4."
     },
     {
      "q": "Which of the following encryption methods uses CCMP to recognize if the encrypted and non-encrypted bits have been altered?",
      "o": [
       "RC4",
       "TKIP",
       "AES"
      ],
      "a": [
       2
      ],
      "why": "AES uses CCMP."
     },
     {
      "q": "Which of the following authentication methods has the user enter a pre-shared password? (Choose two)",
      "o": [
       "Open",
       "WPA Personal",
       "WPA Enterprise",
       "WPA2 Personal",
       "WPA2 Enterprise"
      ],
      "a": [
       1,
       3
      ],
      "why": "Personal modes use a shared password."
     }
    ]
   },
   {
    "module": "Module 12: WLAN Concepts",
    "title": "12.8.2 Module Quiz",
    "questions": [
     {
      "q": "In the context of mobile devices, what does the term tethering involve?",
      "o": [
       "Connecting a mobile device to another mobile device or computer to share a network connection",
       "Connecting a mobile device to a hands-free headset",
       "Connecting a mobile device to a 4G cellular network",
       "Connecting a mobile device to a USB port on a computer in order to charge the mobile device"
      ],
      "a": [
       0
      ],
      "why": "Tethering shares one device's connection."
     },
     {
      "q": "Which feature of 802.11n wireless access points allows them to transmit data at faster speeds than previous versions of 802.11 Wi-Fi standards did?",
      "o": [
       "SPS",
       "WPS",
       "MIMO",
       "MITM"
      ],
      "a": [
       2
      ],
      "why": "MIMO uses several antennas at once."
     },
     {
      "q": "Which method of wireless authentication is currently considered to be the strongest?",
      "o": [
       "WEP",
       "WPA",
       "WPA2",
       "Open",
       "Shared key"
      ],
      "a": [
       2
      ],
      "why": "WPA2 is the strongest of these choices."
     },
     {
      "q": "Which parameter is commonly used to identify a wireless network name when a home wireless AP is being configured?",
      "o": [
       "Ad hoc",
       "BESS",
       "ESS",
       "SSID"
      ],
      "a": [
       3
      ],
      "why": "The SSID is the network name."
     },
     {
      "q": "Which characteristic describes a wireless client operating in active mode?",
      "o": [
       "Ability to dynamically change channels",
       "Must know the SSID to connect to an AP",
       "Must be configured for security before attaching to an AP",
       "Broadcasts probes that request the SSID"
      ],
      "a": [
       1
      ],
      "why": "The client asks for a specific network."
     },
     {
      "q": "Which IEEE standard operates at wireless frequencies in both the 5 GHz and 2.4 GHz ranges?",
      "o": [
       "802.11n",
       "802.11g",
       "802.11b",
       "802.11a"
      ],
      "a": [
       0
      ],
      "why": "802.11n is dual band."
     },
     {
      "q": "Which statement describes an autonomous access point?",
      "o": [
       "It is used for networks that require a large number of access points.",
       "It is a standalone access point.",
       "It is server-dependent.",
       "It is managed by a WLAN controller."
      ],
      "a": [
       1
      ],
      "why": "It is configured on its own."
     },
     {
      "q": "Which two roles are typically performed by a wireless router that is used in a home or small business? (Choose two.)",
      "o": [
       "Repeater",
       "Access point",
       "WLAN controller",
       "Ethernet switch",
       "RADIUS authentication server"
      ],
      "a": [
       1,
       3
      ],
      "why": "It provides wireless access and wired ports."
     },
     {
      "q": "Which protocol and port numbers are used by both IPv4 and IPv6 CAPWAP tunnels? (Choose two.)",
      "o": [
       "UDP",
       "TCP",
       "ICMP",
       "5246 and 5247",
       "17 and 163"
      ],
      "a": [
       0,
       3
      ],
      "why": "CAPWAP uses UDP ports 5246 and 5247."
     },
     {
      "q": "If three 802.11b access points need to be deployed in close proximity, which three frequency channels should be used? (Choose three.)",
      "o": [
       "1",
       "3",
       "5",
       "6",
       "8",
       "11"
      ],
      "a": [
       0,
       3,
       5
      ],
      "why": "These channels do not overlap."
     },
     {
      "q": "Which type of telecommunication technology is used to provide Internet access to vessels at sea?",
      "o": [
       "Satellite",
       "WiMax",
       "Cellular",
       "Municipal WiFi"
      ],
      "a": [
       0
      ],
      "why": "Only satellite reaches open sea."
     },
     {
      "q": "Which wireless network topology is being configured by a technician who is installing a keyboard, a mouse, and headphones, each of which uses Bluetooth?",
      "o": [
       "Ad hoc mode",
       "Hotspot",
       "Infrastructure mode",
       "Mixed mode"
      ],
      "a": [
       0
      ],
      "why": "Devices connect directly to each other."
     },
     {
      "q": "Which type of wireless topology is created when two or more Basic Service Sets are interconnected by Ethernet?",
      "o": [
       "IBSS",
       "BSS",
       "WiFi Direct",
       "ESS",
       "Ad hoc WLAN"
      ],
      "a": [
       3
      ],
      "why": "An ESS links several BSSs."
     },
     {
      "q": "What Wi-Fi management frame is regularly broadcast by APs to announce their presence?",
      "o": [
       "Probe",
       "Beacon",
       "Association",
       "Authentication"
      ],
      "a": [
       1
      ],
      "why": "Beacons advertise the network."
     }
    ]
   },
   {
    "module": "Module 13: WLAN Configuration",
    "title": "13.5.4 Module Quiz",
    "questions": [
     {
      "q": "A user is configuring a wireless access point and wants to prevent any neighbors from discovering the network. What action does the user need to take?",
      "o": [
       "Disable SSID broadcast.",
       "Enable WPA encryption.",
       "Configure DMZ settings.",
       "Configure a DNS server."
      ],
      "a": [
       0
      ],
      "why": "The network name is no longer advertised."
     },
     {
      "q": "When a wireless network in a small office is being set up, which type of IP addressing is typically used on the networked devices?",
      "o": [
       "Public",
       "Private",
       "Network",
       "Wireless"
      ],
      "a": [
       1
      ],
      "why": "Internal devices use private addresses."
     },
     {
      "q": "A user has just purchased a generic home router and would like to secure it. What should be done to help secure the wireless home router?",
      "o": [
       "Change the default administrator password.",
       "Set a private IPv4 network for the internal network.",
       "Change the default SSID.",
       "Allow only IPv6 traffic to enter the router."
      ],
      "a": [
       0
      ],
      "why": "Default passwords are widely known."
     },
     {
      "q": "Which protocol could be used by a company to monitor devices such as a wireless LAN controller (WLC)?",
      "o": [
       "NTP",
       "PAT",
       "SNMP",
       "SSH"
      ],
      "a": [
       2
      ],
      "why": "SNMP is made for monitoring."
     },
     {
      "q": "When configuring a Cisco 3500 series wireless LAN controller (WLC) for a WPA2 Enterprise WLAN, what has to be created on the WLC before creating the new WLAN?",
      "o": [
       "A new SSID",
       "A security module",
       "A security policy",
       "A VLAN for the wireless network"
      ],
      "a": [
       3
      ],
      "why": "The WLAN is tied to a VLAN interface."
     },
     {
      "q": "What is a DHCP scope as it relates to a WLAN configured on the WLC controller?",
      "o": [
       "A corporate plan for allocation of IP addresses for wireless clients",
       "A pool of IP addresses for WLAN clients",
       "Security rules associated with DHCP for WLANs",
       "The distance allotted for wireless clients that can receive IP addressing information"
      ],
      "a": [
       1
      ],
      "why": "It is the range of addresses to hand out."
     },
     {
      "q": "Why would a technician configure a passphrase for a WLAN on a wireless router?",
      "o": [
       "To protect someone from changing the configuration",
       "To configure wireless client authentication",
       "To protect someone from cabling directly to the router and accessing the router",
       "To protect the SSID from being changed"
      ],
      "a": [
       1
      ],
      "why": "Clients need it to join."
     },
     {
      "q": "A customer installs a wireless access point at home in the closet next to the kitchen. The customer mentions that the wireless communication performance seems degraded when the cordless phone or the microwave oven is in use. What is the possible reason for this degradation?",
      "o": [
       "The access point is close to walls.",
       "The cordless phone joins the WLAN and shares the available bandwidth.",
       "The wireless signal is in the same radio frequency range as the household devices are in.",
       "The access point is on the same electrical circuit as the phone base unit and microwave oven are.",
       "The surge of electricity when a microwave oven is in use disrupts the operation of the access point."
      ],
      "a": [
       2
      ],
      "why": "They interfere on the same frequency."
     },
     {
      "q": "What functionality is required on routers to provide remote workers with VoIP and videoconferencing capabilities?",
      "o": [
       "IPsec",
       "QoS",
       "VPN",
       "PPPoE"
      ],
      "a": [
       1
      ],
      "why": "QoS gives voice and video priority."
     },
     {
      "q": "A wireless router is displaying the IP address of 192.168.0.1. What could this mean?",
      "o": [
       "The NAT function is not working on the wireless router.",
       "The wireless router still has the factory default IP address.",
       "Dynamic IP address allocation has been configured on the router and is functioning correctly.",
       "The wireless router has been configured to use the frequencies on channel 1."
      ],
      "a": [
       1
      ],
      "why": "This is a common default address."
     },
     {
      "q": "A laptop cannot connect to a wireless access point. Which two troubleshooting steps should be taken first? (Choose two.)",
      "o": [
       "Ensure that the wireless NIC is enabled.",
       "Ensure that the laptop antenna is attached.",
       "Ensure that the wireless SSID is chosen.",
       "Ensure that the correct network media is selected.",
       "Ensure that the NIC is configured for the proper frequency."
      ],
      "a": [
       0,
       2
      ],
      "why": "Check the simplest settings first."
     },
     {
      "q": "In setting up a small office network, the network administrator decides to assign private IP addresses dynamically to workstations and mobile devices. Which feature must be enabled on the company router in order for office devices to access the internet?",
      "o": [
       "QoS",
       "NAT",
       "UPnP",
       "MAC filtering"
      ],
      "a": [
       1
      ],
      "why": "NAT turns private addresses into public ones."
     },
     {
      "q": "What is a difference between autonomous APs that operate in a home environment and controller-based APs that operate in a corporate environment?",
      "o": [
       "Autonomous APs incorporate the functions of a router, switch, and AP into one device.",
       "Autonomous APs do not support PoE.",
       "Controller-based APs can be automatically configured and managed by a WLAN controller.",
       "Controller-based APs are known as lightweight APs and require an initial configuration to operate."
      ],
      "a": [
       2
      ],
      "why": "A controller manages them centrally."
     },
     {
      "q": "Which WLC tab would a network administrator typically use to see a summary view of the most heavily used WLANs including the number of clients using a particular WLAN?",
      "o": [
       "Commands",
       "Controller",
       "Monitor",
       "WLANs"
      ],
      "a": [
       2
      ],
      "why": "The Monitor tab shows usage summaries."
     },
     {
      "q": "Users on an IEEE 802.11n network are complaining of slow speeds. The network administrator checks the AP and verifies it is operating properly. What can be done to improve the wireless performance in the network?",
      "o": [
       "Split the wireless traffic between the 802.11n 2.4 GHz band and the 5 GHz band.",
       "Change the authentication method on the AP.",
       "Switch to an 802.11g AP.",
       "Set the AP to mixed mode."
      ],
      "a": [
       0
      ],
      "why": "Using both bands spreads the load."
     }
    ]
   },
   {
    "module": "Module 14: Routing Concepts",
    "title": "14.1.7 Check Your Understanding",
    "questions": [
     {
      "q": "What table does a router use to determine how to forward an IP packet?",
      "o": [
       "ARP table",
       "MAC address table",
       "Neighbor cache",
       "Routing table"
      ],
      "a": [
       3
      ],
      "why": "Routers forward using the routing table."
     },
     {
      "q": "What action will a router take on a packet with a destination IP address that is on a remote network?",
      "o": [
       "It will forward the packet directly to the device with the destination IP address of the packet.",
       "It will forward the packet to a next-hop router.",
       "It will forward the packet to an Ethernet switch.",
       "It will drop the packet."
      ],
      "a": [
       1
      ],
      "why": "Remote networks are reached through another router."
     },
     {
      "q": "Which of the following routes may be found in a routing table? (Choose all that apply.)",
      "o": [
       "Directly connected networks",
       "Static routes",
       "Dynamic routing protocol routes",
       "Default route"
      ],
      "a": [
       0,
       1,
       2,
       3
      ],
      "why": "All four can appear."
     },
     {
      "q": "What is used to determine the minimum number of far-left bits that must match between the prefix in the route entry and the destination IP address.",
      "o": [
       "Prefix length in the routing table entry",
       "Prefix length of the destination IP address",
       "The classful address of the network address"
      ],
      "a": [
       0
      ],
      "why": "The route's prefix length sets how many bits must match."
     }
    ]
   },
   {
    "module": "Module 14: Routing Concepts",
    "title": "14.2.4 Check Your Understanding",
    "questions": [
     {
      "q": "If a router needs to send an ARP Request for the destination IPv4 address of the packet, this means the packet will be forwarded:",
      "o": [
       "To a next-hop router",
       "To the device with the destination IPv4 address of the packet"
      ],
      "a": [
       1
      ],
      "why": "ARP for the destination means it is on a connected network."
     },
     {
      "q": "If a router needs to send an ARP Request for the IPv4 address in one of its route entries, this means the packet will be forwarded:",
      "o": [
       "To a next-hop router",
       "To the device with the destination IPv4 address of the packet"
      ],
      "a": [
       0
      ],
      "why": "The address in the route entry is the next hop."
     },
     {
      "q": "Which packet forwarding method is used by default on Cisco routers?",
      "o": [
       "Process switching",
       "Fast switching",
       "Cisco Express Forwarding",
       "Ethernet switching"
      ],
      "a": [
       2
      ],
      "why": "CEF is the default."
     }
    ]
   },
   {
    "module": "Module 14: Routing Concepts",
    "title": "14.4.13 Check Your Understanding",
    "questions": [
     {
      "q": "Which routing table principle is not correct?",
      "o": [
       "Every router makes its decision alone, based on the information it has in its own routing table.",
       "The fact that one router has certain information in its routing table does not mean that other routers have the same information.",
       "Routing information about a path from one network to another also provides routing information about the reverse, or return, path."
      ],
      "a": [
       2
      ],
      "why": "A forward route does not guarantee a return route."
     },
     {
      "q": "Which route entry would be used for a packet with a destination IP address that matches an IP address of one of the router interfaces?",
      "o": [
       "C for Directly Connected",
       "L for Local",
       "S for Static",
       "Depends on the source of the route"
      ],
      "a": [
       1
      ],
      "why": "Local entries are the router's own addresses."
     },
     {
      "q": "What type of network is accessed by a single route and the router has only one neighbor?",
      "o": [
       "Stub network",
       "Directly connected network",
       "Next-hop network",
       "Local network"
      ],
      "a": [
       0
      ],
      "why": "A stub network has one way in and out."
     },
     {
      "q": "Which two route sources have the ability to automatically discover a new best path when there is a change in the topology? (Choose two.)",
      "o": [
       "Static route",
       "OSPF",
       "EIGRP",
       "Default route"
      ],
      "a": [
       1,
       2
      ],
      "why": "Dynamic protocols adapt on their own."
     },
     {
      "q": "True or False? A default route can only be a static route.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "why": "It can also be learned from a routing protocol."
     },
     {
      "q": "A network administrator configures a static route for the same destination network that was learned automatically by the router using OSPF. Which route will be installed and why?",
      "o": [
       "Static route because it has a lower metric",
       "Static route because it has a lower administrative distance",
       "OSPF route because it has a lower metric",
       "OSPF route because it has a lower administrative distance"
      ],
      "a": [
       1
      ],
      "why": "Static is 1 and OSPF is 110. Lower wins."
     }
    ]
   },
   {
    "module": "Module 14: Routing Concepts",
    "title": "14.5.6 Check Your Understanding",
    "questions": [
     {
      "q": "Which type of routing automatically adapts to topology changes?",
      "o": [
       "Static routes",
       "Dynamic routing protocols",
       "Both static routes and dynamic routing protocols"
      ],
      "a": [
       1
      ],
      "why": "Routing protocols react to changes."
     },
     {
      "q": "What type of routing is typically used with a stub network?",
      "o": [
       "Static routes",
       "Dynamic routing protocol"
      ],
      "a": [
       0
      ],
      "why": "One way in and out needs only a simple route."
     },
     {
      "q": "What metric is used by OSPF to determine the best path?",
      "o": [
       "Hop count",
       "Cost",
       "Bandwidth and delay",
       "Decided by the network administrator"
      ],
      "a": [
       1
      ],
      "why": "OSPF uses cost."
     },
     {
      "q": "What term is used to describe routing over two or more paths to a destination with equal cost metrics?",
      "o": [
       "Equal path selection",
       "Equal packet forward",
       "Equal cost load balancing",
       "Equal cost routing"
      ],
      "a": [
       2
      ],
      "why": "Traffic is shared across equal paths."
     }
    ]
   },
   {
    "module": "Module 14: Routing Concepts",
    "title": "14.6.2 Module Quiz",
    "questions": [
     {
      "q": "Which feature on a Cisco router permits the forwarding of traffic for which there is no specific route?",
      "o": [
       "Next-hop",
       "Route source",
       "Outgoing interface",
       "Gateway of last resort"
      ],
      "a": [
       3
      ],
      "why": "It catches traffic with no matching route."
     },
     {
      "q": "Which three advantages are provided by static routing? (Choose three.)",
      "o": [
       "No intervention is required to maintain changing route information.",
       "Static routes scale well as the network grows.",
       "Static routing does not advertise over the network, thus providing better security.",
       "The path a static route uses to send data is known.",
       "Configuration of static routes is error-free.",
       "Static routing typically uses less network bandwidth and fewer CPU operations than dynamic routing does."
      ],
      "a": [
       2,
       3,
       5
      ],
      "why": "Secure, predictable and light on resources."
     },
     {
      "q": "What are two functions of dynamic routing protocols? (Choose two.)",
      "o": [
       "To maintain routing tables",
       "To avoid exposing network information",
       "To assure low router overhead",
       "To discover the network",
       "To choose the path that is specified by the administrator"
      ],
      "a": [
       0,
       3
      ],
      "why": "They find networks and keep tables current."
     },
     {
      "q": "What is an advantage of using dynamic routing protocols instead of static routing?",
      "o": [
       "Easier to implement",
       "More secure in controlling routing updates",
       "Ability to actively search for new routes if the current path becomes unavailable",
       "Fewer router resource overhead requirements"
      ],
      "a": [
       2
      ],
      "why": "They adapt when a path fails."
     },
     {
      "q": "Which value represents the \"trustworthiness\" of a route and is used to determine which route to install into the routing table when there are multiple routes toward the same destination?",
      "o": [
       "Administrative distance",
       "Metric",
       "Routing protocol",
       "Outgoing interface"
      ],
      "a": [
       0
      ],
      "why": "A lower distance is trusted more."
     },
     {
      "q": "Which packet-forwarding method does a router use to make switching decisions when it is using a forwarding information base and an adjacency table?",
      "o": [
       "Cisco Express Forwarding",
       "Fast switching",
       "Process switching",
       "Flow process"
      ],
      "a": [
       0
      ],
      "why": "CEF uses both tables."
     },
     {
      "q": "Which type of route would typically be used on a border router so that devices inside the company could access the Internet?",
      "o": [
       "Default",
       "Summary",
       "Directly connected",
       "Static"
      ],
      "a": [
       0
      ],
      "why": "It covers all unknown destinations."
     },
     {
      "q": "What are two functions of a router? (Choose two.)",
      "o": [
       "It determines the best path to send packets.",
       "A router connects multiple IP networks.",
       "It provides segmentation at Layer 2.",
       "It builds a routing table based on ARP requests.",
       "It controls the flow of data via the use of Layer 2 addresses."
      ],
      "a": [
       0,
       1
      ],
      "why": "Routers link networks and pick paths."
     },
     {
      "q": "When a router learns that multiple paths are available to a destination network from the same routing protocol, which factor is considered by a router to choose the best path to forward a packet?",
      "o": [
       "The fastest bandwidth of exiting interfaces",
       "The order of paths on the routing table",
       "The lowest metric",
       "The reliability value of the neighboring routers"
      ],
      "a": [
       2
      ],
      "why": "Lowest metric wins within one protocol."
     },
     {
      "q": "Which two route source codes are automatically created within a routing table whenever a router interface is configured with an IP address and activated? (Choose two.)",
      "o": [
       "L",
       "D",
       "S",
       "O",
       "C"
      ],
      "a": [
       0,
       4
      ],
      "why": "Local and Connected."
     },
     {
      "q": "The output of the show ip route command contains the following entry: S 10.2.0.0 [1/0] via 172.16.2.2. What value is indicated by the 1 in the [1/0] portion of the output?",
      "o": [
       "Interface ID through which the network can be reached",
       "Metric",
       "Administrative distance",
       "Number of hops"
      ],
      "a": [
       2
      ],
      "why": "The format is [distance/metric]."
     },
     {
      "q": "Which type of static route creates a gateway of last resort?",
      "o": [
       "Standard static route",
       "Floating static route",
       "Summary static route",
       "Default static route"
      ],
      "a": [
       3
      ],
      "why": "A default route sets the last resort."
     },
     {
      "q": "What are two common types of static routes in routing tables? (Choose two)",
      "o": [
       "A static route to a specific network",
       "A default static route",
       "A static route converted from a route that is learned through a dynamic routing protocol",
       "A static route shared between two neighboring routers",
       "A built-in static route by IOS"
      ],
      "a": [
       0,
       1
      ],
      "why": "Specific and default."
     },
     {
      "q": "What are two reasons why an administrator might choose to use static routing rather than dynamic routing? (Choose two.)",
      "o": [
       "Static routing uses less router processing and bandwidth.",
       "Static routing is more scalable.",
       "Static routing is more secure.",
       "Static routing does not require complete knowledge of the whole network.",
       "Static routing is easier to maintain in large networks."
      ],
      "a": [
       0,
       2
      ],
      "why": "Lighter and safer."
     },
     {
      "q": "What address and prefix length is used when configuring an IPv6 default static route?",
      "o": [
       "::/0",
       "0.0.0.0/0",
       "::1/128",
       "FF02::1/8"
      ],
      "a": [
       0
      ],
      "why": "::/0 matches every IPv6 address."
     }
    ]
   },
   {
    "module": "Module 15: IP Static Routing",
    "title": "15.1.8 Check Your Understanding",
    "questions": [
     {
      "q": "Which two methods can be used to identify the next hop in a static route? (Choose two.)",
      "o": [
       "Destination interface",
       "Next hop IP address",
       "Destination network address",
       "Exit interface",
       "Source IP address"
      ],
      "a": [
       1,
       3
      ],
      "why": "Name an address or an exit interface."
     },
     {
      "q": "Which IPv4 static route statement is true?",
      "o": [
       "The destination network is identified using the network address and wildcard mask",
       "The distance keyword is used to create a fully specified static route.",
       "The source network is identified using the network address and wildcard mask.",
       "Using the exit interface only is common in a point to point configuration"
      ],
      "a": [
       3
      ],
      "why": "A point to point link has only one neighbor."
     },
     {
      "q": "How is the destination network in an IPv6 static route identified?",
      "o": [
       "Using an IPv6 prefix and prefix length",
       "Using an IPv6 prefix and subnet mask",
       "Using an IPv6 prefix and wildcard mask",
       "Using an IPv6 prefix only"
      ],
      "a": [
       0
      ],
      "why": "IPv6 uses prefix and length."
     }
    ]
   },
   {
    "module": "Module 15: IP Static Routing",
    "title": "15.6.4 Module Quiz",
    "questions": [
     {
      "q": "A network administrator configures a router by the command ip route 0.0.0.0 0.0.0.0 209.165.200.226. What is the purpose of this command?",
      "o": [
       "To forward packets destined for the network 0.0.0.0 to the device with IP address 209.165.200.226",
       "To provide a route to forward packets for which there is no route in the routing table",
       "To add a dynamic route for the destination network 0.0.0.0 to the routing table",
       "To forward all packets to the device with IP address 209.165.200.226"
      ],
      "a": [
       1
      ],
      "why": "It is a default route."
     },
     {
      "q": "Which type of static route that is configured on a router uses only the exit interface?",
      "o": [
       "Directly connected static route",
       "Recursive static route",
       "Default static route",
       "Fully specified static route"
      ],
      "a": [
       0
      ],
      "why": "Only the exit interface is named."
     },
     {
      "q": "A network administrator uses the command ip route 172.18.0.0 255.255.0.0 S0/0/1 to configure a floating static route on a router. That route will function as a backup route to reach the EIGRP learned network 172.18.0.0/16. After this configuration, the EIGRP route is removed from the routing table even though EIGRP is still functioning properly. Why is the static route not functioning as intended?",
      "o": [
       "The next hop neighbor IP address is not configured.",
       "The destination network is incorrectly configured.",
       "The administrative distance value is not high enough on the static route.",
       "The network mask is incorrectly configured."
      ],
      "a": [
       2
      ],
      "why": "The default static distance of 1 beats EIGRP."
     },
     {
      "q": "What type of static route is created when the next-hop IP address and exit interface are specified?",
      "o": [
       "Fully specified static route",
       "Directly connected static route",
       "Floating static route",
       "Recursive static route"
      ],
      "a": [
       0
      ],
      "why": "Both values are given."
     },
     {
      "q": "What is the correct syntax of a floating static route?",
      "o": [
       "ip route 209.165.200.228 255.255.255.248 10.0.0.1 120",
       "ip route 172.16.0.0 255.248.0.0 10.0.0.1",
       "ip route 0.0.0.0 0.0.0.0 serial 0/0/0",
       "ip route 209.165.200.228 255.255.255.248 serial 0/0/0"
      ],
      "a": [
       0
      ],
      "why": "The 120 at the end raises the distance."
     },
     {
      "q": "Which static route statement shows a recursive IPv6 static route?",
      "o": [
       "Ipv6 route 0::/0 S0/0/0 254",
       "Ipv6 route 0::/0 S0/0/0",
       "Ipv6 route 2001:db8:cafe:1::/56 2001:db8:1000:10::1",
       "Ipv6 route 2001:db8:cafe:1::/56 S0/0/0",
       "Ipv6 route 2001:db8:cafe:1::/56 S0/0/0 2001:db8:1000:10::1"
      ],
      "a": [
       2
      ],
      "why": "Only a next hop, so the router looks up the exit."
     },
     {
      "q": "A network administrator is configuring a route to forward packets to a specific web server. What type of route should be configured by the administrator?",
      "o": [
       "A default route",
       "A static route with an administrative distance higher than 1",
       "A host route",
       "An OSPF route",
       "An EIGRP route"
      ],
      "a": [
       2
      ],
      "why": "A host route targets one address."
     },
     {
      "q": "Which command would create a valid IPv6 default route?",
      "o": [
       "ipv6 route ::/128 2001:db8:acad:1::1",
       "ipv6 route ::/0 2001:db8:acad:2::a",
       "ipv6 route 2001:db8:acad:1::/64 ::1",
       "ipv6 route ::/0 fe80::1"
      ],
      "a": [
       1
      ],
      "why": "::/0 with a global next hop. A link-local one also needs an exit interface."
     },
     {
      "q": "What is a characteristic of a default static route?",
      "o": [
       "It is configured with a higher administrative distance than is the original dynamic routing protocol.",
       "It uses a single network address to send multiple static routes to one destination address.",
       "It backs up a route already discovered by a dynamic routing protocol.",
       "It identifies the gateway IP address to which the router sends all IP packets for which it does not have a learned or static route."
      ],
      "a": [
       3
      ],
      "why": "It is the catch-all path."
     },
     {
      "q": "What is the purpose of a floating static route?",
      "o": [
       "It allows an alternate connection to be used when the preferred link fails.",
       "It allows summarization of contiguous networks.",
       "It is commonly used when a dynamic routing protocol is not being used.",
       "It allows connectivity to remote destinations that are not contained in the routing table."
      ],
      "a": [
       0
      ],
      "why": "It is a backup."
     },
     {
      "q": "Which IPv6 static route would serve as a backup route to a dynamic route learned through OSPF?",
      "o": [
       "ipv6 route 2001:db8:acad:1::/32 2001:db8:acad:6::100",
       "ipv6 route 2001:db8:acad:1::/32 2001:db8:acad:6::2 100",
       "ipv6 route 2001:db8:acad:1::/32 gigabitethernet0/0 2001:db8:acad:6::100 100",
       "ipv6 route 2001:db8:acad:1::/32 2001:db8:acad:6::2 200"
      ],
      "a": [
       3
      ],
      "why": "200 is higher than OSPF's 110."
     },
     {
      "q": "What command, or set of commands, would be used to determine if the following configuration on router HQ works as designed? ip route 0.0.0.0 0.0.0.0 serial 0/0/0 10 / ip route 0.0.0.0 0.0.0.0 serial 0/1/0",
      "o": [
       "show ip route",
       "traceroute 128.107.0.99",
       "ping 128.107.0.99 and ping 64.100.0.5",
       "show ip interface brief",
       "interface serial 0/1/0, shutdown, end, show ip route"
      ],
      "a": [
       4
      ],
      "why": "Shut the main link and see the backup appear."
     },
     {
      "q": "Which type of static route typically uses the distance parameter in the ip route global configuration command?",
      "o": [
       "Standard static route",
       "Default static route",
       "Floating static route",
       "Summary static route"
      ],
      "a": [
       2
      ],
      "why": "Distance makes it a backup."
     },
     {
      "q": "Why would a floating static route be configured with an administrative distance that is higher than the administrative distance of a dynamic routing protocol that is running on the same router?",
      "o": [
       "To load-balance the traffic",
       "To act as a gateway of last resort",
       "To be the priority route in the routing table",
       "To be used as a backup route"
      ],
      "a": [
       3
      ],
      "why": "It is used only if the dynamic route fails."
     },
     {
      "q": "What network address and subnet mask combination would be used to create a default static route that matches any IPv4 destination?",
      "o": [
       "0.0.0.0 255.255.255.255",
       "255.255.255.255 255.255.255.255",
       "0.0.0.0 0.0.0.0",
       "255.255.255.255 0.0.0.0"
      ],
      "a": [
       2
      ],
      "why": "All zeros matches everything."
     }
    ]
   },
   {
    "module": "Module 16: Troubleshoot Static and Default Routes",
    "title": "16.1.2 Check Your Understanding",
    "questions": [
     {
      "q": "Refer to the exhibit. True or False? R1 must encapsulate received packets into new frames before forwarding them to R2. (Exhibit: R1 connects to R2 over a serial link 172.16.2.0/24.)",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ],
      "why": "Every new link needs a new frame."
     },
     {
      "q": "Refer to the exhibit. True or False? R2 will forward frames to R3 with an all 1s Layer 2 address. (Exhibit: R2 connects to R3 over a serial link 192.168.1.0/24.)",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ],
      "why": "A point to point serial link needs no real MAC address."
     },
     {
      "q": "Refer to the exhibit. What action will R3 take to forward a frame if it does not have an entry in the ARP table to resolve a destination MAC address? (Exhibit: R3 connects to PC3 on 192.168.2.0/24.)",
      "o": [
       "Sends a DNS request",
       "Drops the frame",
       "Sends an ARP request",
       "Sends frame to the default gateway"
      ],
      "a": [
       2
      ],
      "why": "ARP finds the MAC address."
     }
    ]
   },
   {
    "module": "Module 16: Troubleshoot Static and Default Routes",
    "title": "16.3.4 Module Quiz",
    "questions": [
     {
      "q": "Which sequence correctly identifies the order of the steps that a router will perform when it receives a packet on an Ethernet interface?",
      "o": [
       "Examines destination IP, examines destination MAC, identifies Ethernet Type field, de-encapsulates frame",
       "Examines destination MAC, identifies Ethernet Type field, de-encapsulates frame, examines destination IP",
       "Examines destination IP, examines destination MAC, de-encapsulates frame, identifies Ethernet Type field",
       "De-encapsulates frame, examines destination MAC, identifies Ethernet Type field, examines destination IP",
       "Examines destination MAC, identifies Ethernet Type field, examines destination IP, de-encapsulates frame"
      ],
      "a": [
       1
      ],
      "why": "Check the frame first, unpack it, then read the IP address."
     },
     {
      "q": "Which three IOS troubleshooting commands can help to isolate problems with a static route? (Choose three.)",
      "o": [
       "show version",
       "ping",
       "tracert",
       "show ip route",
       "show ip interface brief",
       "show arp"
      ],
      "a": [
       1,
       3,
       4
      ],
      "why": "Test reach, check routes and check interfaces. tracert is not an IOS command."
     },
     {
      "q": "A network administrator has entered a static route to an Ethernet LAN that is connected to an adjacent router. However, the route is not shown in the routing table. Which command would the administrator use to verify that the exit interface is up?",
      "o": [
       "show ip interface brief",
       "show ip protocols",
       "show ip route",
       "tracert"
      ],
      "a": [
       0
      ],
      "why": "It shows whether each interface is up."
     },
     {
      "q": "A static route has been configured on a router. However, the destination network no longer exists. What should an administrator do to remove the static route from the routing table?",
      "o": [
       "Change the routing metric for that route.",
       "Nothing. The static route will go away on its own.",
       "Change the administrative distance for that route.",
       "Remove the route using the no ip route command."
      ],
      "a": [
       3
      ],
      "why": "Static routes stay until removed."
     },
     {
      "q": "Which statement describes the sequence of processes executed by a router when it receives a packet from a host to be delivered to a host on another network?",
      "o": [
       "It receives the packet and forwards it directly to the destination host.",
       "It de-encapsulates the packet, selects the appropriate path, and encapsulates the packet to forward it toward the destination host.",
       "It de-encapsulates the packet and forwards it toward the destination host.",
       "It selects the path and forwards it toward the destination host."
      ],
      "a": [
       1
      ],
      "why": "Unpack, choose a path, repack."
     },
     {
      "q": "A network engineer issues the show cdp neighbor command on several network devices during the process of network documentation. What is the purpose of performing this command?",
      "o": [
       "To obtain information about directly connected Cisco devices",
       "To check the networks that are advertised by the neighboring routers",
       "To verify the network addresses that are attached to the network devices",
       "To check the connectivity of PCs that are connected to the network devices"
      ],
      "a": [
       0
      ],
      "why": "CDP lists neighbor Cisco devices."
     },
     {
      "q": "A network administrator notices that a correctly entered static route is not in the routing table. What two router commands would an administrator use to determine if the exit interface was up and the next hop address is available? (Choose two.)",
      "o": [
       "ping",
       "show ip protocols",
       "show ip interface brief",
       "show ip route",
       "tracert"
      ],
      "a": [
       0,
       2
      ],
      "why": "Ping tests the next hop. The brief view shows interface state."
     },
     {
      "q": "A network administrator has entered the following command: ip route 192.168.10.64 255.255.255.192 serial0/0/1. When the network administrator enters the command show ip route, the route is not in the routing table. What should the administrator do next?",
      "o": [
       "Re-enter the command using the correct mask.",
       "Verify that the serial 0/0/1 interface is active and available.",
       "Verify that the 192.168.10.64 network is active within the network infrastructure.",
       "Re-enter the command using a network number rather than a usable IP address."
      ],
      "a": [
       1
      ],
      "why": "A route is hidden if its exit interface is down."
     },
     {
      "q": "What will a router do if it does not have a default route configured and a packet needs to be forwarded to a destination network that is not listed in the routing table?",
      "o": [
       "Forward it to another router",
       "Drop it",
       "Send it back to the source"
      ],
      "a": [
       1
      ],
      "why": "No matching route means drop."
     },
     {
      "q": "What does the letter C mean next to an entry in the output of the show ip route command?",
      "o": [
       "It identifies a network that is a static route.",
       "It identifies a network that is learned through OSPF.",
       "It identifies a network that is learned through EIGRP.",
       "It identifies a network that is directly connected to the router."
      ],
      "a": [
       3
      ],
      "why": "C means connected."
     }
    ]
   }
  ]
 },
 {
  "course": "ENSA",
  "quizzes": [
   {
    "module": "Module 1: Single-Area OSPFv2 Concepts",
    "title": "1.1.7 Check Your Understanding - OSPF Features and Characteristics",
    "questions": [
     {
      "q": "Which of the following OSPF components is associated with the neighbor table?",
      "o": [
       "Dijkstra's algorithm",
       "Link-State database",
       "Routing protocol messages",
       "Adjacency database",
       "Forwarding database"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which of the following OSPF components is responsible for computing the cost of each route?",
      "o": [
       "Dijkstra's algorithm",
       "Link-State database",
       "Routing protocol messages",
       "Adjacency database",
       "Forwarding database"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which of the following OSPF components is associated with the topology table?",
      "o": [
       "Dijkstra's algorithm",
       "Link-State database",
       "Routing protocol messages",
       "Adjacency database",
       "Forwarding database"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which of the following OSPF components is associated with the routing table?",
      "o": [
       "Dijkstra's algorithm",
       "Link-State database",
       "Routing protocol messages",
       "Adjacency database",
       "Forwarding database"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "What is the correct order in the steps for Link-State operation?",
      "o": [
       "1. Execute the SPF Algorithm 2. Establish Neighbor Adjacencies 3. Exchange Link-State Advertisements 4. Choose the Best Route 5. Build the Topology Table",
       "1. Establish Neighbor Adjacencies 2. Choose the Best Route 3. Build the Topology Table 4. Execute the SPF Algorithm 5. Exchange Link-State Advertisements",
       "1. Establish Neighbor Adjacencies 2. Exchange Link-State Advertisements 3. Execute the SPF Algorithm 4. Choose the Best Route 5. Build the Topology Table",
       "1. Establish Neighbor Adjacencies 2. Exchange Link-State Advertisements 3. Build the Topology Table 4. Execute the SPF Algorithm 5. Choose the Best Route"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 1: Single-Area OSPFv2 Concepts",
    "title": "1.2.5 Check Your Understanding - OSPF Packets",
    "questions": [
     {
      "q": "Which of the following OSPF packets contains an abbreviated list of the LSDB of the sending router?",
      "o": [
       "Type 1: Hello packet",
       "Type 2: DBD packet",
       "Type 3: LSR packet",
       "Type 4: LSU packet",
       "Type 5: LSAck packet"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which of the following OSPF packets is used by routers to announce new information?",
      "o": [
       "Type 1: Hello packet",
       "Type 2: DBD packet",
       "Type 3: LSR packet",
       "Type 4: LSU packet",
       "Type 5: LSAck packet"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which of the following OSPF packets is used by routers to request more information?",
      "o": [
       "Type 1: Hello packet",
       "Type 2: DBD packet",
       "Type 3: LSR packet",
       "Type 4: LSU packet",
       "Type 5: LSAck packet"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which of the following OSPF packets is responsible for establishing and maintaining adjacency with other OSPF routers?",
      "o": [
       "Type 1: Hello packet",
       "Type 2: DBD packet",
       "Type 3: LSR packet",
       "Type 4: LSU packet",
       "Type 5: LSAck packet"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which of the following OSPF packets is used to confirm receipt of an LSA?",
      "o": [
       "Type 1: Hello packet",
       "Type 2: DBD packet",
       "Type 3: LSR packet",
       "Type 4: LSU packet",
       "Type 5: LSAck packet"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which of the following is used with the Hello Packet to uniquely identify the originating router?",
      "o": [
       "Hello Interval",
       "Router ID",
       "Designated Router ID",
       "Network Mask",
       "Dead Interval"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 1: Single-Area OSPFv2 Concepts",
    "title": "1.3.7 Check Your Understanding - OSPF Operation",
    "questions": [
     {
      "q": "During this OSPF state on multiaccess networks, the routers elect a Designated Router (DR) and a Backup Designated Router (BDR).",
      "o": [
       "Down State",
       "Init State",
       "Two-Way State",
       "ExStart State",
       "Exchange State",
       "Loading State",
       "Full State"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "During this OSPF state, routers send each other DBD packets.",
      "o": [
       "Down State",
       "Init State",
       "Two-Way State",
       "ExStart State",
       "Exchange State",
       "Loading State",
       "Full State"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "An OSPF router enters this state when it has received a Hello packet from a neighbor, containing the sending Router ID.",
      "o": [
       "Down State",
       "Init State",
       "Two-Way State",
       "ExStart State",
       "Exchange State",
       "Loading State",
       "Full State"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "During this OSPF state on point-to-point networks, the routers decide which router initiates the exchange of DBD packets.",
      "o": [
       "Down State",
       "Init State",
       "Two-Way State",
       "ExStart State",
       "Exchange State",
       "Loading State",
       "Full State"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "During this OSPF state, routers have converged link-state databases.",
      "o": [
       "Down State",
       "Init State",
       "Two-Way State",
       "ExStart State",
       "Exchange State",
       "Loading State",
       "Full State"
      ],
      "a": [
       6
      ]
     },
     {
      "q": "During this OSPF state, no Hello packets are received.",
      "o": [
       "Down State",
       "Init State",
       "Two-Way State",
       "ExStart State",
       "Exchange State",
       "Loading State",
       "Full State"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "During this OSPF state, routes are processed using the SPF algorithm.",
      "o": [
       "Down State",
       "Init State",
       "Two-Way State",
       "ExStart State",
       "Exchange State",
       "Loading State",
       "Full State"
      ],
      "a": [
       6
      ]
     }
    ]
   },
   {
    "module": "Module 1: Single-Area OSPFv2 Concepts",
    "title": "1.4 Module Quiz",
    "questions": [
     {
      "q": "What is a function of OSPF hello packets?",
      "o": [
       "To send specifically requested link-state records",
       "To discover neighbors and build adjacencies between them",
       "To ensure database synchronization between routers",
       "To request specific link-state records from neighbor routers"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which OSPF packet contains the different types of link-state advertisements?",
      "o": [
       "Hello",
       "DBD",
       "LSR",
       "LSU",
       "LSAck"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which three statements describe features of the OSPF topology table? (Choose three.)",
      "o": [
       "It is a link-state database that represents the network topology.",
       "Its contents are the result of running the SPF algorithm.",
       "When converged, all routers in an area have identical topology tables.",
       "The topology table contains feasible successor routes.",
       "The table can be viewed via the show ip ospf database command.",
       "After convergence, the table only contains the lowest cost route entries for all known networks."
      ],
      "a": [
       0,
       2,
       4
      ]
     },
     {
      "q": "What does an OSPF area contain?",
      "o": [
       "Routers that share the same router ID",
       "Routers whose SPF trees are identical",
       "Routers that have the same link-state information in their LSDBs",
       "Routers that share the same process ID"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "A router is participating in an OSPFv2 domain. What will always happen if the dead interval expires before the router receives a hello packet from an adjacent DROTHER OSPF router?",
      "o": [
       "OSPF will run a new DR/BDR election.",
       "SPF will run and determine which neighbor router is 'down'.",
       "A new dead interval timer of 4 times the hello interval will start.",
       "OSPF will remove that neighbor from the router link-state database."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What is the order of packet types used by an OSPF router to establish convergence?",
      "o": [
       "Hello, LSAck, LSU, LSR, DBD",
       "LSAck, Hello, DBD, LSU, LSR",
       "Hello, DBD, LSR, LSU, LSAck",
       "LSU, LSAck, Hello, DBD, LSR"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What is a feature of the OSPF routing protocol?",
      "o": [
       "The SPF algorithm chooses the best path based on 30-second updates​.",
       "OSPF authentication is configured in the same way on IPv4 and IPv6 networks.​",
       "It scales well in both small and large networks.",
       "Routers can be grouped into autonomous systems to support a hierarchical system."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What is used to create the OSPF neighbor table?",
      "o": [
       "Adjacency database",
       "Link-state database",
       "Forwarding database",
       "Routing table"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What is identical on all OSPF routers within a single area?",
      "o": [
       "Routing table",
       "Link-state database",
       "Neighbor table",
       "Static routes"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What function is performed by the OSPF designated router?",
      "o": [
       "Redistribution of external routes into OSPF",
       "Dissemination of LSAs",
       "Maintaining the link-state database",
       "Summarizing routes between areas"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What are two reasons for creating an OSPF network with multiple areas? (Choose two.)",
      "o": [
       "To provide areas in the network for routers that are not running OSPF",
       "To ensure that an area is used to connect the network to the Internet",
       "To reduce SPF calculations",
       "To reduce use of memory and processor resources",
       "To simplify configuration"
      ],
      "a": [
       2,
       3
      ]
     },
     {
      "q": "At which OSPF state are neighbor routers converged and able to exchange routing updates?",
      "o": [
       "Two-Way",
       "ExStart",
       "Exchange",
       "Full"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "The OSPF hello timer has been set to 15 seconds on a router in a point-to-point network. By default, what is the dead interval on this router?",
      "o": [
       "15 seconds",
       "30 seconds",
       "45 seconds",
       "60 seconds"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What happens immediately after two OSPF routers have exchanged hello packets and have formed a neighbor adjacency?",
      "o": [
       "They exchange DBD packets in order to advertise parameters such as hello and dead intervals.",
       "They negotiate the election process if they are on a multiaccess network.",
       "They request more information about their databases.",
       "They exchange abbreviated lists of their LSDBs."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which statement is correct about multiarea OSPF?",
      "o": [
       "OSPF can consolidate a fragmented OSPF area into one large area.",
       "All routers are in one area called the backbone area (area 0).",
       "Arranging routers into areas partitions a large autonomous system in order to lighten the load on routers.",
       "OSPF multiarea increases the frequency of SPF calculation."
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 2: Single-Area OSPFv2 Configuration",
    "title": "2.1.9 Check Your Understanding - OSPF Router ID",
    "questions": [
     {
      "q": "True or False? In the router ospf process-id command, the process ID value, which can any number between 1 and 65,535, is locally significant. It must be the same on all routers in the OSPF area.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which of the following applies to the router ID? (Choose two)",
      "o": [
       "The router ID cannot be defined by an administrator.",
       "The router ID is not used to determine the BDR.",
       "The router ID is used to determine the DR.",
       "The router ID uniquely identifies the router.",
       "The router ID is not required."
      ],
      "a": [
       2,
       3
      ]
     },
     {
      "q": "Which of the following is the order of precedence for choosing the router ID?",
      "o": [
       "1. Router ID that is explicitly configured 2. Lowest IPv4 loopback address 3. Lowest active configured IPv4 address",
       "1. Router ID that is explicitly configured 2. Lowest active configured IPv4 address 3. Lowest IPv4 loopback address",
       "1. Router ID that is explicitly configured 2. Highest IPv4 loopback address 3. Highest active configured IPv4 address",
       "1. Highest IPv4 loopback address 2. Router ID that is explicitly configured 3. Highest active configured IPv4 address",
       "1. Highest IPv4 loopback address 2. Highest active configured IPv4 address 3. Router ID that is explicitly configured"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 2: Single-Area OSPFv2 Configuration",
    "title": "2.7 Module Quiz",
    "questions": [
     {
      "q": "Which criterion is preferred by the router to choose a router ID?",
      "o": [
       "The IP address of the highest configured loopback interface on the router",
       "The IP address of the highest active interface on the router",
       "The router-id rid command",
       "The IP address of the highest active OSPF-enabled interface"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which wildcard mask would be used to advertise the 192.168.5.96/27 network as part of an OSPF configuration?",
      "o": [
       "0.0.0.32",
       "0.0.0.31",
       "255.255.255.224",
       "255.255.255.223"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "The following three networks are directly connected to an OSPF router; 192.168.0.0/24, 192.168.1.0/24, and 192.168.2.0/24. Which OSPF network command would advertise only the 192.168.1.0 network to neighbors?",
      "o": [
       "Router(config-router)# network 192.168.1.0 0.0.0.255 area 0",
       "Router(config-router)# network 192.168.0.0 0.0.15.255 area 0",
       "Router(config-router)# network 192.168.1.0 255.255.255.255 area 0",
       "Router(config-router)# network 192.168.1.0 0.0.0.0 area 0"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which three parameters should match in order for a pair of routers to form an adjacency when running OSPFv2? (Choose three.)",
      "o": [
       "Router ID",
       "OSPFv2 process number",
       "OSPFv2 type of network",
       "Hello timer",
       "Interface priority",
       "Subnet mask"
      ],
      "a": [
       2,
       3,
       5
      ]
     },
     {
      "q": "What are two features of the OSPF routing protocol? (Choose two.)",
      "o": [
       "Automatically summarizes networks at the classful boundaries",
       "Has an administrative distance of 100",
       "Calculates its metric using bandwidth",
       "Uses Dijkstra's algorithm to build the SPF tree",
       "Used primarily as an EGP"
      ],
      "a": [
       2,
       3
      ]
     },
     {
      "q": "A router with two LAN interfaces, two WAN interfaces, and one configured loopback interface is operating with OSPF as its routing protocol. What does the router OSPF process use to assign the router ID?",
      "o": [
       "The IP address of the interface that is configured with priority 0",
       "The OSPF area ID that is configured on the interface with the highest IP address",
       "The loopback interface IP address",
       "The highest IP address on the LAN interfaces",
       "The highest IP address that is configured on the WAN interfaces"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which verification command would identify the specific interfaces on a router that were configured with the passive-interface command?",
      "o": [
       "show ip eigrp neighbors",
       "show ip protocols",
       "show ip interface brief",
       "show ip route eigrp"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which command, if applied on an OSPF router, would give a Gigabit Ethernet interface a lower cost than a Fast Ethernet interface?",
      "o": [
       "(config-if)# bandwidth 100",
       "(config-router)# auto-cost reference-bandwidth 1000",
       "(config-if)# ip ospf cost 100",
       "(config-if)# ip ospf priority 1"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "A network administrator has just changed the router ID on a router that is working in an OSPFv2 environment. What should the administrator do to reset the adjacencies and use the new router ID?",
      "o": [
       "Configure the network statements.",
       "Change the interface priority.",
       "Issue the clear ip ospf process privileged mode command.",
       "Change the OSPFv2 process ID."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which command can be used to view the OSPF hello and dead time intervals?",
      "o": [
       "show ip protocols",
       "show ip ospf neighbor",
       "show ip ospf interface",
       "show ip ospf route"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What does the SPF algorithm consider to be the best path to a network?",
      "o": [
       "The path with the least number of hops.",
       "The path with the smallest delays.",
       "The path that includes the fastest cumulative bandwidth links.",
       "The path that includes the fastest single bandwidth link."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What is one use of the router ID in OSPF routing?",
      "o": [
       "The router ID indicates the router priority value.",
       "The router ID identifies the OSPF area.",
       "The router ID can be used to break a tie in the election process.",
       "The router ID indicates the highest IPv4 address of all routers that are participating in OSPF routing."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What is the first criterion used by OPSF routers to elect a DR?",
      "o": [
       "Highest priority",
       "Highest IP address",
       "Highest router ID",
       "Highest MAC address"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which command could be used on a router to ensure that an OSPF adjacency is formed with another router?",
      "o": [
       "show ip route",
       "show ip protocols",
       "show ip ospf interface",
       "show ip ospf neighbor",
       "show ip interface brief"
      ],
      "a": [
       3
      ],
      "check": 1
     },
     {
      "q": "A router in an OSPF enterprise network has a default static route that has been configured via the interface that connects to the ISP. Which command would the network administrator apply on this router so that other routers in the OSPF network will use this default route?",
      "o": [
       "redistribute static",
       "redistribute connected",
       "redistribute static subnets",
       "default-information originate"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.1.4 Check Your Understanding - Current State of Cybersecurity",
    "questions": [
     {
      "q": "Which security term is used to describe anything of value to the organization? It includes people, equipment, resources, and data.",
      "o": [
       "Vulnerability",
       "Exploit",
       "Asset",
       "Risk"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which security term is used to describe a weakness in a system, or its design, that could be exploited by a threat?",
      "o": [
       "Vulnerability",
       "Asset",
       "Risk",
       "Mitigation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which security term is used to describe a potential danger to a company’s assets, data, or network functionality?",
      "o": [
       "Vulnerability",
       "Exploit",
       "Threat",
       "Risk"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which security term is used to describe a mechanism that takes advantage of a vulnerability?",
      "o": [
       "Exploit",
       "Threat",
       "Risk",
       "Mitigation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which security term is used to describe the counter-measure for a potential threat or risk?",
      "o": [
       "Vulnerability",
       "Exploit",
       "Asset",
       "Mitigation"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which security term is used to describe the likelihood of a threat to exploit the vulnerability of an asset, with the aim of negatively affecting an organization?",
      "o": [
       "Vulnerability",
       "Exploit",
       "Threat",
       "Risk"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.2.6 Check Your Understanding - Threat Actors",
    "questions": [
     {
      "q": "Which type of hacker is described in the scenario: After hacking into ATM machines remotely using a laptop, I worked with ATM manufacturers to resolve the security vulnerabilities that I discovered.",
      "o": [
       "White Hat",
       "Gray Hat",
       "Black Hat"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of hacker is described in the scenario: From my laptop, I transferred $10 million to my bank account using victim account numbers and PINs after viewing recordings of victims entering the numbers.",
      "o": [
       "White Hat",
       "Gray Hat",
       "Black Hat"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which type of hacker is described in the scenario: My job is to identify weaknesses in my company’s network.",
      "o": [
       "White Hat",
       "Gray Hat",
       "Black Hat"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of hacker is described in the scenario: I used malware to compromise several corporate systems to steal credit card information. I then sold that information to the highest bidder.",
      "o": [
       "White Hat",
       "Gray Hat",
       "Black Hat"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which type of hacker is described in the scenario: During my research for security exploits, I stumbled across a security vulnerability on a corporate network that I am authorized to access.",
      "o": [
       "White Hat",
       "Gray Hat",
       "Black Hat"
      ],
      "a": [
       0
      ],
      "check": 1
     },
     {
      "q": "Which type of hacker is described in the scenario It is my job to work with technology companies to fix a flaw with DNS.",
      "o": [
       "White Hat",
       "Gray Hat",
       "Black Hat"
      ],
      "a": [
       0
      ],
      "check": 1
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.3.5 Check Your Understanding - Threat Actor Tools",
    "questions": [
     {
      "q": "Which penetration testing tool uses algorithm schemes to encode the data, which then prevents access to the data?",
      "o": [
       "Packet Sniffers",
       "Encryption Tools",
       "Vulnerability Exploitation Tools",
       "Forensic Tools",
       "Debuggers"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which penetration testing tool is used by black hats to reverse engineer binary files when writing exploits? They are also used by white hats when analyzing malware.",
      "o": [
       "Packet Crafting Tools",
       "Rootkit Detectors",
       "Vulnerability Exploitation Tools",
       "Forensic Tools",
       "Debuggers"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which penetration testing tool is used to probe and test a firewall’s robustness?",
      "o": [
       "Packet Crafting Tools",
       "Encryption Tools",
       "Rootkit Detectors",
       "Forensic Tools",
       "Debuggers"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which penetration testing tool is used by white hat hackers to sniff out any trace of evidence existing in a computer?",
      "o": [
       "Fuzzers to Search Vulnerabilities",
       "Encryption Tools",
       "Packet Sniffers",
       "Forensic Tools",
       "Debuggers"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which penetration testing tool identifies whether a remote host is susceptible to a security attack?",
      "o": [
       "Packet Sniffers",
       "Encryption Tools",
       "Vulnerability Exploitation Tools",
       "Forensic Tools",
       "Debuggers"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.4.4 Check Your Understanding - Malware",
    "questions": [
     {
      "q": "Which malware executes arbitrary code and installs copies of itself in the memory of the infected computer? The main purpose of this malware is to automatically replicate from system to system across the network.",
      "o": [
       "Adware",
       "Rootkit",
       "Spyware",
       "Virus",
       "Worm"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which malware is non-self-replicating type of malware? It often contains malicious code that is designed to look like something else, such as a legitimate application or file. It attacks the device from within.",
      "o": [
       "Adware",
       "Rootkit",
       "Spyware",
       "Trojan Horse",
       "Worm"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which malware is used to gather information about a user and then, without the user's consent, sends the information to another entity?",
      "o": [
       "Adware",
       "Rootkit",
       "Spyware",
       "Virus",
       "Ransomware"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which malware typically displays annoying pop-ups to generate revenue for its author?",
      "o": [
       "Adware",
       "Rootkit",
       "Spyware",
       "Virus",
       "Worm"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which malware is installed on a compromised system and provides privileged access to the threat actor?",
      "o": [
       "Adware",
       "Virus",
       "Spyware",
       "Rootkit",
       "Worm"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which malware denies access to the infected computer system and demands payment before the restriction is removed?",
      "o": [
       "Adware",
       "Rootkit",
       "Spyware",
       "Virus",
       "Ransomware"
      ],
      "a": [
       4
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.5.10 Check Your Understanding - Common Network Attacks",
    "questions": [
     {
      "q": "What type of attack is tailgating?",
      "o": [
       "Reconnaissance",
       "Access",
       "DoS",
       "Social Engineering"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What type of attack is a password attack?",
      "o": [
       "Reconnaissance",
       "Access",
       "DoS",
       "Social Engineering"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What type of attack is port scanning?",
      "o": [
       "Reconnaissance",
       "Access",
       "DoS",
       "Social Engineering"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What type of attack is man-in-the-middle?",
      "o": [
       "Reconnaissance",
       "Access",
       "DoS",
       "Social Engineering"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What type of attack is address spoofing?",
      "o": [
       "Reconnaissance",
       "Access",
       "DoS",
       "Social Engineering"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.6.7 Check Your Understanding - IP Vulnerabilities and Threats",
    "questions": [
     {
      "q": "Which attack is being used when threat actors position themselves between a source and destination to transparently monitor, capture, and control the communication?",
      "o": [
       "Address Spoofing Attack",
       "Amplification and Reflection Attacks",
       "ICMP Attack",
       "MiTM Attack",
       "Session Hijacking"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which attack is being used when threat actors gain access to the physical network, and then use an MiTM attack to capture and manipulate a legitimate user’s traffic?",
      "o": [
       "Address Spoofing Attack",
       "Amplification and Reflection Attacks",
       "ICMP Attack",
       "MiTM Attack",
       "Session Hijacking"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which attack is being used when threat actors initiate a simultaneous, coordinated attack from multiple source machines?",
      "o": [
       "Address Spoofing Attack",
       "Amplification and Reflection Attacks",
       "ICMP Attack",
       "MiTM Attack",
       "Session Hijacking"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which attack is being used when threat actors use pings to discover subnets and hosts on a protected network, to generate flood attacks, and to alter host routing tables?",
      "o": [
       "Address Spoofing Attack",
       "Amplification and Reflection Attacks",
       "ICMP Attack",
       "MiTM Attack",
       "Session Hijacking"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which attack being used is when a threat actor creates packets with false source IP address information to either hide the identity of the sender, or to pose as another legitimate user?",
      "o": [
       "Address Spoofing Attack",
       "Amplification and Reflection Attacks",
       "ICMP Attack",
       "MiTM Attack",
       "Session Hijacking"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.7.6 Check Your Understanding - TCP and UDP Vulnerabilities",
    "questions": [
     {
      "q": "Which attack exploits the three-way handshake?",
      "o": [
       "TCP reset attack",
       "UDP flood attack",
       "TCP SYN Flood attack",
       "DoS attack",
       "TCP session hijacking"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Two hosts have established a TCP connection and are exchanging data. A threat actor sends a TCP segment with the RST bit set to both hosts informing them to immediately stop using the TCP connection. Which attack is this?",
      "o": [
       "TCP reset attack",
       "UDP flood attack",
       "TCP SYN Flood attack",
       "DoS attack",
       "TCP session hijacking"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which attack is being used when the threat actor spoofs the IP address of one host, predicts the next sequence number, and sends an ACK to the other host?",
      "o": [
       "TCP reset attack",
       "UDP flood attack",
       "TCP SYN Flood attack",
       "DoS attack",
       "TCP session hijacking"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "A program sends a flood of UDP packets from a spoofed host to a server on the subnet sweeping through all the known UDP ports looking for closed ports. This will cause the server to reply with an ICMP port unreachable message. Which attack is this?",
      "o": [
       "TCP reset attack",
       "UDP flood attack",
       "TCP SYN Flood attack",
       "DoS attack",
       "TCP session hijacking"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.9.6 Check Your Understanding - Network Security Best Practices",
    "questions": [
     {
      "q": "Which network security device ensures that internal traffic can go out and come back, but external traffic cannot initiate connections to inside hosts?",
      "o": [
       "VPN",
       "ASA Firewall",
       "IPS",
       "ESA/WSA",
       "AAA Server"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which network security device contains a secure database of who is authorized to access and manage network devices?",
      "o": [
       "VPN",
       "ASA Firewall",
       "IPS",
       "ESA/WSA",
       "AAA Server"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which network security device filters known and suspicious internet malware sites?",
      "o": [
       "VPN",
       "ASA Firewall",
       "IPS",
       "ESA/WSA",
       "AAA Server"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which network security device is used to provide secure services with corporate sites and remote access support for remote users using secure encrypted tunnels?",
      "o": [
       "VPN",
       "ASA Firewall",
       "IPS",
       "ESA/WSA",
       "AAA Server"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which network security device monitors incoming and outgoing traffic looking for malware, network attack signatures, and if it recognizes a threat, it can immediately stop it?",
      "o": [
       "VPN",
       "ASA Firewall",
       "IPS",
       "ESA/WSA",
       "AAA Server"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.10.10 Check Your Understanding - Cryptography",
    "questions": [
     {
      "q": "Which encryption method repeats an algorithm process three times and is considered very trustworthy when implemented using very short key lifetimes?",
      "o": [
       "Rivest Cipher",
       "Triple DES",
       "Block Cipher",
       "Data Encryption Standard",
       "Stream Cipher"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which encryption method encrypts plaintext one byte or one bit at a time?",
      "o": [
       "Rivest Cipher",
       "Block Cipher",
       "Data Encryption Standard",
       "Software Encryption algorithm",
       "Stream Cipher"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which encryption method uses the same key to encrypt and decrypt data?",
      "o": [
       "Triple DES",
       "Symmetric",
       "Block Cipher",
       "Data Encryption Standard",
       "Asymmetric"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which encryption method is a stream cipher and is used to secure web traffic in SSL and TLS?",
      "o": [
       "Rivest Cipher",
       "Triple DES",
       "Symmetric",
       "Block Cipher",
       "Data Encryption Standard"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 3: Network Security Concepts",
    "title": "3.11 Module Quiz",
    "questions": [
     {
      "q": "The IT department is reporting that a company web server is receiving an abnormally high number of web page requests from different locations simultaneously. Which type of security attack is occurring?",
      "o": [
       "Adware",
       "DDoS",
       "Phishing",
       "Social engineering",
       "Spyware"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What causes a buffer overflow?",
      "o": [
       "Launching a security countermeasure to mitigate a Trojan horse",
       "Downloading and installing too many software updates at one time",
       "Attempting to write more data to a memory location than that location can hold",
       "Sending too much information to two or more interfaces of the same device, thereby causing dropped packets",
       "Sending repeated connections such as Telnet to a particular device, thus denying other data sources"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which objective of secure communications is achieved by encrypting data?",
      "o": [
       "Authentication",
       "Availability",
       "Confidentiality",
       "Integrity"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What type of malware has the primary objective of spreading across the network?",
      "o": [
       "Worm",
       "Virus",
       "Trojan horse",
       "Botnet"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What three items are components of the CIA triad? (Choose three.)",
      "o": [
       "Access",
       "Integrity",
       "Scalability",
       "Availability",
       "Confidentiality",
       "Intervention"
      ],
      "a": [
       1,
       3,
       4
      ]
     },
     {
      "q": "Which cyber attack involves a coordinated attack from a botnet of zombie computers?",
      "o": [
       "DDoS",
       "MITM",
       "ICMP redirect",
       "Address spoofing"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What specialized network device is responsible for enforcing access control policies between networks?",
      "o": [
       "Switch",
       "IDS",
       "Bridge",
       "Firewall"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "To which category of security attacks does man-in-the-middle belong?",
      "o": [
       "DoS",
       "Access",
       "Reconnaissance",
       "Social engineering"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What is the role of an IPS?",
      "o": [
       "To detect patterns of malicious traffic by the use of signature files",
       "To enforce access control policies based on packet content",
       "To filter traffic based on defined rules and connection context",
       "To filter traffic based on Layer 7 information"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of DNS attack involves the cybercriminal compromising a parent domain and creating multiple subdomains to be used during the attacks?",
      "o": [
       "Cache poisoning",
       "Amplification and reflection",
       "Tunneling",
       "Shadowing"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which two types of hackers are typically classified as grey hat hackers? (Choose two.)",
      "o": [
       "State-sponsored hackers",
       "Hacktivists",
       "Script kiddies",
       "Cyber criminals",
       "Vulnerability brokers"
      ],
      "a": [
       1,
       4
      ]
     },
     {
      "q": "What is a significant characteristic of virus malware?",
      "o": [
       "A virus is triggered by an event on the host system.",
       "Once installed on a host system, a virus will automatically propagate itself to other systems.",
       "A virus can execute independently of the host system.",
       "Virus malware is only distributed over the Internet."
      ],
      "a": [
       0
      ]
     },
     {
      "q": "A cleaner attempts to enter a computer lab but is denied entry by the receptionist because there is no scheduled cleaning for that day. What type of attack was just prevented?",
      "o": [
       "Trojan",
       "Shoulder surfing",
       "War driving",
       "Social engineering",
       "Phishing"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 4: ACL Concepts",
    "title": "4.1.5 Check Your Understanding - Purpose of ACLs",
    "questions": [
     {
      "q": "What are the permit or deny statements in an ACL called?",
      "o": [
       "Access control entries",
       "Arbitrary statements",
       "Content control entries",
       "Control statements"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which packet filtering statement is true?",
      "o": [
       "Extended ACLs filter at Layer 3 only.",
       "Extended ACLs filter at Layer 4 only.",
       "Standard ACLs filter at Layer 3 only.",
       "Standard ACLs filter at Layer 4 only."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which statement about the operation of a standard ACL is incorrect?",
      "o": [
       "The router extracts the source IPv4 address from the packet header.",
       "The router starts at the top of the ACL and compares the address to each ACE in sequential order.",
       "When a match is made, the ACE either permits or denies the packet, and any remaining ACEs are not analyzed.",
       "If there are no matching ACEs in the ACL, the packet is forwarded because there is an implicit permit ACE automatically applied to all ACLs."
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 4: ACL Concepts",
    "title": "4.2.5 Check Your Understanding - Wildcard Masks in ACLs",
    "questions": [
     {
      "q": "Which wildcard mask would permit only host 10.10.10.1?",
      "o": [
       "0.0.0.0",
       "0.0.0.31",
       "0.0.0.255",
       "0.0.255.255",
       "255.255.255.255"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which wildcard mask would permit only hosts from the 10.10.0.0/16 network?",
      "o": [
       "0.0.0.0",
       "0.0.0.31",
       "0.0.0.255",
       "0.0.255.255",
       "255.255.255.255"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which wildcard mask would permit all hosts?",
      "o": [
       "0.0.0.0",
       "0.0.0.31",
       "0.0.0.255",
       "0.0.255.255",
       "255.255.255.255"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which wildcard mask would permit all hosts from the 192.168.10.0/24 network?",
      "o": [
       "0.0.0.0",
       "0.0.0.31",
       "0.0.0.255",
       "0.0.255.255",
       "255.255.255.255"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 4: ACL Concepts",
    "title": "4.3.3 Check Your Understanding - Guidelines for ACL Creation",
    "questions": [
     {
      "q": "How many total ACLs (both IPv4 and IPv6) can be configured on an interface?",
      "o": [
       "0",
       "1",
       "2",
       "4",
       "8"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which of the following is an ACL best practice?",
      "o": [
       "Always test ACLs on a production network.",
       "Create your ACLs on a production router.",
       "Document the ACLs using the description ACL command.",
       "Write the ACL before configuring it on a router."
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 4: ACL Concepts",
    "title": "4.4.6 Check Your Understanding - Types of IPv4 ACLs",
    "questions": [
     {
      "q": "Which ACL is capable of filtering based on TCP port number?",
      "o": [
       "Extended ACL",
       "Standard ACL"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which statement about ACLs is true?",
      "o": [
       "Extended ACLs are numbered 1300 - 2699.",
       "Named ACLs can be standard or extended.",
       "Numbered ACLs is the preferred method to use when configuring ACLs.",
       "Standard ACLs are numbered 1 - 199."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Where should a standard ACL be placed?",
      "o": [
       "Standard ACL location is not important.",
       "Standard ACLs should be placed as close to the destination as possible.",
       "Standard ACLs should be placed as close to the source as possible.",
       "Standard ACLs should be placed on serial interfaces."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Where should an extended ACL be placed?",
      "o": [
       "Extended ACL location is not important.",
       "Extended ACLs should be located as close to the destination as possible.",
       "Extended ACLs should be located as close to the source as possible.",
       "Extended ACLs should be located on serial interfaces."
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 4: ACL Concepts",
    "title": "4.5 Module Quiz",
    "questions": [
     {
      "q": "Which two conditions would cause a router to drop a packet? (Choose two.)",
      "o": [
       "No inbound ACL exists on the interface where the packet enters the router.",
       "The ACL that is affecting the packet does not contain at least one deny ACE.",
       "The packet source address does not match the source as permitted in a standard inbound ACE.",
       "No outbound ACL exists on the interface where the packet exits the router.",
       "No routing table entry exists for the packet destination, but the packet matches a permitted address in an outbound ACL."
      ],
      "a": [
       2,
       4
      ]
     },
     {
      "q": "A network administrator configures an ACL with the command R1(config)# access-list 1 permit 172.16.0.0 0.0.15.255. Which two IP addresses will match this ACL statement? (Choose two.)",
      "o": [
       "172.16.0.255",
       "172.16.15.36",
       "172.16.16.12",
       "172.16.31.24",
       "172.16.65.21"
      ],
      "a": [
       0,
       1
      ]
     },
     {
      "q": "Which two statements describe appropriate general guidelines for configuring and applying ACLs? (Choose two.)",
      "o": [
       "Multiple ACLs per protocol and per direction can be applied to an interface.",
       "If an ACL contains no permit statements, all traffic is denied by default.",
       "The most specific ACL statements should be entered first because of the top-down sequential nature of ACLs.",
       "Standard ACLs are placed closest to the source, whereas extended ACLs are placed closest to the destination.",
       "If a single ACL is to be applied to multiple interfaces, it must be configured with a unique number for each interface."
      ],
      "a": [
       1,
       2
      ]
     },
     {
      "q": "What single access list statement matches all of the following networks? 192.168.16.0 192.168.17.0 192.168.18.0 192.168.19.0",
      "o": [
       "access-list 10 permit 192.168.16.0 0.0.3.255",
       "access-list 10 permit 192.168.16.0 0.0.0.255",
       "access-list 10 permit 192.168.16.0 0.0.15.255",
       "access-list 10 permit 192.168.0.0 0.0.15.255"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which three statements describe ACL processing of packets? (Choose three.)",
      "o": [
       "An implicit deny any rejects any packet that does not match any ACE.",
       "A packet can either be rejected or forwarded as directed by the ACE that is matched.",
       "A packet that has been denied by one ACE can be permitted by a subsequent ACE.",
       "A packet that does not match the conditions of any ACE will be forwarded by default.",
       "Each statement is checked only until a match is detected or until the end of the ACE list.",
       "Each packet is compared to the conditions of every ACE in the ACL before a forwarding decision is made."
      ],
      "a": [
       0,
       1,
       4
      ]
     },
     {
      "q": "A network administrator is configuring an ACL to restrict access to certain servers in the data center. The intent is to apply the ACL to the interface connected to the data center LAN. What happens if the ACL is incorrectly applied to an interface in the inbound direction instead of the outbound direction?",
      "o": [
       "All traffic is denied.",
       "All traffic is permitted.",
       "The ACL does not perform as designed.",
       "The ACL will analyze traffic after it is routed to the outbound interface."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which scenario would cause an ACL misconfiguration and deny all traffic?",
      "o": [
       "Apply a standard ACL in the inbound direction.",
       "Apply a named ACL to a VTY line.",
       "Apply an ACL that has all deny ACE statements.",
       "Apply a standard ACL using the ip access-group outcommand."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "In applying an ACL to a router interface, which traffic is designated as outbound?",
      "o": [
       "Traffic that is coming from the source IP address into the router",
       "Traffic that is leaving the router and going toward the destination host",
       "Traffic that is going from the destination IP address into the router",
       "Traffic for which the router can find no routing table entry"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "When creating an ACL, which keyword should be used to document and interpret the purpose of the ACL statement on a Cisco device?",
      "o": [
       "eq",
       "established",
       "remark",
       "description"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which location is recommended for extended numbered or extended named ACLs?",
      "o": [
       "A location as close to the destination of traffic as possible",
       "A location as close to the source of traffic as possible",
       "A location centered between traffic destinations and sources to filter as much traffic as possible",
       "If using the established keyword, a location close to the destination to ensure that return traffic is allowed"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which range represents all the IP addresses that are affected when network 10.120.160.0 with a wildcard mask of 0.0.7.255 is used in an ACE?",
      "o": [
       "10.120.160.0 to 10.127.255.255",
       "10.120.160.0 to 10.120.167.255",
       "10.120.160.0 to 10.120.168.0",
       "10.120.160.0 to 10.120.191.255"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 5: ACLs for IPv4 Configuration",
    "title": "5.5 Module Quiz",
    "questions": [
     {
      "q": "The computers used by the network administrators for a school are on the 10.7.0.0/27 network. Which two commands are needed at a minimum to apply an ACL that will ensure that only devices that are used by the network administrators will be allowed Telnet access to the routers? (Choose two.)",
      "o": [
       "access-class 5 in",
       "access-list 5 deny any",
       "access-list standard VTY permit 10.7.0.0 0.0.0.127",
       "access-list 5 permit 10.7.0.0 0.0.0.31",
       "ip access-group 5 out",
       "ip access-group 5 in"
      ],
      "a": [
       0,
       3
      ]
     },
     {
      "q": "Consider the configured access list. R1# show access-lists extended IP access list 100 deny tcp host 10.1.1.2 host 10.1.1.1 eq telnet deny tcp host 10.1.2.2 host 10.1.2.1 eq telnet permit ip any any (15 matches) What are two characteristics of this access list? (Choose two.)",
      "o": [
       "The access list has been applied to an interface.",
       "A network administrator would not be able to tell if the access list has been applied to an interface or not.",
       "The 10.1.2.1 device is not allowed to telnet to the 10.1.2.2 device.",
       "Any device on the 10.1.1.0/24 network (except the 10.1.1.2 device) can telnet to the router that has the IP address 10.1.1.1 assigned.",
       "Only the 10.1.1.2 device can telnet to the router that has the 10.1.1.1 IP address assigned.",
       "Any device can telnet to the 10.1.2.1 device."
      ],
      "a": [
       0,
       3
      ],
      "check": 1
     },
     {
      "q": "Which command will verify the number of packets that are permitted or denied by an ACL that restricts SSH access?",
      "o": [
       "show running-config",
       "show ip interface brief",
       "show access-lists",
       "show ip ssh​"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which access list statement permits HTTP traffic that is sourced from host 10.1.129.100 port 4300 and destined to host 192.168.30.10?",
      "o": [
       "access-list 101 permit tcp any eq 4300",
       "access-list 101 permit tcp 192.168.30.10 0.0.0.0 eq 80 10.1.0.0 0.0.255.255",
       "access-list 101 permit tcp 10.1.129.0 0.0.0.255 eq www 192.168.30.10 0.0.0.0 eq www",
       "access-list 101 permit tcp 10.1.128.0 0.0.1.255 eq 4300 192.168.30.0 0.0.0.15 eq www",
       "access-list 101 permit tcp host 192.168.30.10 eq 80 10.1.0.0 0.0.255.255 eq 4300"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "When configuring router security, which statement describes the most effective way to use ACLs to control Telnet traffic that is destined to the router itself?",
      "o": [
       "The ACL must be applied to each vty line individually.",
       "The ACL is applied to the Telnet port with the ip access-group command.",
       "Apply the ACL to the vty lines without the in or out option required when applying ACLs to interfaces.",
       "The ACL should be applied to all vty lines in the in direction to prevent an unwanted user from connecting to an unsecured port."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What packets would match the access control list statement that is shown below? access-list 110 permit tcp 172.16.0.0 0.0.0.255 any eq 22",
      "o": [
       "SSH traffic from the 172.16.0.0 network to any destination network",
       "SSH traffic from any source network to the 172.16.0.0 network",
       "Any TCP traffic from any host to the 172.16.0.0 network",
       "Any TCP traffic from the 172.16.0.0 network to any destination network"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Consider the access list command applied outbound on a router serial interface. access-list 100 deny icmp 192.168.10.0 0.0.0.255 any echo reply What is the effect of applying this access list command?",
      "o": [
       "The only traffic denied is ICMP-based traffic. All other traffic is allowed.",
       "The only traffic denied is echo-replies sourced from the 192.168.10.0/24 network. All other traffic is allowed.",
       "Users on the 192.168.10.0/24 network are not allowed to transmit traffic to any other destination.",
       "No traffic will be allowed outbound on the serial interface."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Consider the following output for an ACL that has been applied to a router via the access-class in command. What can a network administrator determine from the output that is shown? R1# <output omitted> Standard IP access list 2 10 permit 192.168.10.0, wildcard bits 0.0.0.255 (2 matches) 20 deny any (1 match)",
      "o": [
       "Two devices connected to the router have IP addresses of 192.168.10.x.",
       "Traffic from one device was not allowed to come into one router port and be routed outbound a different router port.",
       "Two devices were able to use SSH or Telnet to gain access to the router.",
       "Traffic from two devices was allowed to enter one router port and be routed outbound to a different router port."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which two commands will configure a standard ACL? (Choose two.)",
      "o": [
       "Router(config)# access-list 20 permit host 192.168.5.5 any any",
       "Router(config)# access-list 90 permit 192.168.10.5 0.0.0.0",
       "Router(config)# access-list 45 permit 192.168.200.4 host",
       "Router(config)# access-list 10 permit 10.20.5.0 0.255.255.255 any",
       "Router(config)# access-list 35 permit host 172.31.22.7"
      ],
      "a": [
       1,
       4
      ]
     },
     {
      "q": "To facilitate the troubleshooting process, which inbound ICMP message should be permitted on an outside interface?",
      "o": [
       "Echo request",
       "Echo reply",
       "Time-stamp request",
       "Time-stamp reply",
       "Router advertisement"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What two ACEs could be used to deny IP traffic from a single source host 10.1.1.1 to the 192.168.0.0/16 network? (Choose two.)",
      "o": [
       "Access-list 100 deny ip host 10.1.1.1 192.168.0.0 0.0.255.255",
       "Access-list 100 deny ip 192.168.0.0 0.0.255.255 host 10.1.1.1",
       "Access-list 100 deny ip 10.1.1.1 255.255.255.255 192.168.0.0 0.0.255.255",
       "Access-list 100 deny ip 10.1.1.1 0.0.0.0 192.168.0.0 0.0.255.255",
       "Access-list 100 deny ip 192.168.0.0 0.0.255.255 10.1.1.1 255.255.255.255",
       "Access-list 100 deny ip 192.168.0.0 0.0.255.255 10.1.1.1 0.0.0.0"
      ],
      "a": [
       0,
       3
      ]
     },
     {
      "q": "An administrator has configured an access list on R1 to allow SSH administrative access from host 172.16.1.100. Which command correctly applies the ACL?",
      "o": [
       "R1(config-if)# ip access-group 1 in",
       "R1(config-if)# ip access-group 1 out",
       "R1(config-line)# access-class 1 in",
       "R1(config-line)# access-class 1 out"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 6: NAT for IPv4",
    "title": "6.1.5 Check Your Understanding - NAT Characteristics",
    "questions": [
     {
      "q": "Refer to the exhibit. What type of NAT address is the IP address of PC1 (i.e., 192.168.10.10)? [The exhibit diagram is on the course page]",
      "o": [
       "Outside Local",
       "Inside Local",
       "Outside Global",
       "Inside Global"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Refer to the exhibit. Into what type of address has the IPv4 address for PC1 been translated (i.e., 209.165.200.226)? [The exhibit diagram is on the course page]",
      "o": [
       "Outside Local",
       "Inside Local",
       "Outside Global",
       "Inside Global"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Refer to the exhibit. What type of NAT address is the IP address of the Web Server (i.e., 209.165.201.10)? [The exhibit diagram is on the course page]",
      "o": [
       "Outside Local",
       "Inside Local",
       "Outside Global",
       "Inside Global"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 6: NAT for IPv4",
    "title": "6.3.3 Check Your Understanding - NAT Advantages and Disadvantages",
    "questions": [
     {
      "q": "True or False? A side effect of NAT is that it hides the inside local IP address of a host from the outside network.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "True or False? With NAT overload, each inside local IP address is translated to a unique inside global IP address on a one-for-one basis.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "True or False? The use of NAT makes end-to-end traceability between source and destination easier.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "True or False? Tunneling protocols such as IPsec do not work well through NAT.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 6: NAT for IPv4",
    "title": "6.8 Module Quiz",
    "questions": [
     {
      "q": "Which two statements accurately describe an advantage or a disadvantage when deploying NAT for IPv4 in a network? (Choose two.)",
      "o": [
       "NAT improves packet handling.",
       "NAT adds authentication capability to IPv4.",
       "NAT will impact negatively on switch performance.",
       "NAT causes routing tables to include more information.",
       "NAT provides a solution to slow down the IPv4 address depletion.",
       "NAT introduces problems for some applications that require end-to-end connectivity."
      ],
      "a": [
       4,
       5
      ]
     },
     {
      "q": "A network administrator wants to examine the active NAT translations on a border router. Which command would perform the task?",
      "o": [
       "Router# show ip nat translations",
       "Router# show ip nat statistics",
       "Router# clear ip nat translations",
       "Router# debug ip nat translations"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What are two tasks to perform when configuring static NAT? (Choose two.)",
      "o": [
       "Configure a NAT pool.",
       "Create a mapping between the inside local and inside global addresses.",
       "Identify the participating interfaces as inside or outside interfaces.",
       "Define the inside global address on the server.",
       "Define the outside global address."
      ],
      "a": [
       1,
       2
      ]
     },
     {
      "q": "What is a disadvantage of NAT?",
      "o": [
       "There is no end-to-end addressing.",
       "The router does not need to alter the checksum of the IPv4 packets.​",
       "The internal hosts have to use a single public IPv4 address for external communication.",
       "The costs of readdressing hosts can be significant for a publicly addressed network.​"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What is one advantage of using NAT at the edge of the network?",
      "o": [
       "NAT enables end-to-end IPv4 traceability, making troubleshooting easier.",
       "Performance is significantly increased because the router does not have to perform as many route lookups.",
       "Dynamic NAT allows devices from outside the local network to easily initiate TCP connections to inside hosts.",
       "Changing ISPs is simpler because the devices on the inside network do not have to be configured with new addresses when the outside address changes."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What benefit does NAT64 provide?",
      "o": [
       "It allows sites to use private IPv6 addresses and translates them to global IPv6 addresses.",
       "It allows sites to connect multiple IPv4 hosts to the Internet via the use of a single public IPv4 address.",
       "It allows sites to connect IPv6 hosts to an IPv4 network by translating the IPv6 addresses to IPv4 addresses.",
       "It allows sites to use private IPv4 addresses, and thus hides the internal addressing structure from hosts on public IPv4 networks."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What address translation is performed by static NAT?",
      "o": [
       "An inside local address is translated to a specified outside global address.",
       "An inside local address is translated to a specified inside global address.",
       "An inside local address is translated to a specified outside local address.",
       "An outside local address is translated to a specified outside global address."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Using NAT terminology, what is the address of the source host on a private network as seen from inside the network?",
      "o": [
       "Inside local",
       "Inside global",
       "Outside global",
       "Outside local"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which statement accurately describes dynamic NAT?",
      "o": [
       "It always maps a private IP address to a public IP address.",
       "It provides an automated mapping of inside local to inside global IP addresses.",
       "It provides a mapping of internal host names to IP addresses.",
       "It dynamically provides IP addressing to internal hosts."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Why is NAT not needed in IPv6?",
      "o": [
       "Because IPv6 has integrated security, there is no need to hide the IPv6 addresses of internal networks.​",
       "Any host or user can get a public IPv6 network address because the number of available IPv6 addresses is extremely large.​",
       "The problems that are induced by NAT applications are solved because the IPv6 header improves packet handling by intermediate routers.​",
       "The end-to-end connectivity problems that are caused by NAT are solved because the number of routes increases with the number of nodes that are connected to the Internet."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "A company designs its network so that the PCs in the internal network are assigned IP addresses from DHCP servers, and the packets that are sent to the Internet are translated through a NAT-enabled router. What type of NAT enables the router to populate the translation table from a pool of unique public addresses, as the PCs send packets through the router to the Internet?",
      "o": [
       "Static NAT",
       "Dynamic NAT",
       "PAT",
       "ARP"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What is a security feature of using NAT on a network?",
      "o": [
       "Allows external IP addresses to be concealed from internal users",
       "Allows internal IP addresses to be concealed from external users",
       "Denies all packets that originate from private IP addresses",
       "Denies all internal hosts from communicating outside their own network"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "When dynamic NAT without overloading is being used, what happens if seven users attempt to access a public server on the Internet when only six addresses are available in the NAT pool?",
      "o": [
       "No users can access the server.",
       "The request to the server for the seventh user fails.",
       "All users can access the server.",
       "The first user gets disconnected when the seventh user makes the request."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "A company has been assigned the 203.0.113.0/27 block of IP addresses by the ISP. The company has over 6000 internal devices. What type of NAT would be most appropriate for the employee workstations of the company?",
      "o": [
       "Static NAT",
       "Dynamic NAT",
       "Port forwarding",
       "PAT off the external router interface",
       "Dynamic NAT overload using the pool of addresses"
      ],
      "a": [
       4
      ],
      "check": 1
     },
     {
      "q": "Which version of NAT allows many hosts inside a private network to simultaneously use a single inside global address for connecting to the Internet?",
      "o": [
       "PAT",
       "Static NAT",
       "Dynamic NAT",
       "Port forwarding"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 7: WAN Concepts",
    "title": "7.1.6 Check Your Understanding - Purpose of WANs",
    "questions": [
     {
      "q": "Which two options describe a WAN? (Choose two.)",
      "o": [
       "A WAN is owned and managed by an organization or home user.",
       "A WAN provides networking services over large geographical areas.",
       "WAN services are provided for a fee.",
       "WANs providers offer low bandwidth speeds over short-distances.",
       "WANs guarantee security between the endpoints."
      ],
      "a": [
       1,
       2
      ]
     },
     {
      "q": "Which topology type describes the virtual connection between source to destination?",
      "o": [
       "Cabling topology",
       "Physical topology",
       "Logical topology",
       "Wired topology"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which type of WAN network design is the most fault-tolerant?",
      "o": [
       "Dual-homed topology",
       "Fully meshed topology",
       "Hub-and-spoke topology",
       "Partially meshed topology",
       "Point-to-point topology"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which is a type of WAN carrier connection that provides redundancy?",
      "o": [
       "Dual-carrier WAN connection",
       "Single-carrier WAN connection"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 7: WAN Concepts",
    "title": "7.2.9 Check Your Understanding - WAN Operations",
    "questions": [
     {
      "q": "Which two statements about the WAN OSI Layer 1 are true? (Choose two.)",
      "o": [
       "It describes how data will be encapsulated into a frame.",
       "It describes the electrical, mechanical, and operational components needed to transmit bits.",
       "It includes protocols such as PPP, HDLC, and Ethernet.",
       "It includes protocols such as SDH, SONET, and DWDM."
      ],
      "a": [
       1,
       3
      ]
     },
     {
      "q": "Which WAN term defines the point where the subscriber connects to the service providers network.",
      "o": [
       "Customer Premises Equipment (CPE)",
       "Data Communications Equipment (DCE)",
       "Demarcation point",
       "Local Loop",
       "Point-of-Presence (POP)"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which two devices operate in a similar manner to the voiceband modem but use higher broadband frequencies and transmission speeds. (Choose two.)",
      "o": [
       "Cable Modem",
       "CSU/DSU",
       "DSL Modem",
       "Optical Converter",
       "Voiceband Modem"
      ],
      "a": [
       0,
       2
      ]
     },
     {
      "q": "Which communication method is used in all WAN connections?",
      "o": [
       "Circuit-Switched",
       "Packet-Switched",
       "Parallel",
       "Serial"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which two WAN connectivity options are circuit-switched technologies? (Choose two.)",
      "o": [
       "ATM",
       "Ethernet WAN",
       "Frame Relay",
       "ISDN",
       "PSTN"
      ],
      "a": [
       3,
       4
      ]
     },
     {
      "q": "Which two WAN connectivity options are packet-switched technologies? (Choose two.)",
      "o": [
       "Ethernet WAN",
       "Frame Relay",
       "ISDN",
       "PSTN"
      ],
      "a": [
       0,
       1
      ]
     },
     {
      "q": "Which service provider fiber-optic technology increases the data-carrying capacity using different wavelengths?",
      "o": [
       "DWDM",
       "SDH",
       "SONET"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 7: WAN Concepts",
    "title": "7.3.5 Check Your Understanding - Traditional WAN Connectivity",
    "questions": [
     {
      "q": "Which traditional WAN connectivity option uses T-Carrier or E-Carrier lines?",
      "o": [
       "ATM",
       "Frame Relay",
       "ISDN",
       "Leased lines",
       "PSTN"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which two traditional WAN connectivity options are circuit-switched? (Choose two.)",
      "o": [
       "ATM",
       "Frame Relay",
       "ISDN",
       "Leased lines",
       "PSTN"
      ],
      "a": [
       2,
       4
      ]
     },
     {
      "q": "Which two traditional WAN connectivity options are packet-switched? (Choose two.)",
      "o": [
       "ATM",
       "Frame Relay",
       "ISDN",
       "Leased lines",
       "PSTN"
      ],
      "a": [
       0,
       1
      ]
     }
    ]
   },
   {
    "module": "Module 7: WAN Concepts",
    "title": "7.4.5 Check Your Understanding - Modern WAN Connectivity",
    "questions": [
     {
      "q": "Which WAN connectivity option is based on Ethernet LAN technology?",
      "o": [
       "ATM",
       "Cable",
       "DSL",
       "Metro Ethernet",
       "MPLS"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which is a service provider WAN solution that uses labels to direct the flow of packets through the provider network?",
      "o": [
       "ATM",
       "Cable",
       "DSL",
       "Metro Ethernet",
       "MPLS"
      ],
      "a": [
       4
      ]
     }
    ]
   },
   {
    "module": "Module 7: WAN Concepts",
    "title": "7.6 Module Quiz",
    "questions": [
     {
      "q": "A company is expanding its business to other countries. All branch offices must remain connected to corporate headquarters at all times. Which network technology is required to support this scenario?",
      "o": [
       "LAN",
       "MAN",
       "WAN",
       "WLAN"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What is the recommended technology to use over a public WAN infrastructure when a branch office is connected to the corporate site?",
      "o": [
       "ATM",
       "ISDN",
       "Municipal Wi-Fi",
       "VPN"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which medium do service providers use to transmit data over WAN connections with SONET, SDH, and DWDM?",
      "o": [
       "Fiber optic",
       "Satellite",
       "Wi-Fi",
       "Copper"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which statement describes a characteristic of a WAN?",
      "o": [
       "A WAN operates within the same geographic scope of a LAN, but has serial links.",
       "WAN networks are owned by service providers.",
       "All serial links are considered WAN connections.",
       "A WAN provides end-user network connectivity to the campus backbone."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which type of network would be used by a company to connect locations across the country?",
      "o": [
       "WAN",
       "LAN",
       "WLAN",
       "SAN"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "A small company with 10 employees uses a single LAN to share information between computers. Which type of connection to the Internet would be appropriate for this company?",
      "o": [
       "A dialup connection that is supplied by their local telephone service provider",
       "Virtual Private Networks that would enable the company to connect easily and securely with employees",
       "Private dedicated lines through their local service provider",
       "A broadband service, such as DSL, through their local service provider"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "To which two layers of the OSI model do WAN technologies provide services? (Choose two.)",
      "o": [
       "Network layer",
       "Session layer",
       "Physical layer",
       "Transport layer",
       "Data link layer",
       "Presentation layer"
      ],
      "a": [
       2,
       4
      ]
     },
     {
      "q": "A customer needs a metropolitan area WAN connection that provides high-speed, dedicated bandwidth between two sites. Which type of WAN connection would best fulfill this need?",
      "o": [
       "Circuit-switched network",
       "Ethernet WAN",
       "MPLS",
       "Packet-switched network"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "An intercity bus company wants to offer constant Internet connectivity to the users traveling on the buses. Which two types of WAN infrastructure would meet the requirements? (Choose two.)",
      "o": [
       "Private infrastructure",
       "Public infrastructure",
       "Dedicated",
       "Circuit-switched",
       "Cellular"
      ],
      "a": [
       1,
       4
      ]
     },
     {
      "q": "An enterprise has four branches. The headquarters needs full connectivity to all branches. The branches do not need to be connected directly to each other. Which WAN topology is most suitable?",
      "o": [
       "Bus",
       "Full mesh",
       "Hub and spoke",
       "Mesh",
       "Point-to-point"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What is a characteristic of a WAN?",
      "o": [
       "A WAN is typically owned by an enterprise which wants to interconnect its LANs.​",
       "WAN service providers include carriers such as a telephone network or satellite service.",
       "WANs always use physical cables to connect LANs.",
       "A WAN operates inside the geographic scope of a LAN."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What are two common types of circuit-switched WAN technologies? (Choose two.)",
      "o": [
       "Frame Relay",
       "DSL",
       "PSTN",
       "ATM",
       "ISDN"
      ],
      "a": [
       2,
       4
      ]
     },
     {
      "q": "A new corporation needs a data network that must meet certain requirements. The network must provide a low cost connection to sales people dispersed over a large geographical area. Which two types of WAN infrastructure would meet the requirements? (Choose two.)",
      "o": [
       "Public infrastructure",
       "Private infrastructure",
       "Internet",
       "Dedicated",
       "Satellite"
      ],
      "a": [
       0,
       2
      ]
     }
    ]
   },
   {
    "module": "Module 8: VPN and IPsec Concepts",
    "title": "8.1.5 Check Your Understanding - VPN Technology",
    "questions": [
     {
      "q": "Which VPN benefit allows an enterprise to easily add more users to the network?",
      "o": [
       "Cost Savings",
       "Security",
       "Scalability",
       "Compatibility"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which VPN benefit allows an enterprise to increase the bandwidth for remote sites without necessarily adding more equipment or WAN links?",
      "o": [
       "Cost Savings",
       "Security",
       "Scalability",
       "Compatibility"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which VPN benefit uses advanced encryption and authentication protocols to protect data from unauthorized access?",
      "o": [
       "Cost Savings",
       "Security",
       "Scalability",
       "Compatibility"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which type of VPN is used to connect a mobile user?",
      "o": [
       "Site-to-site",
       "Remote-access",
       "GRE",
       "IPsec"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which VPN solutions are typically managed by an enterprise? (Choose three)",
      "o": [
       "MPLS Layer 2",
       "MPLS Layer 3",
       "IPsec",
       "SSL",
       "Frame Relay",
       "DMVPN"
      ],
      "a": [
       2,
       3,
       5
      ]
     }
    ]
   },
   {
    "module": "Module 8: VPN and IPsec Concepts",
    "title": "8.2.8 Check Your Understanding - Types of VPNs",
    "questions": [
     {
      "q": "What type of VPN can be established with a web browser using HTTPS?",
      "o": [
       "IPsec",
       "Client-based VPN",
       "Site-to-Site VPN",
       "Clientless VPN"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which feature describes SSL VPNs?",
      "o": [
       "All IP-based applications are supported",
       "Only requires a web browser on a host",
       "Specific devices with specific configurations can connect",
       "Uses two-way authentication with shared keys or digital certificates"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What type of protocol is GRE?",
      "o": [
       "Security protocol",
       "Passenger protocol",
       "Carrier protocol",
       "Transport protocol"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What type of VPN enables an enterprise to rapidly scale secure access across the organization?",
      "o": [
       "DMVPN",
       "Remote-access VPN",
       "Site-to-Site VPN",
       "MPLS VPN"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What type of VPN enables an enterprise to emulate an Ethernet multiaccess LAN with remote sites?",
      "o": [
       "DMVPN",
       "Remote-access VPN",
       "Site-to-Site VPN",
       "MPLS VPN"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 8: VPN and IPsec Concepts",
    "title": "8.3.9 Check Your Understanding - IPsec",
    "questions": [
     {
      "q": "IPsec can protect traffic in which OSI layers? (Choose four.)",
      "o": [
       "Layer 1",
       "Layer 2",
       "Layer 3",
       "Layer 4",
       "Layer 5",
       "Layer 6",
       "Layer 7"
      ],
      "a": [
       3,
       4,
       5,
       6
      ]
     },
     {
      "q": "Which IPsec function uses pre-shared passwords, digital certificates, or RSA certificates?",
      "o": [
       "IPsec protocol",
       "Confidentiality",
       "Integrity",
       "Authentication",
       "Diffie-Hellman"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "True or False: The IPsec framework must be updated each time a new standard is developed.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which choices are packet encapslation options suported by IPsec? (Choose two.)",
      "o": [
       "AES",
       "AH",
       "DH24",
       "ESP",
       "PSK",
       "RSA",
       "SHA"
      ],
      "a": [
       1,
       3
      ]
     },
     {
      "q": "Which choices provide for the Confidentiality function in the IPsec framework? (Choose three.)",
      "o": [
       "3DES",
       "AES",
       "AH",
       "DH24",
       "PSK",
       "SEAL",
       "SHA"
      ],
      "a": [
       0,
       1,
       5
      ]
     },
     {
      "q": "Which choices provide for the Integrity function in the IPsec framework? (Choose two.)",
      "o": [
       "AES",
       "AH",
       "DH24",
       "MD5",
       "PSK",
       "SEAL",
       "SHA"
      ],
      "a": [
       3,
       6
      ]
     },
     {
      "q": "Which choices are available for the Authentication function in the IPsec framework? (Choose two.)",
      "o": [
       "AES",
       "AH",
       "DH24",
       "PSK",
       "RSA",
       "SEAL",
       "SHA"
      ],
      "a": [
       3,
       4
      ]
     },
     {
      "q": "Which Diffie-Hellman group choices are no longer recommended?",
      "o": [
       "DH groups 1, 2, and 5",
       "DH groups 14, 15, and 16",
       "DH groups 19, 20, 21 and 24"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 8: VPN and IPsec Concepts",
    "title": "8.4 Module Quiz",
    "questions": [
     {
      "q": "Which two statements describe a remote access VPN? (Choose two.)",
      "o": [
       "It connects entire networks to each other.",
       "It requires hosts to send TCP/IP traffic through a VPN gateway.",
       "It is used to connect individual hosts securely to a company network over the Internet.",
       "It may require VPN client software on hosts.",
       "It requires static configuration of the VPN tunnel."
      ],
      "a": [
       2,
       3
      ]
     },
     {
      "q": "The use of 3DES within the IPsec framework is an example of which of the five IPsec building blocks?",
      "o": [
       "Authentication",
       "Confidentiality",
       "Diffie-Hellman",
       "Integrity",
       "Nonrepudiation"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which type of VPN may require the Cisco VPN Client software?",
      "o": [
       "Remote access VPN",
       "SSL VPN",
       "Site-to-site VPN",
       "MPLS VPN"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which technique is necessary to ensure a private transfer of data using a VPN?",
      "o": [
       "Authorization",
       "Encryption",
       "Scalability",
       "Virtualization"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What are the two fundamental Dynamic Multipoint VPN tunnel types? (Choose two.)",
      "o": [
       "Spoke-to-spoke",
       "Site-to-site",
       "Hub-to-spoke",
       "Client-to-site",
       "Server-to-client"
      ],
      "a": [
       0,
       2
      ]
     },
     {
      "q": "What are two reasons a company would use a VPN? (Choose two.)",
      "o": [
       "To increase bandwidth to the network",
       "To connect remote users to the network",
       "To test network connections to remote users",
       "To allow suppliers to access the network",
       "To eliminate the need of having a gateway"
      ],
      "a": [
       1,
       3
      ]
     },
     {
      "q": "True or False? All VPNs securely transmit clear text across the Internet.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which solution allows workers to telecommute effectively and securely?",
      "o": [
       "Site-to-site VPN",
       "Remote-access VPN",
       "Dial-up connection",
       "DSL connection"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which VPN type is a service provider managed VPN?",
      "o": [
       "Site-to-site VPN",
       "Layer 3 MPLS VPN",
       "Remote access VPN",
       "GRE over IPsec VPN"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which IPsec framework protocol provides data integrity and data authentication, but does not provide data confidentiality?",
      "o": [
       "AH",
       "IP protocol 50",
       "ESP",
       "DH"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What algorithm is used to provide data integrity of a message through the use of a calculated hash value?",
      "o": [
       "HMAC",
       "DH",
       "RSA",
       "AES"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which statement describes the effect of key length in deterring an attacker from hacking through an encryption key?",
      "o": [
       "The length of a key will not vary between encryption algorithms.",
       "The length of a key does not affect the degree of security.",
       "The shorter the key, the harder it is to break.",
       "The longer the key, the more key possibilities exist."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What is a type of VPN that is generally transparent to the end user?",
      "o": [
       "Site-to-site",
       "Remote access",
       "Public",
       "Private"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 9: QoS Concepts",
    "title": "9.1.5 Check Your Understanding - Network Transmission Quality",
    "questions": [
     {
      "q": "What is the variable amount of time it takes for a frame to traverse the links between the source and destination?",
      "o": [
       "Serialization delay",
       "Propagation delay",
       "Code delay"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What happens when congestion occurs?",
      "o": [
       "Packet loss",
       "Jitter",
       "Code delay"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What is the fixed amount of time it takes to transmit a frame from the NIC to the wire?",
      "o": [
       "Serialization delay",
       "Jitter",
       "Code delay"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What is caused by variation in delay?",
      "o": [
       "Congestion",
       "Packet loss",
       "Jitter"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 9: QoS Concepts",
    "title": "9.2 Check Your Understanding",
    "questions": [
     {
      "q": "Which type of traffic tends to consume a large portion of network capacity?",
      "o": [
       "Voice",
       "Video",
       "Data"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which type of traffic requires at least 384 Kbs of bandwidth?",
      "o": [
       "Voice",
       "Video",
       "Data"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which type of traffic is unpredictable, inconsistent, and bursty?",
      "o": [
       "Voice",
       "Video",
       "Data"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which type of traffic can be predictable and smooth?",
      "o": [
       "Voice",
       "Video",
       "Data"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of traffic cannot be retransmitted if lost?",
      "o": [
       "Voice",
       "Video",
       "Data"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of traffic must receive a higher UDP priority?",
      "o": [
       "Voice",
       "Video",
       "Data"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 9: QoS Concepts",
    "title": "9.3.7 Check Your Understanding - Queuing Algorithms",
    "questions": [
     {
      "q": "Which queuing algorithm simultaneously schedules interactive traffic to the front of a queue to reduce response time?",
      "o": [
       "FIFO",
       "WFQ",
       "CBWFQ",
       "LLQ"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which queuing algorithm provides support for user-defined traffic classes?",
      "o": [
       "FIFO",
       "WFQ",
       "CBWFQ",
       "LLQ"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which queuing algorithm is effective for large links that have little delay and minimal congestion?",
      "o": [
       "FIFO",
       "WFQ",
       "CBWFQ",
       "LLQ"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which queuing algorithm classifies traffic into different flows based on packet header addressing?",
      "o": [
       "FIFO",
       "WFQ",
       "CBWFQ",
       "LLQ"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which queuing algorithm allows delay-sensitive data such as voice to be sent before packets in other queues?",
      "o": [
       "FIFO",
       "WFQ",
       "CBWFQ",
       "LLQ"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which queuing algorithm applies priority, or weights, to identify traffic and classify it?",
      "o": [
       "FIFO",
       "WFQ",
       "CBWFQ",
       "LLQ"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 9: QoS Concepts",
    "title": "9.4.6 Check Your Understanding - QoS Models",
    "questions": [
     {
      "q": "Which QoS model provides per-request policy admission control?",
      "o": [
       "Best effort",
       "Integrated services",
       "Differential services"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which QoS model requires no special QoS mechanisms?",
      "o": [
       "Best effort",
       "Integrated services",
       "Differential services"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which QoS model provides many different levels of quality?",
      "o": [
       "Best effort",
       "Integrated services",
       "Differential services"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which QoS model uses explicit end-to-end resource admission control?",
      "o": [
       "Best effort",
       "Integrated services",
       "Differential services"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which QoS model is the most scalable?",
      "o": [
       "Best effort",
       "Integrated services",
       "Differential services"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 9: QoS Concepts",
    "title": "9.5.14 Check Your Understanding - QoS Implementation Techniques",
    "questions": [
     {
      "q": "Which detects when traffic rates reach a configured maximum rate and drops excess traffic?",
      "o": [
       "Traffic policing",
       "Traffic shaping",
       "Classification"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which determines what class of traffic packets or frames belong to?",
      "o": [
       "Marking",
       "Classification",
       "Traffic shaping"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which adds a value to the packet header?",
      "o": [
       "Marking",
       "Classification",
       "802.1Q"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which provides buffer management and allows TCP traffic to throttle back before buffers are exhausted?",
      "o": [
       "Traffic policing",
       "802.1Q",
       "WRED"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which retains excess packets in a queue and then schedules the excess for later transmission over increments of time?",
      "o": [
       "WRED",
       "Traffic policing",
       "Traffic shaping"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 9: QoS Concepts",
    "title": "9.6 Module Quiz",
    "questions": [
     {
      "q": "What is the term used to indicate a variation of delay?",
      "o": [
       "Latency",
       "Serialization delay",
       "Speed mismatch",
       "Jitter"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "A network engineer performs a ping test and receives a value that shows the time it takes for a packet to travel from a source to a destination device and return. Which term describes the value?",
      "o": [
       "Jitter",
       "Latency",
       "Priority",
       "Bandwidth"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What role do network devices play in the IntServ QoS model?",
      "o": [
       "Network devices ensure that resources are available before traffic is allowed to be sent by a host through the network.",
       "Network devices provide a best-effort approach to forwarding traffic.",
       "Network devices are configured to service multiple classes of traffic and handle traffic as it may arrive.",
       "Network devices use QoS on a hop-by-hop basis to provide excellent scalability."
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which device would be classified as a trusted endpoint?",
      "o": [
       "Switch",
       "Router",
       "Firewall",
       "IP phone"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Under which condition does congestion occur on a converged network with voice, video, and data traffic?",
      "o": [
       "If the request for bandwidth exceeds the amount of bandwidth available",
       "If video traffic requests more bandwidth than voice traffic requests",
       "If voice traffic latency begins to decrease across the network",
       "If a user downloads a file that exceeds the file limitation that is set on the server"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of traffic does Cisco recommend be placed in the strict priority queue (PQ) when low latency queuing (LLQ) is being used?",
      "o": [
       "Video",
       "Data",
       "Voice",
       "Management"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which model is the only QoS model with no mechanism to classify packets?",
      "o": [
       "IntServ",
       "DiffServ",
       "Best-effort",
       "Hard QoS"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What happens when the memory queue of a device fills up and new network traffic is received?",
      "o": [
       "The network device sends the received traffic immediately.",
       "The network device will drop the arriving packets.",
       "The network device drops all traffic in the queue.",
       "The network device queues the received traffic while sending previously received traffic."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What are two characteristics of voice traffic? (Choose two.)",
      "o": [
       "It is delay sensitive.",
       "It is bursty.",
       "It can tolerate latency up to 400 ms.",
       "It consumes few network resources.",
       "It is insensitive to packet loss."
      ],
      "a": [
       0,
       3
      ]
     },
     {
      "q": "Which QoS model is very resource intensive and provides the highest guarantee of QoS?",
      "o": [
       "DiffServ",
       "Best-effort",
       "IntServ",
       "Soft QoS"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What happens when an edge router using IntServ QoS determines that the data pathway cannot support the level of QoS requested?",
      "o": [
       "Data is forwarded along the pathway using a best-effort approach.",
       "Data is forwarded along the pathway using DiffServ.",
       "Data is not forwarded along the pathway.",
       "Data is forwarded along the pathway using IntServ but not provided preferential treatment."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "In QoS models, which type of traffic is commonly provided the most preferential treatment over all other application traffic?",
      "o": [
       "Voice traffic",
       "Email",
       "Web traffic",
       "File transfers"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which queuing mechanism supports user-defined traffic classes?",
      "o": [
       "FIFO",
       "CBWFQ",
       "WFQ",
       "FCFS"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What mechanism compensates for jitter in an audio stream by buffering packets and then replaying them outbound in a steady stream?",
      "o": [
       "Digital signal processor",
       "Playout delay buffer",
       "Voice codec",
       "WFQ"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 10: Network Management",
    "title": "10.2.5 Check Your Understanding - Compare CDP and LLDP",
    "questions": [
     {
      "q": "Which protocol is used to gather information about Cisco devices which share the same data link?",
      "o": [
       "CDP",
       "LLDP"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which protocol works with network devices, such as routers, switches, and wireless LAN access points across multiple manufacturers’ devices?",
      "o": [
       "LLDP",
       "CDP"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 10: Network Management",
    "title": "10.4.5 Check Your Understanding - SNMP Versions",
    "questions": [
     {
      "q": "Which SNMP version authenticates the source of management messages?",
      "o": [
       "Version 2",
       "Version 3",
       "Both"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which SNMP version provides services for security models?",
      "o": [
       "Version 2",
       "Version 3",
       "Both"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which SNMP version does not provide encrypted management messages?",
      "o": [
       "Version 2",
       "Version 3",
       "Both"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which SNMP version is supported by Cisco IOS software?",
      "o": [
       "Version 2",
       "Version 3",
       "Both"
      ],
      "a": [
       0
      ],
      "check": 1
     },
     {
      "q": "Which SNMP version includes expanded error codes with types?",
      "o": [
       "Version 2",
       "Version 3",
       "Both"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which SNMP version uses community-based forms of security?",
      "o": [
       "Version 2",
       "Version 3",
       "Both"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which SNMP version is used for interoperability and includes message integrity reporting?",
      "o": [
       "Version 2",
       "Version 3",
       "Both"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 10: Network Management",
    "title": "10.5.6 Check Your Understanding - Syslog Operation",
    "questions": [
     {
      "q": "Refer to the syslog output. What security level generated the message? [Syslog output: *Jun 12 17:46:01.619: %IFMGR-7-NO_IFINDEX_FILE: Unable to open nvram:/ifIndex-table No such file or directory]",
      "o": [
       "Warning",
       "Informational",
       "Error",
       "Debugging"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Refer to the syslog output. What is the mnemonic for this syslog message? [Syslog output: *Jun 12 17:46:01.619: %IFMGR-7-NO_IFINDEX_FILE: Unable to open nvram:/ifIndex-table No such file or directory]",
      "o": [
       "IFMGR",
       "Unable to open nvram",
       "ifIndex-table",
       "NO_IFINDEX_FILE"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Refer to the syslog output. What is the syslog reporting facility? [Syslog output: *Jun 12 17:46:01.619: %IFMGR-7-NO_IFINDEX_FILE: Unable to open nvram:/ifIndex-table No such file or directory]",
      "o": [
       "IFMGR",
       "NO_IFINDEX_FILE",
       "IFMGR-7",
       "ifIndex-table"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 10: Network Management",
    "title": "10.8 Module Quiz",
    "questions": [
     {
      "q": "What are two reasons for an administrator to issue the copy running-config tftp command on a switch or router? (Choose two.)",
      "o": [
       "To force an automatic reload of the device",
       "To overwrite the current configuration",
       "To have a backup of the running configuration file in the router​",
       "To save the running configuration file to a remote location",
       "To transfer the current configuration file to a server"
      ],
      "a": [
       3,
       4
      ]
     },
     {
      "q": "What information can be gathered about a neighbor device from the show cdp neighbors detail command that cannot be found with the show cdp neighbors command?",
      "o": [
       "The platform that is used by the neighbor",
       "The IP address of the neighbor",
       "The capabilities of the neighbor",
       "The hostname of the neighbor"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "When SNMPv1 or SNMPv2 is being used, which feature provides secure access to MIB objects?",
      "o": [
       "Packet encryption",
       "Message integrity",
       "Community strings",
       "Source validation"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What command must be issued on a Cisco router that will serve as an authoritative NTP server?",
      "o": [
       "ntp master 1",
       "ntp server 172.16.0.1",
       "ntp broadcast client",
       "clock set 11:00:00 DEC 20 2010"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which protocol or service can be configured to send unsolicited messages to alert the network administrator about a network event such as an extremely high CPU utilization on a router?",
      "o": [
       "SNMP",
       "Syslog",
       "NTP",
       "NetFlow"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which statement describes a syslog message severity level?",
      "o": [
       "Severity level 0 is the most critical severity level.",
       "A syslog alarm at the severity level 4 and higher is sent to an external syslog server by default.",
       "A syslog alarm with a severity level of 7 indicates an emergency situation that can render the system unusable.",
       "A severity level 7 message is only accessible through the terminal line."
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What is an SNMP management agent?",
      "o": [
       "A computer loaded with management software and used by an administrator to monitor a network",
       "A database that a device keeps about network performance",
       "Software that is installed on devices managed by SNMP",
       "A communication protocol that is used by SNMP"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What are two characteristics of SNMP community strings? (Choose two.)",
      "o": [
       "A vulnerability of SNMPv1, SNMPv2, and SNMPv3 is that they send the community strings in plaintext.",
       "Commonly known community strings should be used when configuring secure SNMP.",
       "If the manager sends one of the correct read-only community strings, it can get information and set information in an agent.",
       "SNMP read-only community strings can be used to get information from an SNMP-enabled device.",
       "SNMP read-write community strings can be used to set information on an SNMP-enabled device."
      ],
      "a": [
       3,
       4
      ]
     },
     {
      "q": "A network administrator issues the copy tftp running-config command on a router. What is the administrator trying to achieve?",
      "o": [
       "Copy the configuration file from the TFTP server to the RAM of the router",
       "Copy the configuration file from the RAM of the router to the TFTP server",
       "Copy the configuration file from the NVRAM of the router to the TFTP server",
       "Copy the configuration file from the TFTP server to the NVRAM of the router"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What is a characteristic of the MIB?",
      "o": [
       "Information is organized in a flat manner so that SNMP can access it quickly.",
       "The OIDs are organized in a hierarchical structure.",
       "A separate MIB tree exists for any given device in the network.​",
       "Information in the MIB cannot be changed."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What data would be saved and where would the data be placed if a network administrator issued the following command? (Choose two.) R1# copy startup-config tftp",
      "o": [
       "The data to be saved is the configuration that is being modified in RAM.",
       "The data to be saved is the configuration that is stored on a TFTP server.",
       "The data to be saved is the configuration that is stored in NVRAM.",
       "The data will be saved in NVRAM.",
       "The data will be saved to a TFTP server.",
       "The data will be saved in RAM."
      ],
      "a": [
       2,
       4
      ]
     },
     {
      "q": "Which command would a network engineer use to restore the IOS image c1900-universalk9-mz.SPA.152-4.M3.bin to a router?",
      "o": [
       "copy tftp: flash0:",
       "copy flash0: tftp:",
       "copy c1900-universalk9-mz.SPA.152-4.M3.bin tftp:",
       "copy flash0: c1900-universalk9-mz.SPA.152-4.M3.bin"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Why would a network administrator issue the show cdp neigbors command on a router?",
      "o": [
       "To display device ID and other information about directly connected Cisco devices",
       "To display router ID and other information about OSPF neighbors",
       "To display line status and other information about directly connected Cisco devices",
       "To display routing table and other information about directly connected Cisco devices"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What are SNMP trap messages?",
      "o": [
       "Messages that are used by the NMS to query the device for data",
       "Unsolicited messages that are sent by the SNMP agent and alert the NMS to a condition on the network",
       "Messages that are used by the NMS to change configuration variables in the agent device",
       "Messages that are sent periodically by the NMS to the SNMP agents that reside on managed devices to query the device for data"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 11: Network Design",
    "title": "11.1.8 Check Your Understanding - Hierarchical Networks",
    "questions": [
     {
      "q": "Which term is used to describe a network that is always accessible?",
      "o": [
       "Hierarchical",
       "Modular",
       "Resilient",
       "Flexible"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which characteristic of a network allows it to expand and provide on-demand services?",
      "o": [
       "Hierarchical",
       "Modularity",
       "Resilient",
       "Flexible"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which term describes the ability of a network to use all available network resources and to provide data load sharing?",
      "o": [
       "Hierarchical",
       "Modular",
       "Resilient",
       "Flexible"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which network layer provides fault isolation and high-speed backbone switch connectivity?",
      "o": [
       "Core",
       "Distribution",
       "Access"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which network layer provides direct, switched network connectivity to the user?",
      "o": [
       "Core",
       "Distribution",
       "Access"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which network layer integrates with the backbone and users to provide intelligent switching, routing, and security?",
      "o": [
       "Core",
       "Distribution",
       "Access"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 11: Network Design",
    "title": "11.2.7 Check Your Understanding - Scalable Networks",
    "questions": [
     {
      "q": "Which three recommendations may be included in a network design strategy that is focused on scalability? (Choose three.)",
      "o": [
       "Design a hierarchical network.",
       "Use Layer 2 devices to filter and reduce network traffic in the core.",
       "Choose routers or multilayer switches to limit broadcasts and filter other undesirable traffic from the network.",
       "Use expandable, modular equipment, or clustered devices that can be easily upgraded to increase capabilities.",
       "Combine the access and distribution layer for easier access and limit the size of the failure domain."
      ],
      "a": [
       0,
       2,
       3
      ]
     },
     {
      "q": "True or false? OSPF is well-suited for larger networks because it can be deployed using a hierarchical design.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What are three important features that should be considered for implementation in a well-designed, scalable network? (Choose three.)",
      "o": [
       "Static routes",
       "Redundant links",
       "Multiple links",
       "Access layer with only wired devices",
       "Expandable, modular equipment"
      ],
      "a": [
       1,
       2,
       4
      ]
     }
    ]
   },
   {
    "module": "Module 11: Network Design",
    "title": "11.3 Check Your Understanding",
    "questions": [
     {
      "q": "Which category of switch is used to aggregate traffic at the edge of the network?",
      "o": [
       "Campus LAN switches",
       "Cloud-managed switches",
       "Service provider switches",
       "Data center switches"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Field replaceable line cards are a feature found on which type of switch?",
      "o": [
       "Modular",
       "Fixed configuration",
       "Virtual",
       "Stackable"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "This is the term used to describe switches that can be interconnected and managed as one larger single switch.",
      "o": [
       "Modular",
       "Stackable",
       "Cloud-managed",
       "Multilayer"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "This is the term used to describe the number of ports available on a single switch.",
      "o": [
       "Speed",
       "Scalability",
       "Density",
       "Modularity"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "This is the term used to describe how much data a switch can process per second.",
      "o": [
       "Forwarding rate",
       "Power",
       "Reliability",
       "Wire speed"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of switch supports routing protocols and can forward IP packets at close to Layer 2 forwarding rates?",
      "o": [
       "Modular",
       "Stackable",
       "Cloud-managed",
       "Multilayer"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 11: Network Design",
    "title": "11.4 Check Your Understanding",
    "questions": [
     {
      "q": "This type of router provides fast performance with high security for data centers, campus, and branch networks.",
      "o": [
       "Branch routers",
       "Network edge routers",
       "Service provider routers",
       "Industrial routers"
      ],
      "a": [
       1
      ],
      "check": 1
     },
     {
      "q": "This type of router provides end-to-end delivery of subscriber services.",
      "o": [
       "Branch routers",
       "Network edge routers",
       "Service provider routers",
       "Industrial routers"
      ],
      "a": [
       2
      ],
      "check": 1
     },
     {
      "q": "This type of router provides simple network configuration and management for LANs and WANs.",
      "o": [
       "Branch routers",
       "Network edge routers",
       "Service provider routers",
       "Industrial routers"
      ],
      "a": [
       0
      ],
      "check": 1
     },
     {
      "q": "This type of router is designed to provide enterprise-class features in rugged and harsh environments.",
      "o": [
       "Branch routers",
       "Network edge routers",
       "Service provider routers",
       "Industrial routers"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "This type of router delivers next-generation internet experience across all devices and locations.",
      "o": [
       "Branch routers",
       "Network edge routers",
       "Service provider routers",
       "Industrial routers"
      ],
      "a": [
       2
      ],
      "check": 1
     }
    ]
   },
   {
    "module": "Module 11: Network Design",
    "title": "11.5 Module Quiz",
    "questions": [
     {
      "q": "Which cost-effective physical network topology design is recommended when building a three-tier campus network that connects three buildings?",
      "o": [
       "Bus",
       "Mesh",
       "Extended star",
       "Dual ring"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "How much traffic is a 48-port gigabit switch capable of switching when operating at full wire speed?",
      "o": [
       "44 Gb/s, due to overhead requirements",
       "24 Gb/s, because this is the maximum forwarding rate on Cisco switches",
       "48 Gb/s, by providing full bandwidth to each port",
       "1 Gb/s, because data can only be forwarded from one port at a time"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What is the term that is used for the area of a network that is affected when a device or network service experiences problems?",
      "o": [
       "Failure domain",
       "Collision domain",
       "Broadcast domain",
       "User domain"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which type of router would an enterprise use to allow customers to access content anytime and anyplace, regardless of whether they are at home or work?",
      "o": [
       "Network edge routers",
       "Branch routers",
       "Modular routers",
       "Service provider routers"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which design feature will limit the size of a failure domain in an enterprise network?",
      "o": [
       "The use of a collapsed core design",
       "The use of the building switch block approach",
       "The installation of redundant power supplies",
       "The purchase of enterprise equipment that is designed for large traffic volume"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What is a function of the distribution layer?",
      "o": [
       "Fault isolation",
       "Network access to the user",
       "High-speed backbone connectivity",
       "Interconnection of large-scale networks in wiring closets"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What is the function of PoE pass-through?",
      "o": [
       "Allows a switch to disable redundant Layer 2 paths in the topology to prevent Layer 2 loops",
       "Allows switches, phones, and wireless access points to receive power over existing Ethernet cables from an upstream switch",
       "Allows a multilayer switch to forward IP packets at a rate close to that of Layer 2 switching by bypassing the CPU",
       "Allows multiple physical switch ports to be aggregated together and act as a single logical link to increase bandwidth on trunk links"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which function is supplied by the access layer in a three-layer network design?",
      "o": [
       "High-speed connectivity",
       "Routing",
       "Application of policies",
       "Network access",
       "Backbone connectivity"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which action should be taken when planning for redundancy on a hierarchical network design?",
      "o": [
       "Immediately replace a nonfunctioning module, service ,or device on a network.",
       "Purchase backup equipment for every network device at the distribution layer.",
       "Implement STP PortFast between the switches on the network.",
       "Add alternate physical paths for data to traverse the network."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What is a collapsed core in a network design?",
      "o": [
       "A combination of the functionality of the access and distribution layers",
       "A combination of the functionality of the distribution and core layers",
       "A combination of the functionality of the access and core layers",
       "A combination of the functionality of the access, distribution, and core layers"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What is the name of the layer in the Cisco borderless switched network design that is considered to be the backbone used for high-speed connectivity and fault isolation?",
      "o": [
       "Access",
       "Core",
       "Data link",
       "Network",
       "Network access"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which technology is required when switched networks are designed to include redundant links?",
      "o": [
       "Link aggregation",
       "Spanning Tree Protocol",
       "Virtual private networks",
       "Virtual LANs"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which feature could be used in a network design to increase the bandwidth by combining multiple physical links into a single logical link?",
      "o": [
       "VLANs",
       "Trunk ports",
       "Subinterfaces",
       "EtherChannel"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which statement describes a characteristic of Cisco Catalyst 2960 switches?",
      "o": [
       "They do not support an active switched virtual interface (SVI) with IOS versions prior to 15.x.",
       "They are best used as distribution layer switches.",
       "They are modular switches.",
       "New Cisco Catalyst 2960-C switches support PoE pass-through."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which network design solution will best extend access layer connectivity to host devices?",
      "o": [
       "Implementing EtherChannel",
       "Implementing wireless connectivity",
       "Implementing redundancy",
       "Implementing routing protocols"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 12: Network Troubleshooting",
    "title": "12.1 Check Your Understanding",
    "questions": [
     {
      "q": "Which topology diagram displays IP addresses?",
      "o": [
       "Ip topology",
       "Logical topology",
       "Physical topology",
       "Port topology"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which document could be referenced to identify the OS on a server?",
      "o": [
       "End-system Documentation",
       "LAN Switch Device Documentation",
       "Router Device Documentation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which three statements will a network baseline answer? (Choose three.)",
      "o": [
       "How does the network perform during a normal or average day?",
       "How much did the network cost?",
       "What are the network policies?",
       "What part of the network is least used?",
       "What part of the network is most heavily used?",
       "Who is responsible for managing the network?"
      ],
      "a": [
       0,
       3,
       4
      ]
     },
     {
      "q": "True or False? A network baseline never ends and continually gathers information on a yearly basis.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ],
      "check": 1
     },
     {
      "q": "Which command could be used to get detailed information about directly connected Cisco neighbor devices?",
      "o": [
       "Show cdp neighbor",
       "Show ip interface",
       "Show ip route",
       "Show version"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 12: Network Troubleshooting",
    "title": "12.2.8 Check Your Understanding - Troubleshooting Process",
    "questions": [
     {
      "q": "Which option lists the three troubleshooting stages in the correct order?",
      "o": [
       "Gather symptoms, implement corrective action, and isolate the problem.",
       "Gather symptoms, isolate the problem, and implement corrective action.",
       "Implement corrective action, gather symptoms, and isolate the problem.",
       "Implement corrective action, isolate the problem, and gather symptoms.",
       "Isolate the problem, gather symptoms, and implement corrective action.",
       "Isolate the problem, implement corrective action, and gather symptoms."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "In which step of the seven-step troubleshooting process, would you create a rollback plan identifying how to quickly reverse a solution?",
      "o": [
       "Analyze information",
       "Define the problem",
       "Eliminate possible causes",
       "Gather information",
       "Propose Hypothesis",
       "Solve the problem and document solution",
       "Test hypothesis"
      ],
      "a": [
       6
      ]
     },
     {
      "q": "Which are recommendations to be used when communicate with a user?",
      "o": [
       "Always be considerate and empathize with users.",
       "Always listen or carefully read what the user is saying.",
       "Speak at a technical level they can understand.",
       "All the above"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "During the gathering information step, which command would display the configured protocols and the global and interface-specific status of any configured Layer 3 protocol?",
      "o": [
       "Show interface",
       "Show ip interface brief",
       "Show ip protocols",
       "Show protocols",
       "Show version"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What is the highest OSI layer that should be considered when troubleshooting routers and Layer 3 switches?",
      "o": [
       "Layer 1",
       "Layer 2",
       "Layer 3",
       "Layer 4",
       "Layer 7"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which structured troubleshooting method should be used when a cabling problem is suspected?",
      "o": [
       "Bottom-up Troubleshooting Method",
       "Comparison Troubleshooting Method",
       "Divide-and-conquer Troubleshooting Method",
       "Educated Guess Troubleshooting Method",
       "Follow-the-Path Troubleshooting Method",
       "Top-down Troubleshooting Method"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which structured troubleshooting method should be used when a software orientated problem occurs?",
      "o": [
       "Bottom-up Troubleshooting Method",
       "Comparison Troubleshooting Method",
       "Divide-and-conquer Troubleshooting Method",
       "Educated Guess Troubleshooting Method",
       "Follow-the-Path Troubleshooting Method",
       "Top-down Troubleshooting Method"
      ],
      "a": [
       5
      ]
     }
    ]
   },
   {
    "module": "Module 12: Network Troubleshooting",
    "title": "12.3.5 Check Your Understanding - Troubleshooting Tools",
    "questions": [
     {
      "q": "Which of these is an on-line network device vendor resource that can be used as a source of information?",
      "o": [
       "Baselining tool",
       "Knowledge base",
       "Network Management System (NMS)",
       "Protocol analyzer"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which tool is useful to investigate packet content while flowing through the network?",
      "o": [
       "Baselining tool",
       "Knowledge base",
       "Network Management System (NMS)",
       "Protocol analyzer"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which hardware troubleshooting tool is a multifunctional handheld device used to test and certify copper and fiber cables for different services and standards?",
      "o": [
       "Cable Analyzer",
       "Cable Tester",
       "Digital Multimeters",
       "Network Analysis Module",
       "Portable Network Analyzers"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Cisco IOS log messages fall into one of eight levels. Which syslog logging level is used to log the highest severity level?",
      "o": [
       "0",
       "1",
       "4",
       "6",
       "7"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 12: Network Troubleshooting",
    "title": "12.4.7 Check Your Understanding - Symptoms and Causes of Network Problems",
    "questions": [
     {
      "q": "Which OSI layer are you troubleshooting when the cause of network transmission errors is due to late collisions, short frames, and jabber?",
      "o": [
       "Application",
       "Data link",
       "Network",
       "Physical",
       "Transport"
      ],
      "a": [
       3
      ],
      "check": 1
     },
     {
      "q": "Which OSI layer are you troubleshooting when investigating a spanning-tree loop?",
      "o": [
       "Application",
       "Data link",
       "Network",
       "Physical",
       "Transport"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which OSI layer are you troubleshooting when investigating a routing protocol loop?",
      "o": [
       "Application",
       "Data link",
       "Network",
       "Physical",
       "Transport"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which OSI layer are you troubleshooting when investigating an extended ACL related problem?",
      "o": [
       "Application",
       "Data link",
       "Network",
       "Physical",
       "Transport"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "Which OSI layer are you troubleshooting when investigating a DNS related problem?",
      "o": [
       "Application",
       "Data link",
       "Network",
       "Physical",
       "Transport"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which IOS command can be used to test if other network protocols are working?",
      "o": [
       "Ping",
       "Ssh",
       "Telnet",
       "Traceroute"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 12: Network Troubleshooting",
    "title": "12.6 Module Quiz",
    "questions": [
     {
      "q": "Which statement describes the physical topology for a LAN?",
      "o": [
       "It depicts the addressing scheme that is employed in the LAN.",
       "It describes whether the LAN is a broadcast or token-passing network.",
       "It defines how hosts and network devices connect to the LAN.",
       "It shows the order in which hosts access the network."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "A network engineer is troubleshooting a network problem where users cannot access the FTP server at the same IP address where a website can be successfully accessed. Which troubleshooting method would be the best to apply in this case?",
      "o": [
       "Comparing IP settings on user workstations",
       "Top-down",
       "Bottom-up",
       "Divide-and-conquer"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "A computer technician performed a number of actions to correct a problem. Some actions did not solve the problem, but eventually a solution was found. What should be documented?",
      "o": [
       "Everything that was done to try to solve the problem",
       "Only the solution, because this solved the problem",
       "Only the failed attempts, so that future technicians will know what not to try",
       "A description of the problem and solution"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "A network engineer is troubleshooting a network problem and can successfully ping between two devices. However, Telnet between the same two devices does not work. Which OSI layers should the administrator investigate next?",
      "o": [
       "All of the layers",
       "From the network layer to the application layer",
       "From the network layer to the physical layer",
       "Only the network layer"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "While designing changes to a data center because of a new IoE implementation, a network administrator has the job of diagramming the new physical topology of the area. What should be included in the physical topology diagram?",
      "o": [
       "Technical specifications of firewalls",
       "The service level agreement from the ISP",
       "Cable locations and lengths between servers and switches",
       "The IP addressing scheme for all workstations in the company"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "A network technician is troubleshooting an email connection problem. Which question to the end-user will provide clear information to better define the problem?",
      "o": [
       "Is your email working now?",
       "How big are the emails you tried to send?",
       "What kind of equipment are you using to send emails?",
       "When did you first notice your email problem?"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which troubleshooting tool can be used to pinpoint the distance to a break in a network cable?",
      "o": [
       "Digital multimeter",
       "Network analyzer",
       "Network analysis module",
       "Cable tester"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which troubleshooting software is an example of a network management system tool?",
      "o": [
       "Wireshark",
       "WhatsUp Gold",
       "CyberGauge",
       "LANsurveyor"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What is the purpose of establishing a network baseline?",
      "o": [
       "To provide an inventory of network devices",
       "To document and analyze the network traffic",
       "To help monitor and troubleshoot network performance",
       "To verify the configuration of routers and switches on the network"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "After which step in the network troubleshooting process would one of the layered troubleshooting methods be used?",
      "o": [
       "Documenting symptoms",
       "Determining ownership",
       "Narrowing the scope",
       "Gathering symptoms from suspect devices"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "A company is setting up a web site with SSL technology to protect the authentication credentials required to access the web site. A network engineer needs to verify that the setup is correct and that the authentication is indeed encrypted. Which tool should be used?",
      "o": [
       "Fault-management tool",
       "Protocol analyzer",
       "Baselining tool",
       "Cable analyzer"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "When should a network performance baseline be measured?",
      "o": [
       "During normal work hours of an organization",
       "Immediately after the main network devices restarted",
       "After normal work hours to reduce possible interruptions",
       "When a denial of service attack to the network is detected and blocked"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "A networked PC is having trouble accessing the Internet, but can print to a local printer and ping other computers in the area. Other computers on the same network are not having any issues. What is the problem?",
      "o": [
       "The PC has a missing or incorrect default gateway.",
       "The default gateway router does not have a default route.",
       "The switch port to which the PC connects has an incorrect VLAN configured.",
       "The link between the switch to which the PC connects and the default gateway router is down."
      ],
      "a": [
       0
      ]
     },
     {
      "q": "A technician installed a network adapter in a computer and wants to test network connectivity. The ping command can receive responses from workstations on the same subnet but not from remote workstations. What could be causing the problem?",
      "o": [
       "The NIC driver is out of date.",
       "The operating system is not compatible with the remote sites.",
       "The TCP/IP protocol stack is not loaded.",
       "The default gateway is incorrect."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What network troubleshooting capability is provided by a cable analyzer?",
      "o": [
       "Discovering VLAN configuration and viewing switch interface details",
       "Testing and certifying of copper and fiber cables",
       "Measuring electrical values of voltage, current, and resistance",
       "Generating reports on traffic that is consuming critical network resources"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 13: Network Virtualization",
    "title": "13.1.6 Check Your Understanding - Cloud Computing",
    "questions": [
     {
      "q": "Which cloud service provides programmers access to the development tool and services used to deliver applications?",
      "o": [
       "SaaS",
       "PaaS",
       "IaaS"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which cloud service provides users with access to services such as email, communications, and Office 365 delivered over the internet?",
      "o": [
       "SaaS",
       "PaaS",
       "IaaS"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which cloud service provides IT managers with access to network equipment, virtualized services, and a supporting network infrastructure?",
      "o": [
       "SaaS",
       "PaaS",
       "IaaS"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which cloud model represents two or more clouds where each part remains a distinctive object, but both are connected using a single architecture?",
      "o": [
       "Public cloud",
       "Private cloud",
       "Hybrid cloud",
       "Community cloud"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which cloud model is used to meet the needs of a specific industry, such as healthcare or media?",
      "o": [
       "Public cloud",
       "Private cloud",
       "Hybrid cloud",
       "Community cloud"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 13: Network Virtualization",
    "title": "13.2.7 Check Your Understanding - Virtualization",
    "questions": [
     {
      "q": "What technology separates the OS from the hardware?",
      "o": [
       "Web application",
       "Virtualization",
       "Dedicate servers",
       "Firmware"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What device uses all the RAM, processing power, and hard drive space devoted to one service?",
      "o": [
       "Virtual machine",
       "Type 1 hypervisor",
       "Dedicated server",
       "Virtualized server"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which technology is a program, firmware, or hardware that adds an abstraction layer on top of the physical hardware?",
      "o": [
       "Web application",
       "Virtualization",
       "Dedicated Server",
       "Hypervisor"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What are the major advantages of virtualization? (Choose three)",
      "o": [
       "Requires less equipment",
       "Less abstraction",
       "Fewer operating systems",
       "Faster provisioning",
       "Increased server uptime"
      ],
      "a": [
       0,
       3,
       4
      ]
     },
     {
      "q": "Which technology is installed on top of the existing OS to create and run VM instances?",
      "o": [
       "Type 2 Hypervisor",
       "Web applications",
       "Virtualization",
       "Dedicated servers"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 13: Network Virtualization",
    "title": "13.3.4 Check Your Understanding - Virtual Network Infrastructure",
    "questions": [
     {
      "q": "True or False. A Type 1 hypervisor is installed on top of the existing OS and is called the hosted approach.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "True of False. A Type 1 hypervisor requires a management console to manage the hypervisor.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "True or False. Management consoles prevent server over allocation.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "True of False. East-West traffic is exchanged between virtual servers in the same data center.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 13: Network Virtualization",
    "title": "13.4.5 Check Your Understanding - Software-Defined Networking",
    "questions": [
     {
      "q": "Which characteristic best describes the control plane of a networking device? (Choose three.)",
      "o": [
       "Information sent to this plane is processed by the CPU.",
       "This plane is also called the forwarding plane.",
       "This plane makes forwarding decisions.",
       "This plane contains router protocol neighbor and topology tables.",
       "This plane is responsible for switching frames out the interfaces."
      ],
      "a": [
       0,
       2,
       3
      ]
     },
     {
      "q": "Which characteristics best describe the data plane of a networking device? (Choose three.)",
      "o": [
       "This plane is the brains of the device.",
       "This plane is used to forward traffic flows.",
       "Information in this plane is typically processed by a special processor.",
       "This plane contains IPv4 and IPv6 routing tables.",
       "This plane is typically made up of a switch fabric connecting the various ports on a device."
      ],
      "a": [
       1,
       2,
       4
      ]
     },
     {
      "q": "True of False. A network administrator accesses the control plane to configure a device.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "This network architecture offers a new approach to network administration and management that seeks to simplify and streamline the administration process.",
      "o": [
       "Network virtualization",
       "SDN",
       "Cisco ACI",
       "Centralized controller"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "This is a logical entity that enables network administrators to manage and dictate how the data plane of switches and routers should handle network traffic.",
      "o": [
       "Control plane",
       "Data plane",
       "VM",
       "SDN controller"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "This is a standardized request from the SDN controller to define the behavior of the data plane.",
      "o": [
       "North-South traffic",
       "Northbound APIs",
       "East-West traffic",
       "Southbound APIs"
      ],
      "a": [
       3
      ]
     }
    ]
   },
   {
    "module": "Module 13: Network Virtualization",
    "title": "13.5.8 Check Your Understanding - Controllers",
    "questions": [
     {
      "q": "This is a table that matches incoming packets to a particular flow and specifies the functions that are to be performed on the packet.",
      "o": [
       "Neighbor table",
       "Routing table",
       "Flow table",
       "ARP table",
       "Meter table"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "This is a table that triggers a variety of performance-related actions on a flow including the ability to rate-limit the traffic.",
      "o": [
       "Neighbor table",
       "Routing table",
       "Flow table",
       "ARP table",
       "Meter table"
      ],
      "a": [
       4
      ]
     },
     {
      "q": "This type of SDN, a centralized location is responsible for managing devices throughout the network.",
      "o": [
       "Device-based SDN",
       "Controller-based SDN",
       "Policy-based SDN"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "In this type of SDN, the devices are programmable by applications running on the device itself or on a server in the network.",
      "o": [
       "Device-based SDN",
       "Controller-based SDN",
       "Policy-based SDN"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "This type of SDN uses built-in applications that automate advanced configuration tasks via a guided workflow and user-friendly GUI. No programming skills are required.",
      "o": [
       "Device-based SDN",
       "Controller-based SDN",
       "Policy-based SDN"
      ],
      "a": [
       2
      ]
     }
    ]
   },
   {
    "module": "Module 13: Network Virtualization",
    "title": "13.6 Module Quiz",
    "questions": [
     {
      "q": "A company uses a cloud-based payroll system. Which cloud computing technology is this company using?",
      "o": [
       "Browser as a service (BaaS)",
       "Infrastructure as a service (IaaS)",
       "Software as a service (SaaS)",
       "Wireless as a service (WaaS)"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "For a data center, what is the difference in the server virtualization data traffic compared with the traditional client-server model?",
      "o": [
       "Data traffic from clients will be routed to multiple virtual servers.",
       "There are significant data exchanges between virtual servers.",
       "There is more data traffic flowing from virtual servers to clients.",
       "More network control traffic is generated between virtual servers and clients."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which component in a traditional infrastructure device provides Layer 2 and Layer 3 functions to create data paths within a network?",
      "o": [
       "Data plane",
       "Control plane",
       "Adjacency table",
       "Forwarding information base"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which network traffic management technology is a basic element in SDN implementations?",
      "o": [
       "OpenFlow",
       "OpenStack",
       "IEEE 802.1aq",
       "Interface to the Routing System"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which two technologies are core components of Cisco ACI architecture? (Choose two.)",
      "o": [
       "Application Network Profile",
       "OpenFlow enabled switches",
       "Interface to the Routing System",
       "Application Policy Infrastructure Controller",
       "Transparent Interconnection of Lots of Links"
      ],
      "a": [
       0,
       3
      ]
     },
     {
      "q": "Which Cloud computing service would be best for a new organization that cannot afford physical servers and networking equipment and must purchase network services on-demand?",
      "o": [
       "PaaS",
       "SaaS",
       "ITaaS",
       "IaaS"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which services are provided by a private cloud?",
      "o": [
       "Online services to trusted vendors",
       "Multiple internal IT services in an enterprise",
       "Encrypted data storage in cloud computing",
       "Secure communications between sensors and actuators"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "What are two reasons an organization might use cloud computing? (Choose two.)",
      "o": [
       "Increases corporate use of technology resources",
       "Reduces the time needed for maintenance windows",
       "Enables global access to corporate data",
       "Enables connectivity between disparate networks",
       "Provides power and physical plants capable of meeting increased requirements"
      ],
      "a": [
       2,
       4
      ]
     },
     {
      "q": "What is a characteristic of data flow processing in SDN?",
      "o": [
       "The SDN controller attaches an entry to each packet to identify the flow.",
       "OpenStack is used to construct the entry in switches to facilitate data forwarding.",
       "Each data flow through the network must be approved by the SDN controller first.",
       "The SDN controller routes a data flow first and the data plane will use policies to permit or deny the flow."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "What are three abstraction layers of a computer system? (Choose three.)",
      "o": [
       "Hardware",
       "Firmware",
       "Services",
       "Security",
       "Network",
       "Data"
      ],
      "a": [
       0,
       1,
       2
      ]
     },
     {
      "q": "In software defined network architecture, what function is removed from network devices and performed by an SDN controller?",
      "o": [
       "Control plane",
       "Data plane",
       "Security",
       "Application policies"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which term describes the data exchanges between virtual servers in a data center?",
      "o": [
       "Vertical traffic",
       "Backbone traffic",
       "East-west traffic",
       "North-south traffic"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "How is the control plane modified to operate with network virtualization?",
      "o": [
       "Control plane redundancy is added to each network device.",
       "The control plane function is consolidated into a centralized controller.",
       "A hypervisor is installed in each device to allow multiple instances of the control plane.",
       "The control plane on each device is interconnected to a dedicated high-speed network."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which Cloud computing service would be best for an organization that needs to collaboratively create applications and deliver them over the web?",
      "o": [
       "PaaS",
       "IaaS",
       "SaaS",
       "ITaaS"
      ],
      "a": [
       0
      ]
     }
    ]
   },
   {
    "module": "Module 14: Network Automation",
    "title": "14.1 Check Your Understanding",
    "questions": [
     {
      "q": "You use online banking to pay a bill.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       1
      ],
      "check": 1
     },
     {
      "q": "Production levels are automatically tied to demand, eliminating unneeded product and reducing the impact on the environment.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Your GPS recalculates the best route to a destination based on current traffic congestion.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "The temperature and lighting in your home is adjusted based on your daily routine.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "A refrigerator senses that you are out of milk and places an order for more.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "You adjust the volume on the television set with a remote control.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Robots are used in dangerous conditions to reduce safety risks to humans.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "You open your car door with a remote control.",
      "o": [
       "Automation",
       "Not automation"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 14: Network Automation",
    "title": "14.2.9 Check Your Understanding - Data Formats",
    "questions": [
     {
      "q": "Which of the following data formats is typically used to display web pages?",
      "o": [
       "HTML",
       "XML",
       "JSON",
       "YAML"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which of the following describes a key/value pair?",
      "o": [
       "A key is a string and a value is a list.",
       "A key/value pair is another name for an array.",
       "A key describes the data and the value is the data itself.",
       "A key/value pair is only used in JSON."
      ],
      "a": [
       2
      ]
     },
     {
      "q": "TRUE or FALSE: White space in JSON format is significant and must be correctly formatted.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "This data format is a minimalist format that is very easy to read and is considered a superset of another data format.",
      "o": [
       "HTML",
       "XML",
       "JSON",
       "YAML"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "This data format is self-descriptive through the use of the <tag>data</tag> structure.",
      "o": [
       "HTML",
       "XML",
       "JSON",
       "YAML"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 14: Network Automation",
    "title": "14.3.6 Check Your Understanding - APIs",
    "questions": [
     {
      "q": "True or False: An API is a set of rules describing how one application can interact with another, and the instructions to allow the interaction to occur.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which of the following APIs would be used exclusively between Google and Cisco?",
      "o": [
       "Open or Public API",
       "Internal or Private API",
       "Partner API"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which of the following APIs is used by Cisco to provide access to students to complete labs?",
      "o": [
       "Open or Public API",
       "Internal or Private API",
       "Partner API"
      ],
      "a": [
       0
      ],
      "check": 1
     },
     {
      "q": "Which of the following APIs would be used exclusively between computing devices within Cisco?",
      "o": [
       "Open or Public API",
       "Internal or Private API",
       "Partner API"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which of the following APIs provides flexible formatting and is the most widely used?",
      "o": [
       "SOAP",
       "REST",
       "XML-RPC",
       "JSON-RPC"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 14: Network Automation",
    "title": "14.4.7 Check Your Understanding - REST",
    "questions": [
     {
      "q": "An API in considered RESTful if it has which of the following features? (Choose three.)",
      "o": [
       "Stateful",
       "Stateless",
       "Cacheable",
       "Cacheless",
       "Client-Server",
       "Server-Server"
      ],
      "a": [
       1,
       2,
       4
      ]
     },
     {
      "q": "Which of the following is a URL?",
      "o": [
       "https://www.cisco.com/c/en/us/solutions/design-zone.html#~all-guides",
       "https://www.cisco.com/c/en/us/solutions/design-zone.html",
       "www.cisco.com/c/en/us/solutions/design-zone.html",
       "#~all-guides"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which of the following is a URN?",
      "o": [
       "https://www.cisco.com/c/en/us/solutions/design-zone.html#~all-guides",
       "https://www.cisco.com/c/en/us/solutions/design-zone.html",
       "www.cisco.com/c/en/us/solutions/design-zone.html",
       "#~all-guides"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which of the following is a URI?",
      "o": [
       "https://www.cisco.com/c/en/us/solutions/design-zone.html#~all-guides",
       "https://www.cisco.com/c/en/us/solutions/design-zone.html",
       "www.cisco.com/c/en/us/solutions/design-zone.html",
       "#~all-guides"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which of the following make up the query portion of a RESTful request? (Choose three.)",
      "o": [
       "Key",
       "Format",
       "Parameters",
       "Resources",
       "API server"
      ],
      "a": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "module": "Module 14: Network Automation",
    "title": "14.5.6 Check Your Understanding - Configuration Management",
    "questions": [
     {
      "q": "Which of the following are not typically used as configuration tools? (Choose two.)",
      "o": [
       "API",
       "Ansible",
       "Chef",
       "Puppet",
       "SaltStack",
       "SNMP"
      ],
      "a": [
       0,
       5
      ]
     },
     {
      "q": "Identify the term for the following definition in relationship to configuration management tools: Programmatically performing a task on a system such as configuring an interface or deploying a VLAN.",
      "o": [
       "Version control",
       "Automation",
       "Orchestration",
       "Network management"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Identify the term for the following definition in relationship to configuration management tools: The process of how all automated activities need to happen, such as the order they must be done and what must be completed before another task is begun.",
      "o": [
       "Version control",
       "Automation",
       "Orchestration",
       "Network management"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "True or False: Agentless means that the controller or master pushes the configuration to the controlled device.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which of the following configuration management tools use Python? (Choose all that apply.)",
      "o": [
       "Ansible",
       "Chef",
       "Puppet",
       "SaltStack"
      ],
      "a": [
       0,
       3
      ]
     }
    ]
   },
   {
    "module": "Module 14: Network Automation",
    "title": "14.6.10 Check Your Understanding - IBN and Cisco DNA Center",
    "questions": [
     {
      "q": "Which IBN feature is responsible for continuous validation and verification that the network is meeting the expressed intent?",
      "o": [
       "Translation",
       "Activation",
       "Assurance",
       "Network Infrastructure"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which IBN feature enables the network administrator to express the expected networking behavior that will best support the business intent?",
      "o": [
       "Translation",
       "Activation",
       "Assurance",
       "Network Infrastructure"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which IBN feature installs policies that capture intent into the physical and virtual network infrastructure using networkwide automation?",
      "o": [
       "Translation",
       "Activation",
       "Assurance",
       "Network Infrastructure"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "True or False: The underlay limits the number of devices the network administrator must program. It also provides services and alternative forwarding methods not controlled by the underlying physical devices.",
      "o": [
       "True",
       "False"
      ],
      "a": [
       1
      ]
     }
    ]
   },
   {
    "module": "Module 14: Network Automation",
    "title": "14.7 Module Quiz",
    "questions": [
     {
      "q": "What is JSON?",
      "o": [
       "It is a database.",
       "It is a scripting language.",
       "It is a compiled programming language.",
       "It is a data format for storing and transporting data."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "What is an architectural constraint to which a true RESTful API web service must adhere?",
      "o": [
       "It operates as a cloud service.",
       "It runs as client/server model.",
       "It uses HTTPS to transport data.",
       "It must support the XML data format."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "In the RESTful API request example, http://www.mapquestapi.com/directions/v2/route?outFormat=json&key=KEY&from=San+Jose,Ca&to=Monterey,Ca, which term describes the component directions/v2/route?",
      "o": [
       "Query",
       "Resources",
       "API server",
       "Parameters"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which statement describes an API?",
      "o": [
       "It is a programming language for creating a web-based application.",
       "It is a set of rules that filter network traffic for web-based applications.",
       "It is a set of functions and subroutines to be used in a comprehensive application.",
       "It is a set of functions and procedures that allows a client application to access the data of the service application."
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which term describes the process of managing configuration changes of network devices in an orderly fashion?",
      "o": [
       "Automation",
       "Provisioning",
       "Orchestration",
       "Version control"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which web service API can use multiple data formats including JSON, XML, and YAML?",
      "o": [
       "REST",
       "SOAP",
       "XML-RPC",
       "JSON-RPC"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "What are two reasons that most RESTful APIs require a key in the request? (Choose two.)",
      "o": [
       "To authenticate the requesting source",
       "To encrypt the query message in the API request",
       "To gather information on the people using the API",
       "To specify the data format expected from the response",
       "To make sure that the query matches the service offered by the web application"
      ],
      "a": [
       0,
       2
      ]
     },
     {
      "q": "What is a difference between the XML and HTML data formats?",
      "o": [
       "XML formats data in hexadecimal whereas HTML formats data in binary.",
       "XML uses a self-descriptive data structure but HTML uses a standard document structure.",
       "XML requires indentation for each key/value pair whereas HTML does not require indentation.",
       "XML encloses data within a pair of tags whereas HTML uses a pair of quotation marks to enclose data."
      ],
      "a": [
       1
      ]
     },
     {
      "q": "A programmer is using Ansible as the configuration management tool. Which term is used to describe a set of instructions for execution?",
      "o": [
       "Pillar",
       "Manifest",
       "Playbook",
       "Cookbook"
      ],
      "a": [
       2
      ]
     },
     {
      "q": "Which term is used to describe a set of instructions for execution by the configuration management tool Chef?",
      "o": [
       "Pillar",
       "Manifest",
       "Playbook",
       "Cookbook"
      ],
      "a": [
       3
      ]
     },
     {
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
      ]
     },
     {
      "q": "Which function of the Cisco intent-based networking system (IBNS) enables network operators to express the expected networking behavior that will best support the business intent?",
      "o": [
       "Activation",
       "Translation",
       "Assurance",
       "ACL analysis"
      ],
      "a": [
       1
      ]
     },
     {
      "q": "Which types of APIs are suitable for the data communication between a travel website and a hotel chain inquiring about room availability data?",
      "o": [
       "Open APIs",
       "Public APIs",
       "Internal APIs",
       "Partner APIs"
      ],
      "a": [
       3
      ]
     },
     {
      "q": "Which characters are used to enclose a JSON key?",
      "o": [
       "Quotation marks",
       "Commas",
       "Square brackets",
       "Colons"
      ],
      "a": [
       0
      ]
     },
     {
      "q": "Which character is used to separate JSON key/value pairs?",
      "o": [
       "(comma) ,",
       "(semi colon) ;",
       "(dash) -",
       "(forward slash) /"
      ],
      "a": [
       0
      ]
     }
    ]
   }
  ]
 }
];
