Shelf picking for stores
========================

A person chooses a product on the screen, and the robot takes it off the shelf.

.. raw:: html

   <figure>
     <video class="square" controls muted loop playsinline preload="metadata" poster="../_static/images/shelf-poster.webp" aria-label="CALL-M picks a box from a store shelf">
       <source src="../_static/video/shelf-picking.mp4" type="video/mp4">
     </video>
     <figcaption>CALL-M picking from a shelf, sped up 3×.</figcaption>
   </figure>

I designed this pipeline from scratch at the CNRS-AIST Joint Robotics Laboratory in Tsukuba, and demonstrated it on the real robot. The goal was to reduce repetitive work in convenience stores without changing the store. The robot needs no previous model of the object.

How it works
------------

.. grid:: 1 1 2 2
   :gutter: 3

   .. grid-item::

      .. figure:: /_static/images/shelf-octomap.webp
         :alt: 3D occupancy map around the robot, in colored cubes

         First, the robot maps the obstacles around it.

   .. grid-item::

      .. figure:: /_static/images/shelf-selection.webp
         :alt: Point cloud of a shelf in RViz with one object highlighted

         Then the operator selects an object in RViz.

With the object selected, the robot does the rest:

1. A neural network proposes how to grasp it.
2. The arm plans its path, picks the object and drops it in the basket.

Results
-------

The robot completed **30 of 45 picks**. The closer the object was to the shelf edge, the better it worked:

.. list-table::
   :header-rows: 1

   * - Distance from the edge
     - Left
     - Center
     - Right
     - Total
   * - 0 cm
     - 5 of 5
     - 5 of 5
     - 4 of 5
     - **14 of 15**
   * - 8 cm
     - 3 of 5
     - 2 of 5
     - 4 of 5
     - **9 of 15**
   * - 15 cm
     - 2 of 5
     - 2 of 5
     - 3 of 5
     - **7 of 15**

Twelve of the failures happened while grasping, and the position error grew as the object sat deeper on the shelf. In the other three, the arm found no valid path.

Publication
-----------

*Development of a semi-autonomous manipulation pipeline for robotic shelf-picking operations.* First author, presented at IEEE/SICE SII 2026. :doc:`All publications </publications>`
