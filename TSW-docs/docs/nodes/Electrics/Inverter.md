---
id: inverter
title: Inverter
sidebar_position: 3
description: SimuGraph node that acts as a power inverter, converting DC to AC and driving rotor frequencies based on a V/F pattern.
tags: [node, electrics]
---

# Inverter

<NodeSummary context="TS2" category="Electrics" contextColor="orange">
Converts electrical power (typically DC to AC) and manages variable frequency output for motor control.

This node utilizes a Voltage/Frequency (V/F) pattern to determine output characteristics based on rotor frequency and power inputs.
</NodeSummary>

<div className="h-node-img">

![Inverter node in SimuGraph](./Inverter.png)

</div>

## Overview

- Driving AC traction motors from a DC power link or battery source.
- Managing power conversion for trains or heavy machinery using V/F control curves.
- Handling multi-axle or multi-rotor systems (supports up to 4 distinct rotor frequency inputs).

Related: [Voltage Source](./Voltage_source.md) — typical supply feeding this node. Concept background: [Understanding the V/F Pattern](../../Concepts/vf-pattern.md).

## Details Options

Static properties, set in the Unreal Engine **Details** panel.

### Inverter

<Parm name="VRatio" id="VRatio" type="float" def="0.6752">
The voltage ratio applied by the inverter during power conversion.
</Parm>

<Parm name="Max Frequency" id="MaxFrequency" type="float" def="0.0">
The maximum allowable frequency output of the inverter.
</Parm>

<Parm name="Power Input" id="PowerInput" type="float" def="0.0">
Baseline power input setting for the inverter.
</Parm>

<Parm name="Reverse" id="Reverse" type="bool" def="false">
Inverts the phase sequence or direction of the output when enabled.
</Parm>

### VFPattern

<Parm name="VFPattern" type="Curve">
An internal multi-channel multi-channel curve editor mapping Voltage to Frequency relationships. See [Understanding the V/F Pattern](./understanding-the-vf-pattern.md).
</Parm>

<Parm name="External Curve" type="Curve Asset" def="None">
Allows overriding the internal VFPattern with a pre-authored external curve asset.
</Parm>

### Presets

<Parm name="Preset Configurations" type="array" def="Empty">
Array of preset configurations to quickly apply predefined inverter tuning.
</Parm>

### Default

<Parm name="Name" id="NodeName" type="string" def="Inverter_1">
Unique identifier for this node instance. Used when targeting this inverter from external controllers.
</Parm>

<Parm name="Flip Simulation Pin Sides" id="FlipPins" type="bool" def="false">
Flips the side the pins are drawn on in the graph interface. This is purely visual and does not affect the simulation logic.
</Parm>

## Pins

The physical electrical connection points on the node.

<NodeInput name="A1 / A2" type="Electrical">
Primary connection terminals. Typically used for the DC link or primary power feed.
</NodeInput>

<NodeInput name="B1 / B2" type="Electrical">
Secondary connection terminals. Typically used for the converted AC output connection.
</NodeInput>

### Pin Variables

Each pin group (A1, A2, B1, B2) exposes the following identical simulation variables.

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
This variable is strictly for troubleshooting and graph debugging. It should not be used to drive logic.
:::

## Node Variables

Variables exposed in the **Parameters** window that control or report the overall state of the node.

### Control & Inputs

<Parm name="PowerInput" type="float" tags={['Watch', 'Input', 'Output']}>
Dynamic target power input for the inverter.
</Parm>

<Parm name="Reverse" type="bool" tags={['Watch', 'Input', 'Output']}>
Dynamic toggle to reverse the drive direction.
</Parm>

<Parm name="RotorFrequency (1-4)" type="float" tags={['Watch', 'Input', 'Output']}>
Current frequency of the connected rotors. The node supports up to four distinct rotor frequency inputs (`RotorFrequency`, `RotorFrequency2`, `RotorFrequency3`, `RotorFrequency4`).
</Parm>

### Readouts

<Parm name="VRatio" type="float" tags={['Watch', 'Output']}>
Current active voltage ratio.
</Parm>

<Parm name="MaxFrequency" type="float" tags={['Watch', 'Output']}>
Current active maximum frequency limit.
</Parm>

<Parm name="InCurrent_A" type="float" tags={['Watch', 'Output']}>
Measured input alternating current (Amps).
</Parm>

<Parm name="InVoltage_V" type="float" tags={['Watch', 'Output']}>
Measured input voltage (Volts).
</Parm>

<Parm name="InCurrentDC_A" type="float" tags={['Watch', 'Output']}>
Measured input direct current (Amps).
</Parm>

<Parm name="InVoltageDC_V" type="float" tags={['Watch', 'Output']}>
Measured input DC voltage (Volts).
</Parm>

<Parm name="InPower_KW" type="float" tags={['Watch', 'Output']}>
Total active power consumption (Kilowatts).
</Parm>

<Parm name="InReactivePower_KW" type="float" tags={['Watch', 'Output']}>
Total reactive power (Kilowatts).
</Parm>

<Parm name="Frequency" type="float" tags={['Watch', 'Output']}>
Current output electrical frequency of the inverter.
</Parm>

<Parm name="AverageRotorFrequency" type="float" tags={['Watch', 'Output']}>
The calculated average frequency across all connected rotor inputs.
</Parm>

## See also

- [Voltage Source](./Voltage_source.md) — typical supply feeding this node.
- [Electrical Switch](./2P2T%20Switch.md) — routes this node's output between loads.
- [Understanding the V/F Pattern](../../Concepts/vf-pattern.md) — curve editor deep dive.