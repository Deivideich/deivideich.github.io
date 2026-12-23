Autonomous pick and place with CALL-M
=====================================

A mobile manipulator that finds an object, picks it up and places it somewhere else on its own.

.. raw:: html

   <figure>
     <video controls muted loop playsinline preload="metadata" poster="../_static/images/callm-pick-poster.webp" aria-label="CALL-M picks a metal profile from a tray while the 3D map updates">
       <source src="../_static/video/callm-pick.mp4" type="video/mp4">
     </video>
     <figcaption>Picking metal profiles from a tray, sped up 3×. The inset shows the obstacles the robot sees.</figcaption>
   </figure>

This is my main work at AIST's Integrated Research Center for Advanced Manufacturing in Tokyo. It started from the :doc:`shelf-picking pipeline <callm_tsukuba>`, where a person had to point at each object. Now the robot recognizes the object by itself.

What the robot does
-------------------

1. Recognizes the object with a camera and a vision model
2. Builds a 3D map of what surrounds it
3. Chooses a grasp and plans a path that avoids obstacles
4. Picks the object, finds a free spot and places it

On the real robot, a pick takes about 92 seconds, from detecting the object to checking that it is held.

The complete task in simulation
-------------------------------

.. raw:: html

   <figure>
     <video controls muted loop playsinline preload="metadata" poster="../_static/images/callm-sim-poster.webp" aria-label="Simulated CALL-M drives to a table, picks a metal profile and takes it to another table">
       <source src="../_static/video/callm-simulation.mp4" type="video/mp4">
     </video>
     <figcaption>Left: the robot in Gazebo. Right: its map in RViz. Sped up 10×.</figcaption>
   </figure>

In Gazebo, the robot drives to a table, picks up a metal profile, takes it to another table and places it. A teammate developed most of the navigation, and I connected it with the manipulation.

What I did
----------

- Integrated the arm, cameras, LiDAR and onboard computers in ROS2
- Designed and built the manipulation pipeline, from perception to placing
- Built the simulation used to test it before running it on the robot
- Wrote the documentation the team uses to run it

The robot
---------

UR5e arm · Robotiq 2F-85 gripper · TriOrb omnidirectional base · depth camera on the wrist · LiDAR · NVIDIA Jetson and Intel NUC
