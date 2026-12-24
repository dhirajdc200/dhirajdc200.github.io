import type { Project } from "../../types/content";

export default {
  slug: "active-directory-home-lab",
  title: "Active Directory home lab",
  summary:
    "A small Windows domain I built from an empty virtual machine: Server 2025 Core, Active Directory, DNS and a Windows 10 client on an isolated network.",
  category: "Home lab",
  type: "Personal home lab",
  status: "Ongoing",
  period: "2026",
  published: true,
  featured: true,
  tech: ["Oracle VirtualBox", "Windows Server 2025 Core", "Windows 10 Pro", "AD DS", "DNS", "PowerShell", "IPv4"],
  cover: { diagram: "active-directory-lab", alt: "Network diagram of the Active Directory home lab" },
  objective:
    "Many help desk tickets, such as \"I can't sign in\" or \"I can't reach the server\", come back to Active Directory, DNS or basic IP settings. I wanted to understand what sits behind those tickets, so I set out to build a working domain from scratch, on Server Core with no desktop to click through.",
  role: [
    "Planned and built the whole environment on my own.",
    "Installed and configured both operating systems.",
    "Diagnosed the virtualization and networking faults that came up along the way.",
  ],
  environment: [
    ["Hypervisor", "Oracle VirtualBox"],
    ["Server", "Windows Server 2025 Core"],
    ["Hostname", "DC01"],
    ["Roles", "AD DS, DNS"],
    ["Domain", "dhirajlab.local"],
    ["Server address", "192.168.10.10 (static)"],
    ["Client", "Windows 10 Pro"],
    ["Network", "Isolated VirtualBox internal network"],
  ],
  architecture: {
    diagram: "active-directory-lab",
    alt: "A VirtualBox host contains a Windows 10 Pro client and a Windows Server 2025 Core domain controller named DC01 at 192.168.10.10, joined by an isolated internal network. DC01 runs Active Directory Domain Services and DNS for the domain dhirajlab.local.",
    caption: "Both machines sit on a private network inside VirtualBox, with no route to the internet or my home network.",
  },
  steps: [
    { title: "Create the virtual machines", detail: "Set up two machines in VirtualBox: Windows Server 2025 Core for the server and Windows 10 Pro for the client." },
    { title: "Configure Server Core", detail: "Installed the server without a graphical desktop and configured it from the command line." },
    { title: "Isolate the network", detail: "Connected both machines to a VirtualBox internal network so they can reach each other and nothing else." },
    { title: "Set a static address and DNS", detail: "Gave the server 192.168.10.10. Clients find a domain controller through DNS, so its address must not change." },
    { title: "Install AD DS and create the forest", detail: "Added Active Directory Domain Services and created the dhirajlab.local forest, with DC01 as its domain controller." },
    { title: "Create user accounts", detail: "Added user accounts to the new domain." },
    { title: "Validate the build", detail: "Used PowerShell to check the domain configuration, then ipconfig and ping to confirm the two machines could communicate." },
  ],
  challenges: [
    {
      title: "The server VM would not start",
      problem: "The Windows Server machine aborted on launch with the VirtualBox error VERR_PDM_USB_NAME_CLASH.",
      action: "Read the error as a USB problem, checked the machine's USB configuration, disabled USB support and cleaned up the VM settings.",
      result: "The machine started and I carried on with the Windows Server installation.",
    },
    {
      title: "Extension Pack and USB configuration",
      problem: "Related problems followed with the VirtualBox Extension Pack and its USB settings.",
      action: "Worked through the VirtualBox settings and the installation itself.",
      result: "The configuration problems were resolved and the build continued.",
    },
    {
      title: "Getting client and server to talk",
      problem: "The Windows 10 client and the domain controller needed to communicate over the lab network.",
      action: "Configured static addressing on the server and the virtual network on the client, then tested with ping.",
      result: "Communication between the two machines was established and confirmed.",
    },
  ],
  results: [
    "A working single-domain forest, dhirajlab.local, with DC01 as its domain controller.",
    "DNS running on the domain controller at a fixed address.",
    "User accounts created in Active Directory.",
    "Connectivity between client and server confirmed with ping and ipconfig.",
  ],
  lessons: [
    "AD DS and DNS depend on each other. If DNS is wrong, the domain looks broken.",
    "A domain controller needs a static address, because everything else has to find it.",
    "Troubleshoot a network in order: IP settings, adapter and virtual network, DNS, then connectivity. It beats guessing.",
  ],
  future: [
    "Join the Windows 10 client to the domain",
    "Organizational Units",
    "Group Policy",
    "Role-based access and permissions",
    "Remote Desktop configuration",
    "Account lockout and enterprise troubleshooting scenarios",
  ],
} satisfies Project;
