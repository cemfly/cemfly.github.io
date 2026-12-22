---
description: Nachtsicht ohne Bildverstärkerröhre. Ein Raspberry Pi summiert verrauschte Kamerabilder und zeigt das Ergebnis auf einem kleinen runden Display vor dem Auge.
---

![Version 4.1 von vorne](/projects/nvg/worn-front.webp) ![Platine und Akku sitzen hinten](/projects/nvg/worn-back.webp)

In diesem Gerät steckt keine Bildverstärkerröhre. Ein Raspberry Pi liest eine Kamera mit F1.2-Objektiv aus und zeichnet auf ein rundes 1,28-Zoll-Display direkt vor dem Auge. In einem dunklen Raum besteht ein einzelnes Bild dieser Kamera fast nur aus Rauschen, deshalb steckt die meiste Arbeit in der Software.

<!-- compare -->

Das Programm misst, wie weit sich der Kopf gedreht hat, legt jedes neue Bild passend über die alten und summiert weiter. Alles, was stillsteht, wird dabei immer deutlicher, auch wenn sich der Kopf bewegt. Wo sich etwas bewegt, werden die alten Bilder verworfen. Das ist der schwierige Teil: Am einfachsten bekommt man ein sauberes Bild, indem man den Menschen löscht, der gerade hindurchläuft.

Szene und Rauschen oben sind echte Aufnahmen dieser Kamera. Kopfbewegung und Person sind simuliert, damit jede Version mit genau denselben Bildern getestet werden kann.

## Das Gehäuse

![Im Tubus: Objektiv, Kamera, Display, Okular](/projects/nvg/tube.webp) ![Derselbe Tubus, zerlegt](/projects/nvg/tube-parts.webp)

Zwei spiegelgleiche Tuben hängen an einer Stirnplatte, an die entweder ein Kopfband oder Haken für einen Helm passen. Raspberry Pi und Akku sitzen am Hinterkopf und gleichen das Gewicht vorne aus.

Alle Kabel liegen in Kanälen mit Deckel, keines muss durch ein Loch gefädelt werden. Auch die gekauften Teile, die Schrauben und die Kabel sind im Modell. So sehe ich schon vor dem Drucken, ob sich jedes Teil wirklich einbauen lässt. Rechnerisch wiegt alles zusammen etwa 940 g, leicht ist das nicht.

## Stand der Dinge

- **Auf meinem Schreibtisch:** Raspberry Pi 4, Kamera und Display laufen in einem dunklen Raum mit Version 0.5 und 15 Bildern pro Sekunde.
- **Am PC:** Version 0.6, von der das Bild oben stammt, ist mit echten Aufnahmen getestet. Auf dem Pi lief sie noch nicht.
- **Gezeichnet:** Dieses Gehäuse ist konstruiert, aber noch nicht gedruckt. Ein früheres mit nur einem Tubus ist teilweise gedruckt.
- **Als Nächstes:** 0.6 auf dem Pi messen, halbmeterlange Kabel ausprobieren und das Gerät dann nachts draußen tragen.
