Steering and braking electronics
================================

A board designed to let a computer steer and brake a self-driving vehicle.

.. figure:: /_static/images/vanttec-board-3d.webp
   :alt: 3D view of a green circuit board labeled Steppers Module, Rev C, February 2024
   :width: 620px
   :figclass: board-3d

   Revision C in 3D, from its design files. The connectors and the relay are simplified shapes, and the team's names are left off the back.

.. raw:: html

   <button id="view-3d" type="button" hidden>View in 3D (3 MB)</button>
   <script src="../_static/vendor/board-viewer.js"></script>

VantTec, a robotics research group at Tecnológico de Monterrey, developed the vehicle in collaboration with ZF Friedrichshafen. I was an electronics developer from April 2023 to March 2024.

I designed revision C of this board in three weeks, in January and February 2024. I started from the team's revision B, added new protection and connection circuits, and laid the board out again.

**Status:** designed and manufactured. As far as I know, it was never installed in the vehicle; I was preparing my move to Japan at the time.

.. grid:: 1 3 3 3
   :gutter: 2

   .. grid-item-card:: 4 layers
      :class-card: stat

      99 × 90 mm, with a full ground plane

   .. grid-item-card:: 2 motors
      :class-card: stat

      one steers, the other presses the brake

   .. grid-item-card:: 0.94 A
      :class-card: stat

      current limit of the new electronic fuse

How it works
------------

.. raw:: html
   :file: _vanttec_blocks.svg.html

*Blue blocks are new in revision C.*

1. **A command arrives** over the CAN bus, for example "brake to 40%".
2. **The STM32 reads the position** of each motor from its encoder, on the same bus.
3. **It moves the motor** by sending step, direction and enable signals to an external driver. The driver can report a fault back.
4. **It watches the driver too:** a separate input detects when someone presses the brake pedal, and two others receive the emergency stop.

What I changed in revision C
----------------------------

.. list-table::
   :header-rows: 1
   :widths: 22 34 44

   * - Part
     - Revision B
     - Revision C
   * - Power input
     - Plain fuse
     - Electronic fuse, plus a resettable fuse for the 3.3 V supply
   * - Supervision
     - None
     - Second microcontroller with a backup battery
   * - Bus connection
     - One RJ45
     - Two RJ45, so boards can be chained
   * - Emergency stop
     - One input
     - Two inputs, one per RJ45
   * - Motor, encoder and auxiliary connectors
     - JST and generic terminals
     - Molex Micro-Fit, which lock in place
   * - CAN transceivers
     - Two different models
     - One

Protecting the power input
~~~~~~~~~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/board-sch-power.webp
   :alt: Schematic with a MOSFET, a TPS259630 electronic fuse and two voltage regulators

   Power input: reverse polarity protection, electronic fuse and regulators.

The board runs from a 12 V vehicle supply, where a short circuit or a voltage spike can damage it. Four resistors set the limits of the electronic fuse:

.. list-table::
   :header-rows: 1
   :widths: 34 42 24

   * - Limit
     - Calculation
     - Result
   * - Lowest input to turn on
     - 1.2 V × 1178.7 kΩ / 178.7 kΩ
     - 7.9 V
   * - Highest input allowed
     - 1.2 V × 1178.7 kΩ / 78.7 kΩ
     - 18.0 V
   * - Current
     - 903 / 976 Ω + 0.011
     - 0.94 A

These are nominal values from the `TPS2596 datasheet <https://www.ti.com/lit/gpn/TPS2596>`__. After an overload that overheats it, this version of the chip stays off until it is power cycled or re-enabled, instead of retrying by itself.

A supervisor that outlives a power failure
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/board-sch-supervisor.webp
   :alt: Schematic with an ATtiny414, a relay, an optocoupler and a battery
   :width: 620px

   The supervisor and the relay that chooses its supply.

If the main supply fails, the STM32 turns off and can't report it. I added a small ATtiny414 for fault detection, with its own backup supply:

- **Normally,** the relay coil is energized and the ATtiny runs from the board's 3.3 V.
- **If the 12 V or the 3.3 V drops,** the coil releases and the relay switches the ATtiny to the battery.
- **To communicate,** it has a serial link to the STM32 and two I²C connectors to the outside.

Driving the motors
~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/board-sch-driver.webp
   :alt: Schematic of a level shifter with protection diodes and an eight-pin connector

   One of the two identical motor channels.

I kept this circuit from revision B. The STM32 works at 3.3 V and the driver inputs at 5 V, so a TXU0304 converts the signals. It has three channels in one direction and one in the other: exactly step, direction and enable going out, and fault coming back. Each line also has ESD protection.

The layout
----------

.. figure:: /_static/images/vanttec-board.webp
   :alt: Front of the board with its copper tracks and labels
   :width: 560px

   Front of the board, rendered from the files sent to manufacturing.

- **Layers:** signals on the outside, a ground plane and a 3.3 V plane inside.
- **Routing:** about 1,380 track segments and 400 vias, twice as many segments as revision B.
- **Testing:** eleven labeled lights show power, heartbeat, drive mode, motor state and emergency stop. There are also test points for each voltage, a debug port and a serial port.

Firmware
--------

In August 2023, before this board, I debugged the braking firmware on the earlier version. These are two of my changes.

**A brake with zero length.** The pedal and pulley sizes were stored as integers, so both became 0 and the braking angle couldn't be calculated:

.. code-block:: diff

   -const static uint16_t PEDAL_LENGTH = 0.18;
   -const static uint16_t PULLEY_RADIUS = 0.0353;
   +const static float PEDAL_LENGTH = 0.18;
   +const static float PULLEY_RADIUS = 0.0353;

   -braking_stepper.MAX_ANGLE = 60; // Degrees
   +braking_stepper.MAX_ANGLE = alpha*(PEDAL_LENGTH/PULLEY_RADIUS); // Degrees

With ``alpha`` at 13°, the motor's limit went from a fixed 60° to 66°, calculated from the real mechanism.

**Listening to the brake encoder.** The encoder doesn't use the team's message format, so I taught the CAN library to recognize its frames and pass them on as a normal message:

.. code-block:: c

   case 0x13:      // Encoder Freno (brake encoder)
       if(buf[0] == 7){
           msg.message_id = 0x13;
           msg.device_id = 0x53;
           msg.priority = 0;
           memcpy(msg.buf, buf+2, 5);
           msg.len = 5;
       }
       break;

The rest of the firmware is the team's work. The version they published in 2026 uses the same motor and emergency stop pins as revision C.

Links
-----

- `Vehicle firmware <https://github.com/vanttec/sdv_embedded>`__
- `My braking changes <https://github.com/vanttec/sdv_embedded/commit/7069fbd68a86fc1441de96dc45cf722439c501f9>`__
- `My CAN library change <https://github.com/vanttec/vanttec_CANLib/commit/9775bd076bb4e765f6ddc8264fdc2cfac8058506>`__
- `The vehicle and the team at ZF, on Instagram <https://www.instagram.com/p/C5ZmuAKsByk/>`__
