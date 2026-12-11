---
id: electrical-switch
title: Electrical Switch
sidebar_position: 2
description: SimuGraph node that switches an electrical connection between states.
---

# Electrical Switch

:::info Node summary
**Category:** Electrics (TS2) · **Pins:** 6 (Primary, Secondary and Tertiary, each with A and B) · **Default state:** Primary to Secondary
:::

TODO: one or two sentences on what the switch does and when to use it.

![Electrical Switch node in SimuGraph](./2P2T_Switch.png)

---

## Details

Static properties, set in the Unreal Engine **Details** panel.

### TS2 Electrics

| Property | Description | Default |
|---|---|---|
| **Current State** | The switch position at the start of the simulation. | `Primary to Secondary` |
| **Target State** | The switch position the node is moving towards. | `Primary to Secondary` |

TODO: list the available states (open the dropdown in the editor).

### Presets

| Property | Description | Default |
|---|---|---|
| **Preset Configurations** | Array of preset switch configurations. | Empty (0 elements) |

TODO: describe what a preset contains and how it is used.

### Default

| Property | Description | Default |
|---|---|---|
| **Name** | Unique identifier for this node instance. | `ElectricalSwitch` |
| **Flip Simulation Pin Sides** | Flips the side the pins are drawn on in the graph. | `false` |

---

## Pins

| Pin | Type | Description |
|---|---|---|
| **Primary A / B** | Electrical | TODO |
| **Secondary A / B** | Electrical | TODO |
| **Tertiary A / B** | Electrical | TODO |

---

## Simulation Parameters

Variables exposed in the **Parameters** window. The columns show which options each parameter supports:
✅ = available, — = not available.

- **Watch:** the value can be monitored while the simulation runs.
- **Input:** the value can be driven from another node or signal.
- **Output:** the value can be exposed to other nodes or signals.

### Node variables

| Name | Description | Watch | Input | Output |
|---|---|:-:|:-:|:-:|
| `CurrentState` | The current switch position. | ✅ | — | ✅ |
| `TargetState` | The switch position to move to. Set this to operate the switch. | ✅ | ✅ | ✅ |

### Pin variables

Each pin group (Primary A, Primary B, Secondary A, Secondary B, Tertiary A, Tertiary B) exposes the same set of variables.

| Name | Description | Watch | Input | Output |
|---|---|:-:|:-:|:-:|
| `Potential_V` | Electrical potential at the pin (V). | ✅ | — | ✅ |
| `PotentialDC_V` | DC potential at the pin (V). | ✅ | — | ✅ |
| `DBG_NANodeID` | Debug: internal node ID. | ✅ | — | ✅ |
| `DBG_CircuitID` | Debug: internal circuit ID. | ✅ | — | ✅ |

:::tip
The `DBG_*` variables are for troubleshooting only.
:::

---

## See also

- [Voltage Source](./voltage-source.md)