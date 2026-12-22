![Gennady Prigodsky · OneDeadMachine · Medical software and game development](assets/island.svg)

I’m **Gennady**, a software developer from Belarus working in healthcare IT. I’m building tools for medical imaging and hospital reporting. Outside work, I make multiplayer games and port old favourites to modern hardware.

I’m learning Greek and planning a move to Greece.

**[HeliosRad case study](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/blob/main/HeliosRad.md)** · [Play Amberwild](https://carnivorusmp.space/) · [Devlogs on YouTube](https://www.youtube.com/@onedeadmachine)

## Medical software

### [HeliosRad · Island Clinic](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/blob/main/HeliosRad.md)

I’m building a browser-based radiology workstation for small imaging centres that rely on remote readers. My focus is what happens when the connection fails during a review.

In a simulated shift, I cut the image feed for **90 seconds**. The current CT stayed on screen. When the connection returned, the viewer fetched only the missing images from the previous scan.

*Private prototype · Synthetic data only · Clinical validation pending*

`TypeScript` `React` `Node.js` `PostgreSQL` `DICOMweb` `HL7 FHIR`

### MODEL · Hospital statistics

I’m rebuilding a DOS reporting application as an offline desktop tool. The challenge is preserving the hospital’s calculation rules, importing historical DBF files and making conflicting records easy for staff to review.

`Python` `Qt` `SQLite`

## Games

**[Amberwild](https://carnivorusmp.space/)** is my co-op sandbox about beetles digging through a shared underground world. I build the Unity client and the Node.js server that keeps tunnels and buildings in sync across players.

I’m also rebuilding **Evolution: Code of Life** with Godot and .NET. My most personal project is **Battle Tanks Remastered**. My sister and I played the original growing up, and I wanted us to be able to play it again on modern Macs.

## Public code

| Project | What to look at | Built with |
| --- | --- | --- |
| [Battle Tanks Remastered](https://github.com/OneDeadMachine-Dev/btanks-remastered/blob/main/README.en.md) | Modern rendering and a WebAssembly port of a classic 2D game | C, SDL3, WebGL |
| [W-Fix](https://github.com/OneDeadMachine-Dev/W-FIX/blob/main/README.en.md) | Portable diagnostics and repair for Windows printers | C#, .NET, WPF |
| [ADloader](https://github.com/OneDeadMachine-Dev/ADloader/blob/master/README.en.md) | Preflight checks and logging for joining PCs to Active Directory | C#, .NET, WPF |
| [RTXDarwin](https://github.com/OneDeadMachine-Dev/RTXDarwin) | Experimental GPU hardware detection on macOS | Python, C |

I’d love to hear from teams working on **medical imaging, hospital software or legacy system migration**.
