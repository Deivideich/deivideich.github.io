Omnidirectional base for FRIDA
==============================

A four-wheel mecanum base that lets a home service robot move in any direction.

.. figure:: /_static/images/frida.webp
   :alt: FRIDA, a service robot with an arm on a wheeled base
   :width: 300px

   FRIDA, the RoBorregos robot for RoboCup\@Home. Photo: RoBorregos.

RoBorregos, the robotics team of Tecnológico de Monterrey, was using a commercial base. I led the electronics and proposed how our own should work: which computer does what, and how they talk to each other.

What I did
----------

- Designed the embedded architecture that connects the Jetson computer, the LiDAR and the motor controllers
- Defined the CAN communication with the ODrive motor controllers
- Built the first Gazebo simulation of the base, with ROS2 control of its mecanum wheels
- Set up Docker to run it on CPU, GPU and CUDA machines

I graduated before the hardware was finished. The team built and programmed the final base, and FRIDA competed with it at RoboCup\@Home 2026 in South Korea.

What's next
-----------

I plan to rebuild this architecture as a digital twin in :doc:`Open Heavy Machinery <ohm>`, to test the base's firmware without the robot.

Links
-----

- `Base firmware and ROS2 interface <https://github.com/RoBorregos/home-custom-base>`__
- `FRIDA, the complete robot <https://github.com/RoBorregos/frida>`__
