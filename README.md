[![Gennady Prigodsky · OneDeadMachine · Medical software and game development](assets/workspace.png)](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/)

I’m **Gennady Prigodsky**, a software developer based in Belarus. I’ve spent **five years in hospital IT**. I started as an information security technician and have also administered Linux and Windows systems.

I build software for medical imaging and hospital reporting. Outside work, I make multiplayer games and port old favourites to modern hardware. I’m learning Greek and planning a move to Greece.

**[Portfolio](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/)** · **[Ελληνικά](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/index-el.html)** · **[Русский](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/index-ru.html)** · [Email me](mailto:onedeadmachine@gmail.com) · [Play Amberwild](https://carnivorusmp.space/) · [Play Evolution](https://evolution-game.ru/)

## Medical software

### [HeliosRad · Island Clinic](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/blob/main/HeliosRad.md)

I’m building a browser-based radiology workstation for small imaging centres that rely on remote readers. My focus is what happens when the connection fails during a review.

In a simulated shift, I cut the image feed for **90 seconds**. The current CT stayed on screen. When the connection returned, the viewer fetched only the missing images from the previous scan.

*Private prototype · Synthetic data only · Clinical validation pending*

`TypeScript` `React` `Node.js` `PostgreSQL` `DICOMweb` `HL7 FHIR`

### [HeliosRad Lab](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/heliosrad-lab/) · Public demo

Interrupt a synthetic DICOM transfer or flip a bit in one image. Watch the viewer keep verified frames on screen and request only the missing ones.

**[Run the demo](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/heliosrad-lab/)** · [Source and tests](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/tree/main/docs/heliosrad-lab) · [Generate the sample series](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/blob/main/docs/heliosrad-lab/generate.py)

### [MODEL · Hospital statistics](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/blob/main/portfolio/README.md#model)

I reverse-engineered the calculation rules of a DOS reporting program to build an offline desktop replacement. MODEL imports historical DBF files and lets staff review conflicting records while preserving the original values.

*Test version · Awaiting review by the statistics team*

`Python` `Qt` `SQLite`

## Games

### Amberwild

In this co-op sandbox, you play as a beetle digging tunnels and building a colony with other players. I build the Unity client in C# and the multiplayer server in TypeScript on Node.js. Socket.IO keeps players in sync and PostgreSQL stores colony progress.

`Unity` `C#` `TypeScript` `Node.js` `Socket.IO` `PostgreSQL`

**[Play in browser](https://carnivorusmp.space/)** · [Screenshots](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/amberwild.html#screenshots) · [VK community](https://vk.ru/amberwild)

### Evolution: Code of Life

You start as a microbe, grow new organs and fight for survival in a shared lake. I’m rebuilding the game with a Godot client and a .NET server that handles combat and saves each creature’s progress.

**[Play in browser](https://evolution-game.ru/account.html)** · [Play on VK](https://vk.ru/app54640687) · [Screenshots](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/evolution.html#screenshots) · [VK community & FAQ](https://vk.ru/code_of_life_game)

### Battle Tanks Remastered

My sister and I grew up playing the original Battle Tanks. I wanted us to be able to play it again, so I ported it to Apple Silicon and the browser.

## Public code

| Project | What to look at | Built with |
| --- | --- | --- |
| [HeliosRad Lab](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/tree/main/docs/heliosrad-lab) | SHA-256 checks and retries for synthetic DICOM images | JavaScript, Python, pydicom |
| [Battle Tanks Remastered](https://github.com/OneDeadMachine-Dev/btanks-remastered/blob/main/README.en.md) | Modern rendering and a WebAssembly port of a classic 2D game | C, SDL3, WebGL |
| [W-Fix](https://github.com/OneDeadMachine-Dev/W-FIX/blob/main/README.en.md) | Portable diagnostics and repair for Windows printers | C#, .NET, WPF |
| [ADloader](https://github.com/OneDeadMachine-Dev/ADloader/blob/master/README.en.md) | Preflight checks and logging for joining PCs to Active Directory | C#, .NET, WPF |
| [RTXDarwin](https://github.com/OneDeadMachine-Dev/RTXDarwin) | Experimental GPU hardware detection on macOS | Python, C |

[Project notes on GitHub](portfolio/README.md) · [Ελληνικά](portfolio/el.md) · [Русский](portfolio/ru.md)

## Contact

I’d love to hear from teams working on **medical imaging, hospital software or legacy system migration**. The best way to reach me is **[onedeadmachine@gmail.com](mailto:onedeadmachine@gmail.com)**.

[YouTube](https://www.youtube.com/@onedeadmachine)

<details>
<summary>Personal profiles</summary>

[Facebook](https://www.facebook.com/gena.prigodskij) · [VK](https://vk.ru/onedeadmachine) · [Instagram](https://www.instagram.com/lath.aris/)

</details>
