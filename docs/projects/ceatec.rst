CEATEC 2026 demo
================

A robot arm that learned to handle a chain from human demonstrations.

.. figure:: /_static/images/ceatec-setup.webp
   :alt: Robot arm and camera over a green table with a chain, a ring and a cylinder

   The demo setup back in the lab: the robot, a chain with a ring, a cylinder and a metal block.

An official AIST demo at CEATEC 2026. The robot picks up the chain, wraps it around the cylinder and places the ring over the metal block. A chain changes shape every time you touch it, so programming each movement by hand doesn't work well.

.. grid:: 1 1 2 2
   :gutter: 3

   .. grid-item::

      .. figure:: /_static/images/ceatec-wrap.webp
         :alt: Front and wrist camera views of the chain around the cylinder

         Wrapping the chain, seen by the front and wrist cameras.

   .. grid-item::

      .. figure:: /_static/images/ceatec-ring.webp
         :alt: Front and wrist camera views of the ring around the metal block

         Placing the ring over the block.

How it works
------------

A person guides the robot through the task many times. A diffusion policy learns from those examples and then moves the robot using only what the cameras see. The examples include mistakes and their corrections, so the robot also learns to try again.

What I did
----------

- Designed the task and the demo
- Trained the policy
- Managed the deployment of the demo

It runs on `RoboManipBaselines <https://github.com/isri-aist/RoboManipBaselines>`__, AIST's open framework for robot learning.
