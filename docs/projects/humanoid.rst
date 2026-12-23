Humanoid pick and place
=======================

Taking a pipeline made for a mobile manipulator to a humanoid robot. **In progress, in simulation only.**

.. figure:: /_static/images/g1.webp
   :alt: Simulated Unitree G1 grasping a metal profile on a table

   The Unitree G1 grasping a metal profile in MuJoCo.

The robot looks at a table, finds a metal profile, picks it up and places it on a free spot. I'm using it to check that my :doc:`CALL-M pipeline <callm_tokyo>` also works on very different robots: a humanoid has a hand instead of a gripper, and less reach.

.. figure:: /_static/images/g1-sequence.webp
   :alt: Five steps of the humanoid approaching, grasping and lifting the profile

   The pick, step by step.

Results so far
--------------

.. grid:: 1 3 3 3
   :gutter: 2

   .. grid-item-card:: 6 of 9
      :class-card: stat

      object positions completed, from seeing the object to placing it

   .. grid-item-card:: 2 – 16 mm
      :class-card: stat

      from the target, in the completed runs

   .. grid-item-card:: ~40 s
      :class-card: stat

      per completed pick and place

Of the three failures, one had no grasp within reach, one had no reachable place to put the object, and one was placed 39 mm from the target.

What's next
-----------

Extending the reach, placing more precisely and trying it on the real robot.
