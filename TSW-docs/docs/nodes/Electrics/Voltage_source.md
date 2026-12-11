---
id: voltage-source
title: Voltage Source
sidebar_position: 1
description: SimuGraph node that provides an electrical supply voltage to a circuit.
tags: [node, electrics]
---

# Voltage Source

<NodeSummary context="TS2" category="Electrics" contextColor="orange">
Provides an electrical supply voltage to a connected SimuGraph circuit. It acts as the baseline power provider for a simulation graph.
</NodeSummary>

<div className="h-node-img">

![Voltage Source node in SimuGraph](./Voltage_source.png)

</div>

## Overview

- Supplies the baseline voltage for an electrical simulation graph.
- Typically the starting point of a power chain: Voltage Source → [Inverter](./Inverter.md) → motors/loads.
- All downstream electrical variables (current, power, potential) derive from this source.

## Details Options

Static properties, set in the Unreal Engine **Details** panel.

### TS2 Electrics

<Parm name="Supply Voltage" type="float" def="0">
Baseline electrical voltage supplied by this node (V).
</Parm>

### Default

<Parm name="Name" id="NodeName" type="string" def="VoltageSource">
Unique identifier for this node instance.
</Parm>

<Parm name="Flip Simulation Pin Sides" id="FlipPins" type="bool" def="false">
Flips the side the pins are drawn on in the graph. Purely visual — does not affect simulation logic.
</Parm>

## Pins

<NodeInput name="A" type="Electrical">
Primary connection terminal.
</NodeInput>

<NodeInput name="B" type="Electrical">
Secondary connection terminal.
</NodeInput>

### Pin Variables

Pins **A** and **B** each expose the same set of variables.

<Parm name="Potential_V" type="float" tags={['Watch', 'Output']}>
Electrical potential at the pin (V).
</Parm>

<Parm name="PotentialDC_V" type="float" tags={['Watch', 'Output']}>
DC potential at the pin (V).
</Parm>

<Parm name="DBG_NANodeID" type="int" tags={['Watch', 'Output']}>
Debug: internal node ID.
</Parm>

<Parm name="DBG_CircuitID" type="int" tags={['Watch', 'Output']}>
Debug: internal circuit ID.
</Parm>

:::tip
`DBG_*` variables are for troubleshooting and graph debugging only — do not drive logic with them.
:::

## Node Variables

Variables exposed in the **Parameters** window. Tags indicate whether a variable can be **Watched** (monitored during simulation), driven as an **Input**, or exposed as an **Output**.

### Control & Inputs

<Parm name="SupplyVoltage" type="float" tags={['Watch', 'Input', 'Output']}>
Target voltage level supplied by the node.
</Parm>

### Readouts

<Parm name="OutCurrent_A" type="float" tags={['Watch', 'Output']}>
Output current (A).
</Parm>

<Parm name="OutVoltage_V" type="float" tags={['Watch', 'Output']}>
Output voltage (V).
</Parm>

<Parm name="OutCurrentDC_A" type="float" tags={['Watch', 'Output']}>
Output DC current (A).
</Parm>

<Parm name="OutVoltageDC_V" type="float" tags={['Watch', 'Output']}>
Output DC voltage (V).
</Parm>

<Parm name="OutPower_KW" type="float" tags={['Watch', 'Output']}>
Output power (kW).
</Parm>

<Parm name="OutReactivePower_KW" type="float" tags={['Watch', 'Output']}>
Output reactive power (kVAr).
</Parm>

## See also

- [Inverter](./Inverter.md) — converts this supply for motor control.