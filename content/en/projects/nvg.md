---
description: Night vision without an image intensifier tube. A Raspberry Pi adds up noisy camera frames and shows the result on a small round display in front of the eye.
---

![Version 4.1, from the front](/projects/nvg/worn-front.webp) ![The board and the battery sit at the back](/projects/nvg/worn-back.webp)

There is no image intensifier tube in this one. A Raspberry Pi reads a camera with an F1.2 lens and draws on a 1.28-inch round display in front of the eye. In a dark room a single frame from that camera is almost all noise, so most of the work is in the software.

<!-- compare -->

The program measures how far the head has turned, lines each new frame up with the old ones and keeps adding them. Anything that stands still builds up, even while the head is moving. Where something moves, the old frames are dropped. That is the hard part: the easiest way to get a clean picture is to erase the person walking through it.

The scene and the noise above are real recordings from this camera. The head motion and the person are simulated, so that every version can be tested on exactly the same frames.

## The body

![Inside a tube: lens, camera, display, eyepiece](/projects/nvg/tube.webp) ![The same tube, taken apart](/projects/nvg/tube-parts.webp)

Two mirrored tubes hang from a forehead plate that takes either a head strap or hooks for a helmet. The Raspberry Pi and the battery sit at the back of the head and balance the front.

Every cable lies in a channel under a cover, so nothing has to be threaded through a hole. The bought parts, the screws and the cables are in the model too. That way I can check, before printing, that each part can really be put in. By calculation the whole thing weighs about 940 g, which is not light.

## Where it stands

- **On my desk:** a Raspberry Pi 4, the camera and the display run version 0.5 at 15 frames per second in a dark room.
- **On a PC:** version 0.6, the one in the picture above, is tested with real recordings. It hasn't run on the Pi yet.
- **Drawn:** this body is designed but not printed. An earlier one with a single tube is partly printed.
- **Next:** measure 0.6 on the Pi, try half-metre cables, then wear it outside at night.
