---
id: understanding-the-vf-pattern
title: Understanding the V/F Pattern
sidebar_position: 4
description: How the Inverter's Voltage/Frequency curve works and how to read its channels.
tags: [node, electrics, concept]
---

# Understanding the V/F Pattern

## What does it do in simple terms?

Think of the **Inverter** as the brain controlling an electric motor. To make a motor spin faster, you feed it faster electrical cycles (Frequency). But if you only increase the *speed* of the cycles without also increasing the *voltage*, the motor's magnetic flux collapses and it goes weak under load.

The **V/F Pattern (Voltage/Frequency Curve)** is a set of rules that tells the inverter how to balance these two things. It acts like a map that says: *"When the motor is running this fast, give it exactly this much output."*

<div className="h-node-img">

![V/F Pattern Curve Editor](./Inverter_Curve.png)

</div>

## Reading the Curve Graph

When you open the `VFPattern` curve editor, you build a graph with several coloured lines.

- **X-Axis (bottom):** the input — how fast the motor is being driven, on a normalised scale.
- **Y-Axis (side):** the output multiplier — how much output the inverter should apply.

Because motors are complex, the inverter controls several rules at once. Each coloured line is a separate rule. In this example:

* **Green & White lines — the main V/F rule.**
Both ramp linearly from (0, 0) to (2, ~2). In a real V/F drive this is the constant V/f ratio: voltage is raised in step with frequency to keep the motor's magnetic flux — and therefore its torque capability — constant across the speed range. Without this pairing, raising frequency alone would weaken the motor under load. The green line is a touch steeper than the white one, so it applies slightly more output at the top of the range.

* **Red line — a boost that switches off at mid-range.**
It rises to 1.0 almost immediately, holds flat, then drops vertically to 0 at **x = 1.0** and stays there. In real V/F drives the closest analogue is a *torque boost* (or IR compensation): extra output applied at low speed to overcome stator resistance, where the boost is no longer needed once the motor is running properly.

* **Blue line — a boost that fades out over the top end.**
It rises to 1.0 at the start like the red line, holds flat until **x ≈ 1.5**, then tapers linearly to 0, reaching zero exactly at top speed (x = 2.0). This shape resembles a *current/power limit envelope* in real drives: full support through the lower and middle range, then easing off as the motor approaches its speed ceiling — similar to how a real traction motor enters field weakening above base speed, where voltage is maxed out and torque must fall away.

## Further watching

<div className="video-wrapper">


<div className="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/yEPe7RDtkgo" title="VFD basics — The Engineering Mindset" frameBorder="0" allowFullScreen></iframe></div>


<div className="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/Fzt_EMz1hig" title="Closed loop V/f control of induction motor drives" frameBorder="0" allowFullScreen></iframe></div>


</div>

## See also

- [Inverter](../nodes/Electrics/Inverter.md)