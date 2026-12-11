---
id: example-ns-flirt2
title: Example — NS Flirt (3-car EMU)
sidebar_position: 10
description: A complete worked example of the traction and air-brake graphs for an NS Flirt EMU, showing how the standard nodes are wired and tuned.
---

# Example: NS Flirt

<NodeSummary context="Example" category="Traction" contextColor="blue">
  A complete, working traction and brake setup modelled on the Stadler Flirt EMU.
  This page covers only the mABK coach, shown here as the leading coach.
</NodeSummary>

![NS Flirt](./NS_Flirt3.png)

## SimuGraph

import graphImg from '@site/docs/Examples/EMU/NS Stadler FLIRT/graph.png';

<GraphViewer
  src={graphImg}
  alt="NS Flirt traction graph — drag to pan, scroll to zoom"
  height={640}
/>

**Contents**

- [The traction chain](#the-traction-chain)
- [Traction nodes](#traction-nodes)
- [The air brake chain](#the-air-brake-chain)
- [Air brake sections](#air-brake-sections)
- [Putting it together](#putting-it-together)

---

## The traction chain

The graph follows the common traction pattern used by most EMU:

`VoltageSource` → `CircuitBreaker` → `Inverter` → `AsynchronousMotorV3` → `Gearbox` → `Axle` → `PowerBogie`

### Wire colour legend

- **Green wires** — the electrical side: power flows from the source through
  protection and conversion to the machines.
- **Red wires** — control signals: frequency/command values travelling between
  the controller, inverter and motors.
- **Orange wires** — the mechanical side: motor → gearbox → axle → bogie.

![NS Flirt traction graph](./ns-flirt-graph.png)

---

## Traction nodes

### Voltage Source

[Ref: Voltage Source](../../../nodes/Electrics/Inverter.md)


The simplest node in the chain: it sets the Supply Voltage to **1500 V**,
matching the overhead wire of the Dutch rail network.

![Voltage source settings](./volategSource.png)

### Circuit Breaker (2P2T Switch)

[Ref: 2P2T Switch](../../../nodes/Electrics/2P2T%20Switch.md)

The Current State of the switch is driven by the RVM blueprint to redirect
power. Here it acts as the main circuit breaker.

![2P2T Switch settings](./2P2T_Switch_settings.png)

When the Current State is Primary → Tertiary:

![2P2T Switch state — primary to tertiary](./2P2T_Switch_state2.png)

When the Current State is Primary → Secondary:

![2P2T Switch state — primary to secondary](./2P2T_Switch_state1.png)

### Inverter

[Ref: Inverter](../../../nodes/Electrics/Inverter.md)

Extra pins are exposed on the Inverter node to close the control loop:

- **Rotor Frequency** — feedback input from the motors
- **Rotor Frequency 2** — second motor channel
- **Power Input** — the requested commanded value (requested traction) from the RVM

![Inverter pins](./Inverter_pins.png)

#### Why expose Rotor Frequency?

By default the inverter is open-loop: it outputs a frequency based purely on the
commanded value, and the motors do whatever they like with it. That's not enough for
simple propulsion, it means the graph has no idea how fast the train is
actually travelling — and it can't brake regeneratively, because regeneration
only happens when the wheels drive the machine *faster* than the commanded
synchronous speed.

Feeding the motors' **Rotor Frequency** back into the inverter closes that loop:

1. **Closed-loop speed control.** The inverter can compare commanded frequency
   against actual rotor frequency and correct for slip, so the train holds speed
   on gradients instead of silently slowing down.
2. **Regenerative braking.** With the rotor frequency known, the inverter can
   deliberately command a frequency *below* the current rotor speed, putting the
   machine into generating mode on command.
3. **Slip monitoring / wheelslip detection.** A sudden divergence between
   commanded frequency and rotor frequency is what wheelslip looks like
   electrically; exposing the signal lets you add protection later.

![Inverter settings](./inverter_settings.png)

For more on the V/F pattern, see [Understanding the V/F Pattern](../../../nodes/Electrics/Inverter.md).

### Asynchronous Motor V3

[Ref: Asynchronous Motor V3](../../../nodes/Electrics/AsynchronousMotorV3.md)

On each node the **Frequency** input and **Rotor Frequency**
output pins are exposed:

- **Frequency (input):** the motor's speed command, received from the inverter's
  **Frequency** output pin over the red control wire. The inverter translates the
  controller's value into a stator frequency, and this pin is where it arrives at
  the motor. It then tries to run at the synchronous speed set by that
  frequency — `n_sync = (60 × f) / p` — so this is the place the graph tells
  the motor *how fast to go*.
- **Rotor Frequency (output):** the motor telling the graph *how fast it is
  actually going*, electrically. This feeds back to the inverter (see
  [Inverter](../../../nodes/Electrics/Inverter.md)) so it can close the loop — compare
  commanded vs. actual speed, hold speed on gradients, and command negative slip
  for regenerative braking.

![Motor settings](./Motor_settings.png)

### Gearbox

[Ref: Gearbox](../../../nodes/Electrics/Gearbox.md)

#### Why a 1:1 ratio works here

The effective gear ratio of a step is `Radius at Input / Radius at Output`, so
0.05 / 0.05 gives **1.0 — the gearbox passes motor speed and torque straight
through unchanged**. With the ratio fixed at 1:1, all speed gearing is handled by
the motor's **Frequency** command, and the mechanical side stays out of the way.
You could omit the node in a 1:1 setup without breaking the chain — but keeping
it preserves the Mass and gear-index if you later want diffrent behaviour.

![GearBox settings](./gearbox_settings.png)


### Axle

[Ref: Axle](../../../nodes/Electrics/Axle.md)

This is where the chain finally meets the track: the Axle converts driveshaft
torque into tractive force at the wheel-rail contact patch, and owns all the
**adhesion** settings.

Make sure each axle is offset so that they do not overlap.

![Axle settings](./axel_settings.png)

### Power Bogie

The Bogie's **Children** pin receives the axle connections.

`AsynchronousMotorV3 → Gearbox → Axle → PowerBogie (Parent) → Physics Component in RVM`

If this wiring is wrong the axle torque never reaches the rail.

![Bogie settings](./bogie_settings.png)

---

## The air brake chain

The air brake system uses **compressed air**

`BrakeController` → `SelfLappedBrakeValve` → brake pipe → `AirDistributor` → `BrakeCylinder` → friction brake

### The four principles

1. **The brake pipe runs the length of the train.** A continuous pipe couples
   every vehicle together, holding a controlled air pressure (typically around
   5 bar on European railways).
2. **Braking = losing pressure.** The driver's brake valve reduces pressure in
   the brake pipe. Each vehicle's control equipment senses this drop and opens a
   reservoir valve, sending stored air into the brake cylinders. The pressure
   difference is what physically pushes the brake pads/shoes against the wheels
   or discs.
3. **Releasing = restoring pressure.** Raising the pipe pressure back up
   re-fills the reservoirs and vents the cylinders, releasing the brakes.
4. **Loss of pressure = emergency brake.** Because braking depends on a *drop*
   in pressure, a pipe rupture or uncoupling triggers an immediate emergency
   application on every vehicle automatically. The system is "fail-safe" by
   design: the safe state is brakes *on*.

> **Watch first:** [Air brakes 101](https://www.youtube.com/watch?v=MiAzj2SSKy4)
> gives a solid fundamental understanding of the real system.

<iframe width="100%" height="720"
  src="https://www.youtube-nocookie.com/embed/MiAzj2SSKy4"
  title="Air brakes 101"
  frameborder="0" allowfullscreen></iframe>

---

## Air brake sections

### Main Reservoir

The main reservoir (MR) is the source of the air system: the compressor keeps it
charged, and everything else in the brake system draws from it. In most EMU the compressor lives on either ends of the train.

`AirCompressor` → `AirOneWayValve` → `MR_Volume` (Air Reservoir)

![Main reservoir section](./main_reservoir_section.png)

| Node | Role in the real system | What it does in the graph |
| --- | --- | --- |
| **AirCompressor** (Compressor / Exhauster) | Generates compressed air | Its Outlet pin feeds the reservoir line |
| **AirOneWayValve** (Check Valve) | Prevents backflow | Air flows compressor → reservoir, never the reverse |
| **MR_Volume** (Air Reservoir) | The stored-energy tank | Holds the working pressure the brake system draws from |

Pressure is *generated* by the compressor,
*protected* by the non-return valve, and *stored* in the reservoir until the
brake system needs it.

**Why the check valve:** in a real locomotive it keeps the main reservoir
pressurised while the compressor is unloaded or offline. Remove it from the graph
and a compressor failure would drain the entire reservoir backwards through it —
the brakes would gradually fail whenever the compressor stopped.

**Reservoir pressure:** real main reservoirs on European rolling stock run at
roughly **9–10 bar gauge**, so set the MR_Volume node to match.

#### Compressor
![Compressor settings](./compressor_settings.png)

#### Check Valve
![Check valve settings](./check_valve_settings.png)

#### Air Reservoir
![MR volume settings](./mr_volume.png)

### Distribution

The distribution section takes pressurised air from the main reservoir and
delivers it to the brake cylinder. Each rail vehicle with air brakes has its own
distributor, with an Aux Reservoir and a Control Air Reservoir:

![Distribution section](./distribution_section.png)

The **Air Distributor** is the per-vehicle hub of the brake system:

| Pin | Real-world equivalent | Role |
| --- | --- | --- |
| **Charging Pipe** | Main reservoir line | Keeps the vehicle's reservoirs charged from the MR |
| **Control Pipe** | Brake pipe / control line | The pressure signal that commands braking along the train |
| **Aux. Reservoir** | Auxiliary reservoir | Stores air for suspension and ancillary consumers |
| **Brake Cylinder** | Brake cylinder | The actuator — air pressure here is what physically pushes the brake shoes/pads, you can view this as an output. |
| **Control Reservoir** | Control reservoir | Supplies the AirPipe pressure |
| **Quick Service Volume Inlet/Outlet** | Quick service reservoir | Allow it to Vents air. |

![Air distributor settings](./AirDistributor_settings.png)

**The two reservoirs and why their pressures differ:**

| Node | Pressure | Purpose |
| --- | --- | --- |
| **Aux_Reservoir** | 9 bar g | Matches the main reservoir pressure — keeps auxiliary consumers topped up |
| **Controll_AirReservoir** | 5 bar g | Matches the control/brake pipe pressure typical of European railways |

The pressure difference between the two is the point: the distributor valve
compares the control line against the reservoir pressure, and *that difference*
is the brake command. Raise the control pressure to release, drop it to apply.

### Self-Lapping Valve

The self-lapping brake valve is the driver's brake controller — the node where
a human brake command becomes an air pressure change.

**Self-lapping:** the valve senses the discrepancy between the driver's
  setting and the actual cylinder pressure and *laps itself* toward the new
  setting — reducing application automatically as the handle moves back, and
  holding a stable intermediate pressure when the handle is held still. Each handle position settles to its own
  pressure rather than being binary apply/release.

In the graph, the **Lapped Application Position Index** pin on the
`SelfLappedBrakeValve` node is used to set the request braking from 0 to 1

![Self lapping section](./self_lapping_section.png)

**How the section is wired:**

`BrakeController` → `SelfLappedBrakeValve_2` → `AirExhaust` (release vent)

| Node | Role in the real system | Notes |
| --- | --- | --- |
| **BrakeController** (Value Converter) | The driver's brake handle | Input Value receives the command (from the RVM blueprint, as with the traction side) |
| **SelfLappedBrakeValve** | The self-lapping brake valve | Source Inlet takes supply air from the MR; Outlet feeds the brake line; Exhaust Outlet vents on release; Lapped Application Position Index / Valve Position are the red control pins |
| **AirExhaust** | Exhaust port | Where brake-pipe air vents to atmosphere on release and emergency |

#### Self-lapping settings

![Self-lapping settings](./self_lapping_settings.png)

**Self Lap Pressures** is an array of target pressures the valve laps to as the
brake command steps through its positions. Two entries here — **5.0 bar** and
**3.5 bar** gauge — define a two-step graduated brake (running charge at 5 bar,
service application stepping down toward 3.5 bar). These output pressures are
sent to the main Brake pipe that runs through the train.

### Brake Pipe

The brake pipe is the train line — the single pipe running the length of the
formation that couples every vehicle's brakes together. Braking works by
*reducing* pressure in this pipe; the fail-safe design in real life means any rupture or
uncoupling vents it fully and applies every brake automatically.

![Brake pipe section](./Brake_pipe_section.png)

**How the section is wired**

`AirPipe` → `AirValve_EM` (triggered by the Main EM Dump Trigger from the RVM) → `AirHose` → `AirExhaust_2`
This get triggerd when an emerecny braking is requested.

| Node | Role in the real system | Notes |
| --- | --- | --- |
| **AirPipe** (5 bar g) | The brake pipe itself | Holds the control pressure; matches the Controll_AirReservoir pressure from the [Distribution section](#distribution) |
| **AirValve_EM** | Emergency brake valve | The Main EM Dump Trigger opens this valve — the emergency path |
| **AirExhaust_2 / AirExhaust_3** | Exhaust ports | Where the pipe vents on emergency |

#### Air Pipe
![Main air pipe settings](./MainAirPipe_settings.png)

#### EM Air Valve
![Air valve EM settings](./AirValve_EM_settings.png)

### Friction Brakes

This is where brake cylinder air pressure becomes physical stopping force:

`BrakeCylinder` → `BrakeRigging` → `BrakePad` → `Axle` → `PowerBogie`

![Brakes section](./brakes_section.png)

| Node | Role in the real system | Notes |
| --- | --- | --- |
| **BrakeCylinder** | The brake cylinder actuator | Converts air pressure into mechanical force. |
| **BrakeRigging** | The rigging/lever gear | Transmits cylinder force to the brake pads — in a real vehicle, the levers, rods and beams that multiply and distribute the force |
| **BrakePad** | Brake pads/shoes on an axle | Applies friction to the wheels; one node per axle |


#### Brake Cylinder
![Brake Cylinder settings](./BrakeCylinder_settings.png)

#### Brake Rigging
![Brake Rigging settings](./Brake_Rigging_settings.png)

#### Brake Pad
![Brake Pad settings](./BrakePad_settings.png)

TODO: Curves

---

## See also

- [Understanding the V/F Pattern](../../../nodes/Electrics/Inverter.md)
- [Asynchronous Motor V3](../../../nodes/Electrics/AsynchronousMotorV3.md)
- [Inverter](../../../nodes/Electrics/Inverter.md)
- [Voltage Source](../../../nodes/Electrics/Voltage_source.md)
