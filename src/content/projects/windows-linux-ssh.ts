import type { Project } from "../../types/content";

export default {
  slug: "windows-linux-ssh",
  title: "Secure access from Windows to Linux",
  summary:
    "Connecting a Windows host to an Ubuntu virtual machine over SSH, using key authentication, PuTTY and file transfer.",
  category: "Home lab",
  type: "Personal home lab",
  status: "Completed",
  published: true,
  featured: true,
  tech: ["Windows", "Ubuntu", "SSH", "PuTTY", "Key authentication", "VirtualBox"],
  cover: { diagram: "windows-linux-ssh", alt: "Diagram of an SSH connection from Windows to Ubuntu" },
  objective:
    "Linux servers are usually managed remotely, and often from a Windows computer. I wanted to practise that properly: reaching an Ubuntu machine over an encrypted connection and proving who I am with a key instead of typing a password.",
  environment: [
    ["Host", "Windows"],
    ["Guest", "Ubuntu virtual machine"],
    ["Hypervisor", "Oracle VirtualBox"],
    ["Client", "PuTTY"],
    ["Protocol", "SSH"],
    ["Authentication", "SSH key pair"],
  ],
  architecture: {
    diagram: "windows-linux-ssh",
    alt: "A Windows host running PuTTY holds a private key and opens an encrypted SSH session to an Ubuntu virtual machine, which holds the matching public key. Files transfer through the same authenticated connection.",
    caption: "The private key stays on the Windows host. Ubuntu only ever holds the public half.",
  },
  steps: [
    { title: "Prepare the Ubuntu machine", detail: "Ran Ubuntu as a virtual machine in VirtualBox, reachable from the Windows host." },
    { title: "Connect with PuTTY", detail: "Opened an SSH session from Windows to the Ubuntu machine." },
    { title: "Set up key authentication", detail: "Used an SSH key pair to authenticate the connection." },
    { title: "Transfer files", detail: "Practised moving files between the two systems using the same SSH authentication." },
  ],
  results: [
    "A working SSH session from Windows to Ubuntu.",
    "Key-based authentication in use.",
    "Files transferred between the two systems over SSH.",
  ],
  lessons: [
    "The private key never leaves the client. Only the public key belongs on the server.",
    "One authenticated channel can serve both the terminal and file transfer.",
  ],
} satisfies Project;
