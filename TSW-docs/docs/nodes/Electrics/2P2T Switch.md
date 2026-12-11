---
id: electrical-switch
title: 2P2T Electrical Switch
sidebar_position: 2
description: SimuGraph node that switches an electrical connection between states.
tags: [node, electrics]
---

# Electrical Switch

<NodeSummary context="TS2" category="Electrics" contextColor="orange">
Switches an electrical connection between multiple states.

This node dynamically routes power between its primary, secondary, and tertiary pins based on external signal inputs, either from an Unreal Blueprint or via an exposed input pin.
</NodeSummary>

<div className="h-node-img">

![Electrical Switch node in SimuGraph](./2P2T_Switch.png)

</div>

## Overview

- Routes power between two different sub-circuits based on a dynamic logic condition.
- Creates a physical-style toggle switch for simulation control panels.
- Safely isolates a circuit by switching the connection to an open/unused terminal.

Related: [Voltage Source](./Voltage_source.md) — typical power source feeding this switch.

## Details Options

Static properties, set in the Unreal Engine **Details** panel.

### TS2 Electrics

<Parm name="Current State" id="CurrentState" type="enum" def="Primary to Secondary">
The switch position at the start of the simulation. This determines the initial electrical routing before any control signals evaluate.
</Parm>

<Parm name="Target State" id="TargetState" type="enum" def="Primary to Secondary">
The switch position the node is moving towards.
</Parm>

### Presets

<Parm name="Preset Configurations" type="array" def="Empty">
Array of preset switch configurations to quickly swap between predefined routing setups.
</Parm>

### Default

<Parm name="Name" id="NodeName" type="string" def="ElectricalSwitch">
Unique identifier for this node instance. Used when targeting this specific switch from external controllers.
</Parm>

<Parm name="Flip Simulation Pin Sides" id="FlipPins" type="bool" def="false">
Flips the side the pins are drawn on in the graph interface. This is purely visual and does not affect the simulation logic.
</Parm>

## Pins

The physical connection points on the node.

<NodeInput name="Primary A / B" type="Electrical">
The main power source connections. Voltage entering here is routed to either the Secondary or Tertiary pins depending on the `TargetState`.
</NodeInput>

<NodeInput name="Secondary A / B" type="Electrical">
The default output connection route when the switch is in its resting state (Primary to Secondary).
</NodeInput>

<NodeInput name="Tertiary A / B" type="Electrical">
The secondary output connection route, active when the switch state is flipped.
</NodeInput>

### Pin Variables

Each pin group (Primary, Secondary, Tertiary) exposes the following identical simulation variables.

<Parm name="Potential_V" type="float" tags={['Watch', 'Output']}>
Current electrical potential at the pin measured in Volts.
</Parm>

<Parm name="PotentialDC_V" type="float" tags={['Watch', 'Output']}>
DC potential at the pin measured in Volts.
</Parm>

<Parm name="DBG_NANodeID" type="int" tags={['Watch', 'Output']}>
Internal node identification number.
</Parm>

<Parm name="DBG_CircuitID" type="int" tags={['Watch', 'Output']}>
Internal circuit identification number.
</Parm>

:::tip
`DBG_*` variables are strictly for troubleshooting and graph debugging. Do not use them to drive logic.
:::

## Node Variables

Variables exposed in the **Parameters** window that control or report the overall state of the node.

### Control & Inputs

<Parm name="TargetState" type="enum" tags={['Watch', 'Input', 'Output']}>
The switch position to move to. Drive this parameter with a logic signal to automate the switch operation dynamically.
</Parm>

### Readouts

<Parm name="CurrentState" type="enum" tags={['Watch', 'Output']}>
The current active routing position of the switch.
</Parm>

## See also

- [Voltage Source](./Voltage_source.md) — typical power source feeding this switch.
- [Inverter](./Inverter.md) — downstream load driven through the switched route.