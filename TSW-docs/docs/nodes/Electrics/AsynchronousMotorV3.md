---
id: asynchronous-motor-v3
title: Asynchronous Motor V3
sidebar_position: 3
description: SimuGraph node simulating a three-phase asynchronous (induction) machine between an electrical circuit and a mechanical driveshaft.
tags: [node, electrics]
---

# Asynchronous Motor V3

<NodeSummary context="TS2" category="Electrics" contextColor="orange">
Simulates a three-phase induction machine. Converts electrical power into driveshaft torque — and back again (regeneration) when driven faster than synchronous speed.
</NodeSummary>

<div className="h-node-img">

![Asynchronous Motor V3 node in SimuGraph](./Asynchronous_Motor_V3.png)

</div>

## Overview

- Models a phase asynchronous (induction) machine for traction and rotating-load simulation.
- Bidirectional by nature: motors from electrical power, generates when the driveshaft is spun faster than synchronous speed (regenerative braking).
- Typical chain: [Voltage Source](./Voltage_source.md) → [Inverter](./Inverter.md) → this motor → mechanical load.

**How it works:** the machine's speed follows the stator **Frequency**:

> **Synchronous speed:** `n_sync = (60 × f) / p` RPM (`f` = frequency, `p` = pole pairs)

If the driveshaft is spun faster than synchronous speed, slip goes negative, torque reverses, and energy flows back into the circuit. This is how regenerative braking works — the electrical side needs somewhere to put that energy (catenary, battery, or brake resistor).

## Details Options

Static properties, set in the Unreal Engine **Details** panel.

### TS2 Electrical Motor

<Parm name="Frequency" type="float" def="50">
Stator supply frequency (Hz). Sets synchronous speed together with pole pairs count.
</Parm>

<Parm name="Poles Pairs Count" type="int" def="3">
Magnetic pole pairs. Real traction motors usually run 2–6.
</Parm>

<Parm name="Lm" type="float" def="0.6148">
Magnetizing inductance (H). Stator–rotor flux coupling.
</Parm>

<Parm name="R1" type="float" def="0.461">
Stator resistance (Ω). Mainly affects low-speed losses.
</Parm>

<Parm name="L1" type="float" def="0.01014">
Stator leakage inductance (H).
</Parm>

<Parm name="R2" type="float" def="0.258">
Rotor resistance (Ω). The key traction tuning parameter — see Tips & Common Pitfalls below.
</Parm>

<Parm name="L2" type="float" def="0.00618">
Rotor leakage inductance (H).
</Parm>

### Heat

Only active when **Enable Thermal Effects** is on; resistance then rises with temperature, reducing torque on long climbs.

<Parm name="Enable Thermal Effects" type="bool" def="false">
Enables the thermal simulation.
</Parm>

<Parm name="Stator Resistance Temperature Coefficient" type="float" def="0.0039">
Temperature coefficient for R1.
</Parm>

<Parm name="Rotor Resistance Temperature Coefficient" type="float" def="0.0039">
Temperature coefficient for R2.
</Parm>

<Parm name="Motor Thermal Conductivity" type="float" def="80">
Heat transfer through the windings.
</Parm>

<Parm name="Environment Convection Coefficient" type="float" def="10">
Cooling rate to the environment.
</Parm>

<Parm name="Overheat Temperature" type="float" def="200">
Overheat threshold.
</Parm>

<Parm name="Convection Cooling Factor" type="float" def="1">
Global cooling multiplier.
</Parm>

<Parm name="Heat Energy Fraction" type="float" def="0.9">
Fraction of losses converted to heat (0–1).
</Parm>

### TS2 Electrics (mechanical interface)

<Parm name="Driveshaft Radius" type="float" def="0.1" unit="Metres">
Converts torque to linear force at the shaft. Acts like final gearing.
</Parm>

<Parm name="Driveshaft Mass" type="float" def="50" unit="Kilograms">
Reflected rotational inertia. Too low = instant, twitchy acceleration; too high = sluggish.
</Parm>

<Parm name="Friction Torque" type="float" def="20">
Bearing/driveline losses (Nm).
</Parm>

### Default

<Parm name="Name" id="NodeName" type="string" def="AsynchronousMotorV3">
Unique identifier for this node instance.
</Parm>

<Parm name="Flip Simulation Pin Sides" id="FlipPins" type="bool" def="false">
Flips the side the pins are drawn on in the graph. This is purely visual and does not affect the simulation logic.
</Parm>

## Pins

The physical connection points on the node.

<NodeInput name="Impedance" type="Electrical">
Stator connection terminal.
</NodeInput>

<NodeInput name="Ground" type="Electrical">
Neutral / ground reference.
</NodeInput>

<NodeInput name="Frequency" type="Signal">
Rotor frequency signal, coupled to driveshaft speed.
</NodeInput>

<NodeInput name="Driveshaft" type="Mechanical">
Mechanical output. Torque flows in when motoring, back out when generating.
</NodeInput>

<NodeInput name="Rotor Frequency" type="Signal">
Feedback signal reflecting current machine speed.
</NodeInput>

<!-- ## Node Variables

<!-- TODO: this section is missing from the source page. Fill in from the
game's Parameters window — expected shape based on sibling pages: -->

<!-- ### Control & Inputs -->

<!-- e.g. commanded frequency, brake command -->

<!-- ### Readouts -->

e.g. slip, rotor frequency, stator current, torque -->

## Tips & Common Pitfalls

### Speed and gearing

Work backwards from your target top speed:

> wheel circumference → wheel RPM → driveshaft RPM (via gearing) → `f = (RPM × p) / 60`

If the train tops out too low, raise the commanded frequency range or reduce gearing.

### Torque feel

- **High R2** → maximum torque at high slip → soft, traction-like launch. Good for freight.
- **Low R2** → snaps to synchronous speed → harsh response, wheelspin-prone.
- **L1/L2** limit inrush current; higher leakage gives a smoother acceleration ramp.

Start with defaults, then raise **R2** until launch torque feels strong without instant wheelspin.

### Braking

1. **Return path** — regenerated energy needs somewhere to go, or braking force collapses.
2. **Brake command** — the controller must be able to command a frequency below the current rotor speed.
3. **Blending** — regen fades near zero speed; add a friction brake in parallel if needed.

## See also

- [Voltage Source](./Voltage_source.md) — baseline supply for the circuit feeding the stator.
- [Inverter](./Inverter.md) — drives this motor's stator frequency.