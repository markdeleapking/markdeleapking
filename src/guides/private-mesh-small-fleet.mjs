// Guide. Voice: content/voice.md. Facts: src/work.mjs (verg-console, running-the-fleet) and ~/Projects/verg (mesh plan, agent).
export default {
  slug: 'private-mesh-small-fleet',
  order: 1,
  title: 'How to keep a small VM fleet on one private network',
  short: 'How to put a small VM fleet on a private network',
  question: 'How do you keep a small fleet of servers connected privately without depending on public addresses?',
  description: 'How VergMesh joins a few Linux servers and a laptop in one WireGuard mesh: one plan, an MTU that fits the worst path, and checks for quiet failures.',
  published: '2026-12-07',
  tag: 'Networking',
  summary: `A handful of Linux servers in more than one country and a laptop can share one private WireGuard network, so admin access and internal traffic never depend on public addresses. The tunnels are the easy part. What keeps the network dependable is a plan held in one place, an agent on every machine that applies it, a tunnel MTU that fits the worst path you have, and checks that notice when the network looks healthy and isn't.`,
  takeaways: [
    `Keep the network's plan in one place and let an agent on each machine fetch and apply it. Nobody edits tunnels by hand.`,
    `Let machines behind NAT dial out, and let peers dial the address a device last connected from.`,
    `Set the tunnel MTU for the worst uplink you have. The common default of 1420 assumes a clean path and fails silently when it isn't.`,
    `Check routing rules and real traffic every cycle. Fresh handshakes don't prove packets are getting through.`,
    `Test the plan against a real kernel. Unit tests can't show that a plan, a shell script and the kernel agree.`,
  ],
  sections: [
    {
      h: 'Why put a small fleet on a private network',
      blocks: [
        { p: `CloudVerg runs more than a dozen live products on a handful of Linux servers. I'm the one on call. When a database, an admin page or a deploy step is reachable only from a public address, every one of those becomes something to defend and something that breaks when an address changes.` },
        { p: `So the servers and my laptop are joined in one WireGuard mesh, run by VergMesh in the Verg console I built. Internal traffic and admin access use mesh addresses. Firewall rules allow the mesh explicitly, and VergShield, the policy part of VergMesh, decides who may talk to whom. New policies start in watch mode, so you see what they would block before they block it.` },
      ],
    },
    {
      h: 'Hold the plan in one place',
      blocks: [
        { p: `The console holds the plan for the whole network: which machines exist, their addresses, their keys and who peers with whom. An agent on every machine fetches its part of that plan and applies it. It configures the WireGuard tunnels, one firewall table and one routing table of its own, so it never fights other software for the same rules. Measurements and heartbeats flow back to the console.` },
        { p: `This matters more than it sounds. Hand-edited tunnel configs drift. One server gets a new peer and another doesn't, and you learn about it during an incident. With a plan and an agent, a change is made once and every machine picks it up on its next sync.` },
        { p: `Two details made the network usable from anywhere. Machines behind NAT dial out, so a laptop behind a home or office router still joins. And peers learned to dial the endpoint a device last connected from. Before that one change, a laptop behind NAT was invisible to the rest of the mesh. A new device can join with a link or a QR code, with its keys made in the browser.` },
      ],
    },
    {
      h: 'Pick an MTU that fits your worst path',
      blocks: [
        { p: `WireGuard's common default MTU of 1420 assumes a clean 1500-byte path. My laptop's uplink had a 1475-byte path. Every tunnel packet of 1388 bytes and up was dropped, with no error anywhere, and only in one direction. Small requests worked. Uploads crawled through retransmits.` },
        { p: `The quiet failure did real damage. People and scripts started routing around the mesh over public addresses, because the public path was faster, which defeats the reason for having a mesh.` },
        { p: `The fix was to set the network's MTU to 1380. The agents applied it on their next sync, with no admin rights needed on the laptop. After that the mesh was faster than the public path for the same uploads. VergMesh now defaults to 1380 for every network. One useful thing I learned on the way: a TCP receiver tells the sender the largest segment it will accept, so lowering the MTU on the server side caps what the laptop sends, even before the laptop changes.` },
      ],
    },
    {
      h: 'Watch for failures that look healthy',
      blocks: [
        { p: `One night a server lost the two policy routing rules that send mesh traffic into the tunnel. Its mesh interface, its address, its routes and its WireGuard handshakes all stayed healthy. Handshakes don't need those rules, so every dashboard was green. But every reply that server sent to a peer went out the default route and vanished. A private admin site hosted there timed out while every public site on the same machine worked.` },
        { p: `Three changes came out of it:` },
        { ul: [
          `The agent checks its routing rules every cycle and puts them back when they are missing or wrong. A doctor command names the fault in plain words.`,
          `The console flags a machine whose handshakes are fresh while every ping to it comes back lost.`,
          `Where audit logging already runs, the agent records every command that changes routes, firewall rules or tunnels, so the next deletion can be traced to the command and the login that made it.`,
        ] },
        { p: `The general lesson is to measure the thing you care about. I care that packets arrive. A handshake timestamp is a proxy for that, and proxies drift.` },
      ],
    },
    {
      h: 'Test against a real kernel',
      blocks: [
        { p: `A plan, a shell script and the Linux kernel have to agree, and unit tests can't show that. VergMesh has a kernel-level suite that builds machines out of network namespaces, forms real WireGuard tunnels, applies the firewall rules, passes traffic with iperf3 and checks more than fifty things, access policy included.` },
        { p: `New operating system releases get the same treatment. A newer Ubuntu release restricts where WireGuard may read its config. Running the agent on that release caught it before any server was upgraded, and the agent now stages its files in the allowed place.` },
      ],
    },
    {
      h: 'A short checklist',
      blocks: [
        { ol: [
          `One plan for the network, held in one place, applied by an agent on each machine.`,
          `The agent owns its own firewall and routing tables.`,
          `NAT-friendly joins: machines dial out, peers remember the last endpoint.`,
          `A tunnel MTU chosen for your worst uplink, tested with large packets in both directions.`,
          `Checks on routing rules and real traffic every cycle, with a clear message when they fail.`,
          `A kernel-level test run before each agent release and on each new OS release.`,
        ] },
        { p: `None of this needs a large team. It needs the network treated as a product with a plan, tests and monitoring, the way you would treat anything customers depend on.` },
      ],
    },
  ],
  related: [
    ['Case study: the Verg console', '/work/verg-console/'],
    ['Case study: keeping a dozen live products steady', '/work/running-the-fleet/'],
    ['How to run zero-downtime deploys on a handful of VMs', '/guides/zero-downtime-deploys-few-vms/'],
  ],
};
