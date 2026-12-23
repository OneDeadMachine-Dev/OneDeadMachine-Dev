**English** · [Ελληνικά](el.md) · [Русский](ru.md)  |  [GitHub](https://github.com/OneDeadMachine-Dev)  |  [onedeadmachine@gmail.com](mailto:onedeadmachine@gmail.com)

# Gennady Prigodsky · Software developer

I’ve spent five years in hospital IT, starting as an information security technician. I’ve also administered Linux and Windows systems. I build software for medical imaging and hospital reporting.

I’m based in Belarus, learning Greek and planning a move to Greece. Outside healthcare, I build multiplayer games.

[HeliosRad](#heliosrad) · [MODEL](#model) · [Amberwild](#amberwild) · [Evolution](#evolution-code-of-life)

[![Pixel art of a developer’s desk overlooking the Aegean](../assets/workspace.png)](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/)

## HeliosRad

**[Try HeliosRad Lab](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/heliosrad-lab/?lang=en)** · [Source and tests](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/tree/main/docs/heliosrad-lab)

Interrupt a synthetic DICOM transfer and see which images the viewer requests again.

**Medical imaging · Prototype** · `TypeScript` `React` `Node.js` `PostgreSQL` `DICOMweb` `FHIR`

> Engineering prototype using synthetic data. Clinical validation is pending. Do not use for diagnosis or patient care.

[Case study on GitHub](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/blob/main/HeliosRad.md)

![Two synthetic CT studies side by side in HeliosRad](../docs/img/helios.png)

*Synthetic CT comparison in the Greek interface.*

### A scan disappears mid-review

I designed HeliosRad around a small imaging centre on a Greek island. A technologist sends the images to a remote radiologist. What should the doctor see if the connection fails while loading a previous scan?

### What I changed

An earlier version cleared the whole viewer if one download failed. I separated the loading state of each series. Verified images stay visible, incomplete series carry a warning and finalising a report stays blocked until the required images arrive. Changing users clears the image cache.

### A 90-second outage

I built a shift simulator using synthetic DICOM studies and a mock hospital system. During an accelerated eight-hour scenario, I interrupted image delivery for 90 real seconds. The current CT stayed on screen. All 88 objects requested on retry belonged to the earlier study.

### Who takes responsibility?

A handover stays pending until the next radiologist accepts it. For a critical finding, the workstation also tracks who received the call and whether the key information was read back. An HL7 acknowledgement alone leaves that task open.

## MODEL

**Legacy migration · Test version** · `Python` `Qt` `SQLite` `DBF`

> Test version. Acceptance by the statistics team is pending.

[Ask about MODEL](mailto:onedeadmachine@gmail.com?subject=MODEL)

### Reading the old system

I reverse-engineered the business rules of a hospital statistics program built for DOS. Staff needed to move years of departmental reports to a new offline application while keeping the original calculations and the ability to explain each result.

### Preserving the record

I built a Python and Qt desktop application with a local SQLite database. It reads legacy DBF files encoded in CP866, preserves the originals and shows conflicts for review. Opening or printing an archived result leaves the stored value unchanged.

### A migration check

Suppose a department’s archived score is 82 and a new calculation gives 83. I want the reviewer to see both values, check the rounding rule and look for a manual adjustment. MODEL keeps manual and automatic scores separate and records changes in an audit log. The numbers here are fictional.

## Amberwild

**Co-op sandbox** · `Unity` `C#` `TypeScript` `Node.js` `Socket.IO` `PostgreSQL`

> The game and community pages are in Russian.

[Play Amberwild](https://carnivorusmp.space/) · [VK community](https://vk.ru/amberwild)

![The Amberwild menu over a beetle colony with glowing resin pipes](../docs/img/amber-menu.webp)

*Amberwild · Closed test 0.11.16* · [Screenshots](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/amberwild.html#screenshots)

### A world the players can change

In Amberwild, players dig tunnels, gather amber resin and build a colony together. A tunnel dug by one player becomes a path for everyone else.

### Keeping the colony in sync

I build the Unity client in C# and the authoritative multiplayer server in TypeScript on Node.js. The server checks whether the player can reach a tile and applies changes to the shared world. Command identifiers prevent a retried action from granting the same reward twice.

## Evolution: Code of Life

**Multiplayer survival** · `Godot` `.NET` `WebSocket` `PostgreSQL`

> The game and community pages are in Russian.

[Game website](https://evolution-game.ru/) · [Play on VK](https://vk.ru/app54640687) · [VK community](https://vk.ru/code_of_life_game)

![Organisms swimming between rock ledges in the Lake of Life](../docs/img/evo-living-lake.webp)

*Godot client · Local test session* · [Screenshots](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/evolution.html#screenshots)

### From a single cell

Players start as microbes in a shared lake. They gather resources, grow organs and adapt to other organisms. I’m rebuilding a multiplayer game that people remember from the Flash era.

### Making the rules consistent

I work on the Godot client and a .NET server. The server resolves combat and stores character progress in PostgreSQL. Players can use a linked account to return to the same character from the web or VK.

## Public code

**[Battle Tanks Remastered](https://github.com/OneDeadMachine-Dev/btanks-remastered)** · A game my sister and I grew up playing, ported to modern Macs and the browser with SDL3 and WebAssembly.

**[W-Fix](https://github.com/OneDeadMachine-Dev/W-FIX)** · A portable C# and WPF utility for diagnosing Windows printer failures and repairing print queues.

**[ADloader](https://github.com/OneDeadMachine-Dev/ADloader)** · A Windows tool that checks prerequisites and logs each step when a PC joins an Active Directory domain.

## Get in touch

[onedeadmachine@gmail.com](mailto:onedeadmachine@gmail.com)

[GitHub](https://github.com/OneDeadMachine-Dev) · [YouTube](https://www.youtube.com/@onedeadmachine)

<details>
<summary>Personal profiles</summary>

[Facebook](https://www.facebook.com/gena.prigodskij) · [VK](https://vk.ru/onedeadmachine) · [Instagram](https://www.instagram.com/lath.aris/)

</details>
