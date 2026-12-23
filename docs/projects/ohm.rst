Open Heavy Machinery
====================

Open tools to practise embedded control on machines you can't keep at home.

.. figure:: /_static/images/ohm-crane.webp
   :alt: Simulated mobile crane on its outriggers, with load and boom readings on screen

   The mobile crane, simulated in MuJoCo with its load moment indicator.

I wanted to write firmware for heavy machinery, but a diesel engine doesn't fit in an 8 m² apartment in Tokyo. So the machine runs in simulation, the firmware runs on a real STM32, and they talk over a real CAN bus.

How it works
------------

1. **The machine** is a simulated diesel engine or crane that speaks SAE J1939, like the real ones.
2. **Your controller** runs on a PC or on a microcontroller and sends commands over CAN.
3. **Automatic tests** grade the controller by the messages it sends, including when frames are lost or corrupted.

.. figure:: /_static/images/ohm-hoist.webp
   :alt: Browser viewer with engine gauges, passed criteria and plots of a hoisting test

   A hoisting test replayed in the browser: the gauges are read from the CAN messages.

Results
-------

.. grid:: 1 3 3 3
   :gutter: 2

   .. grid-item-card:: 101 of 101
      :class-card: stat

      criteria passed by an STM32G4 board controlling the simulated crane in real time

   .. grid-item-card:: 8
      :class-card: stat

      crane scenarios in that test, including overloads

   .. grid-item-card:: < 0.25 ms
      :class-card: stat

      simulation step delay in 99% of steps, for a 10 ms cycle

Source: `measurement of 8 December 2026 <https://github.com/Open-Heavy-Machinery/open-crane/blob/main/docs/measurements/2026-12-08-board-cosim/README.md>`__.

My role
-------

I founded the project and maintain it. I wrote the first prototype in C: a diesel engine model that receives commands and reports its speed as J1939 messages over a virtual CAN bus. From there I have directed the project, and Claude has written most of the code.

The parts
---------

- `open-crank <https://github.com/Open-Heavy-Machinery/open-crank>`__: the diesel engine, reference controllers and tests
- `open-crane <https://github.com/Open-Heavy-Machinery/open-crane>`__: the crane and a cab you operate from the browser
- `open-tick <https://github.com/Open-Heavy-Machinery/open-tick>`__: timing, test scenarios and the links to real hardware
- `open-rig <https://github.com/Open-Heavy-Machinery/open-rig>`__: the browser viewer

.. button-link:: https://open-heavy-machinery.github.io/open-rig/
   :color: primary

   Try the viewer

.. button-link:: https://open-heavy-machinery.github.io
   :color: primary
   :outline:

   Project website
