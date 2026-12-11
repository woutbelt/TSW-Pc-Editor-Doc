---
id: voltage-source
title: Voltage Source
sidebar_position: 1
description: SimuGraph node that provides an electrical supply voltage to a circuit.
---

# Voltage Source

:::info Node summary
**Category:** Electrics (TS2) · **Pins:** 2 (A, B) · **Default supply:** 0 V
:::

Provides an electrical supply voltage to a connected SimuGraph circuit. It acts as the baseline power provider for a simulation graph.

![Voltage Source node in SimuGraph](./Voltage_source.png)

---

## Details

Static properties, set in the Unreal Engine **Details** panel.

### TS2 Electrics

| Property | Description | Default |
|---|---|---|
| **Supply Voltage** | Baseline electrical voltage supplied by this node. | `0` |

### Default

| Property | Description | Default |
|---|---|---|
| **Name** | Unique identifier for this node instance. | `VoltageSource` |
| **Flip Simulation Pin Sides** | Flips the side the pins are drawn on in the graph. | `false` |

---

## Pins

| Pin | Type | Description |
|---|---|---|
| **A** | Electrical | Primary connection terminal. |
| **B** | Electrical | Secondary connection terminal. |

---

## Simulation Parameters


Variables exposed in the **Parameters** window. The columns show which options each parameter supports:
✅ = available, — = not available.

### Node variables

| Name | Description | Watch | Input | Output |
|---|---|:-:|:-:|:-:|
| `SupplyVoltage` | Target voltage level supplied by the node. | ✅ | ✅ | ✅ |
| `OutCurrent_A` | Output current (A). | ✅ | — | ✅ |
| `OutVoltage_V` | Output voltage (V). | ✅ | — | ✅ |
| `OutCurrentDC_A` | Output DC current (A). | ✅ | — | ✅ |
| `OutVoltageDC_V` | Output DC voltage (V). | ✅ | — | ✅ |
| `OutPower_KW` | Output power (kW). | ✅ | — | ✅ |
| `OutReactivePower_KW` | Output reactive power (kW). | ✅ | — | ✅ |

### Pin variables (A and B)

Pins **A** and **B** each expose the same set of variables.

| Name | Description | Watch | Input | Output |
|---|---|:-:|:-:|:-:|
| `Potential_V` | Electrical potential at the pin (V). | ✅ | — | ✅ |
| `PotentialDC_V` | DC potential at the pin (V). | ✅ | — | ✅ |
| `DBG_NANodeID` | Debug: internal node ID. | ✅ | — | ✅ |
| `DBG_CircuitID` | Debug: internal circuit ID. | ✅ | — | ✅ |

---

## See also

- [Other node](./other-node.md)