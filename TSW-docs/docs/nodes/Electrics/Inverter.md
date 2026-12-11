---
id: inverter
title: Inverter
sidebar_position: 3
description: SimuGraph node that acts as a power inverter, converting DC to AC and driving rotor frequencies based on a V/F pattern.
---

# Inverter

<NodeSummary context="TS2" category="Electrics" contextColor="orange">
  Converts electrical power (typically DC to AC) and manages variable frequency output for motor control.
  
  This node utilizes a Voltage/Frequency (V/F) pattern to determine output characteristics based on rotor frequency and power inputs.
</NodeSummary>

<div className="h-node-img">

![Inverter node in SimuGraph](./Inverter.png)

</div>

## Common Use Cases

- Driving AC traction motors from a DC power link or battery source.
- Managing power conversion for trains or heavy machinery using V/F control curves.
- Handling multi-axle or multi-rotor systems (supports up to 4 distinct rotor frequency inputs).

---

## Parameters

Static properties, set in the Unreal Engine **Details** panel.

### Inverter

<Parm name="VRatio" id="VRatio" type="float" def="0.6752">
  The voltage ratio applied by the inverter during power conversion[cite: 1].
</Parm>

<Parm name="Max Frequency" id="MaxFrequency" type="float" def="0.0">
  The maximum allowable frequency output of the inverter[cite: 1].
</Parm>

<Parm name="Power Input" id="PowerInput" type="float" def="0.0">
  Baseline power input setting for the inverter[cite: 1].
</Parm>

<Parm name="Reverse" id="Reverse" type="bool" def="false">
  Inverts the phase sequence or direction of the output when enabled[cite: 1].
</Parm>

### VFPattern

<Parm name="VFPattern" type="Curve">
  An internal multi-channel curve editor mapping Voltage to Frequency relationships[cite: 1].
</Parm>

<Parm name="External Curve" type="Curve Asset" def="None">
  Allows overriding the internal VFPattern with a pre-authored external curve asset[cite: 1].
</Parm>

### Presets

<Parm name="Preset Configurations" type="array" def="Empty">
  Array of preset configurations to quickly apply predefined inverter tuning[cite: 1].
</Parm>

### Default

<Parm name="Name" id="NodeName" type="string" def="Inverter_1">
  Unique identifier for this node instance. Used when targeting this inverter from external controllers[cite: 1].
</Parm>

<Parm name="Flip Simulation Pin Sides" id="FlipPins" type="bool" def="false">
  Flips the side the pins are drawn on in the graph interface[cite: 1]. This is purely visual and does not affect the simulation logic.
</Parm>

---

## Understanding the V/F Pattern


## What does it do in simple terms?

Think of the **Inverter** as the brain controlling an electric motor. To make a
motor spin faster, you have to feed it faster electrical cycles (Frequency). But
if you only increase the *speed* of the cycles without also increasing the
*voltage*, the motor's magnetic flux collapses and it goes weak under load.

The **V/F Pattern (Voltage/Frequency Curve)** is a set of rules that tells the
inverter how to balance these two things. It acts like a map that says:
*"When the motor is running this fast, give it exactly this much output."*

<div className="h-node-img">

![V/F Pattern Curve Editor](./Inverter_Curve.png)

</div>

**Watch first:** The Engineering Mindset's [VFD basics video](https://www.youtube.com/watch?v=yEPe7RDtkgo)
covers the rectifier → inverter → motor chain shown in this graph. For the
closed-loop side (how the inverter uses rotor frequency feedback), see this
[lecture on closed-loop V/f control](https://www.youtube.com/watch?v=Fzt_EMz1hig).

:::tip[Watch first]
<iframe width="100%" height="315"
  src="https://www.youtube-nocookie.com/embed/yEPe7RDtkgo"
  title="VFD basics — The Engineering Mindset"
  frameborder="0" allowfullscreen></iframe>
:::

:::info[Closed-loop V/f control — lecture]
<iframe width="100%" height="315"
  src="https://www.youtube-nocookie.com/embed/Fzt_EMz1hig"
  title="Closed loop V/f control of induction motor drives"
  frameborder="0" allowfullscreen></iframe>
:::

## Reading the Curve Graph

When you open the `VFPattern` curve editor, you build a graph with several
coloured lines.

- **X-Axis (bottom):** the input — how fast the motor is being driven, on a
normalised scale.
- **Y-Axis (side):** the output multiplier — how much output the inverter should
apply.

Because motors are complex, the inverter controls several rules at once. Each
coloured line is a separate rule. In this example:

* **Green & White Lines — the main V/F rule.**
Both ramp linearly from (0, 0) to (2, ~2). In a real V/F drive this is the
constant V/f ratio: voltage is raised in step with frequency to keep the
motor's magnetic flux — and therefore its torque capability — constant across
the speed range. Without this pairing, raising frequency alone would weaken
the motor under load. The green line is a touch steeper than the white one,
so it applies slightly more output at the top of the range.

* **Red Line — a boost that switches off at mid-range.**
It rises to 1.0 almost immediately, holds flat, then drops vertically to 0 at
**x = 1.0** and stays there. In real V/F drives the closest analogue is a
*torque boost* (or IR compensation): extra output applied at low speed to
overcome stator resistance, where the boost is no longer needed once the
motor is running properly.

* **Blue Line — a boost that fades out over the top end.**
It rises to 1.0 at the start like the red line, holds flat until **x ≈ 1.5**,
then tapers linearly to 0, reaching zero exactly at top speed (x = 2.0). This
shape resembles a *current/power limit envelope* in real drives: full support
through the lower and middle range, then easing off as the motor approaches
its speed ceiling — similar to how a real traction motor enters field
weakening above base speed, where voltage is maxed out and torque must fall
away.

---

## Node Variables

Variables exposed in the **Parameters** window that control or report the overall state of the node. 

### Control & Inputs

<Parm name="PowerInput" type="float" tags={['Watch', 'Input', 'Output']}>
  Dynamic target power input for the inverter[cite: 1].
</Parm>

<Parm name="Reverse" type="bool" tags={['Watch', 'Input', 'Output']}>
  Dynamic toggle to reverse the drive direction[cite: 1].
</Parm>

<Parm name="RotorFrequency (1-4)" type="float" tags={['Watch', 'Input', 'Output']}>
  Current frequency of the connected rotors. The node supports up to four distinct rotor frequency inputs (`RotorFrequency`, `RotorFrequency2`, `RotorFrequency3`, `RotorFrequency4`)[cite: 1].
</Parm>

### Readouts

<Parm name="VRatio" type="float" tags={['Watch', 'Output']}>
  Current active voltage ratio[cite: 1].
</Parm>

<Parm name="MaxFrequency" type="float" tags={['Watch', 'Output']}>
  Current active maximum frequency limit[cite: 1].
</Parm>

<Parm name="InCurrent_A" type="float" tags={['Watch', 'Output']}>
  Measured input alternating current (Amps)[cite: 1].
</Parm>

<Parm name="InVoltage_V" type="float" tags={['Watch', 'Output']}>
  Measured input voltage (Volts)[cite: 1].
</Parm>

<Parm name="InCurrentDC_A" type="float" tags={['Watch', 'Output']}>
  Measured input direct current (Amps)[cite: 1].
</Parm>

<Parm name="InVoltageDC_V" type="float" tags={['Watch', 'Output']}>
  Measured input DC voltage (Volts)[cite: 1].
</Parm>

<Parm name="InPower_KW" type="float" tags={['Watch', 'Output']}>
  Total active power consumption (Kilowatts)[cite: 1].
</Parm>

<Parm name="InReactivePower_KW" type="float" tags={['Watch', 'Output']}>
  Total reactive power (Kilowatts)[cite: 1].
</Parm>

<Parm name="Frequency" type="float" tags={['Watch', 'Output']}>
  Current output electrical frequency of the inverter[cite: 1].
</Parm>

<Parm name="AverageRotorFrequency" type="float" tags={['Watch', 'Output']}>
  The calculated average frequency across all connected rotor inputs[cite: 1].
</Parm>

---

## Pins

The physical electrical connection points on the node. 

<NodeInput name="A1 / A2" type="Electrical">
  Primary connection terminals[cite: 1]. Typically used for the DC link or primary power feed.
</NodeInput>

<NodeInput name="B1 / B2" type="Electrical">
  Secondary connection terminals[cite: 1]. Typically used for the converted AC output connection.
</NodeInput>

### Pin Variables

Each pin group (A1, A2, B1, B2) exposes the following identical simulation variables:

<br/>

<Parm name="Potential_V" type="float" tags={['Watch', 'Output']}>
  Current electrical potential at the pin measured in Volts[cite: 1].
</Parm>

<Parm name="PotentialDC_V" type="float" tags={['Watch', 'Output']}>
  DC potential at the pin measured in Volts[cite: 1].
</Parm>

<Parm name="DBG_NANodeID" type="int" tags={['Watch', 'Output']}>
  Internal node identification number[cite: 1].
</Parm>

<Parm name="DBG_CircuitID" type="int" tags={['Watch', 'Output']}>
  Internal circuit identification number[cite: 1]. 
  
  :::tip
  This variable is strictly for troubleshooting and graph debugging. It should not be used to drive logic.
  :::
</Parm>