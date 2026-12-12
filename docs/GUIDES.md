# Project guides

## Mahoraga Wheel: Absolute Adaptation — v0.9.60

| Minecraft | Mod loader | Java target |
| --- | --- | --- |
| 1.21.1 | NeoForge | 21 |
| 1.20.1 | Forge | 17 |

Install the correct loader, download the matching JAR from the [official files page](https://www.curseforge.com/minecraft/mc-mods/mahoraga-wheel-absolute-adaptation/files/all), and place it in the profile's mods directory. For multiplayer, use compatible versions on client and server. Do not mix Forge and NeoForge builds.

### Controls

| Key | Function |
| --- | --- |
| F6 | Toggle adaptation HUD |
| Shift + F6 | Cycle extra entries |
| F7 | Open adaptation catalog |
| F10 | Toggle notices |

### Quick commands

| Command | Purpose |
| --- | --- |
| `/mwheel help` | Show commands |
| `/mwheel status` | Show adaptation status |
| `/mwheel admin config list` | List configuration settings |
| `/mwheel admin config wear unlimited` | Remove wheel usage time limit |
| `/mwheel admin config turns set 1` | Require one rotation for full adaptation |
| `/mwheel admin config turn_time set 3` | Set rotation interval to three seconds |
| `/mwheel admin config resetall` | Restore default configuration |

Admin commands require operator permission. Configuration changes affect the world; `self resetall` instead deletes the executing player's adaptation records. Back up worlds before changing settings or updating mods.

For the full command reference, see the [official project description](https://www.curseforge.com/minecraft/mc-mods/mahoraga-wheel-absolute-adaptation).

### Troubleshooting

Check the selected loader, game version, Java target and installed mod versions. Reproduce problems on a backup or clean test profile. Report the version and reproducible steps, with a short redacted error excerpt if needed.

## Levelist: SYSTEM

See the [official project description](https://www.curseforge.com/minecraft/mc-mods/levelist-system) and [release files](https://www.curseforge.com/minecraft/mc-mods/levelist-system/files/all) for supported versions and current instructions. Choose the file matching your Minecraft environment.

[Community support](../COMMUNITY.md)
