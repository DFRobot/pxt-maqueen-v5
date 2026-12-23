# Maqueen V5

MakeCode extension for Maqueen V5: motors, servos, ultrasonic sensor, line sensors, line patrol, RGB car lights, light sensor and battery level.

## Basic usage

```blocks
Maqueen_V5.I2CInit()
Maqueen_V5.setRgblLed(Maqueen_V5.DirectionType.All, Maqueen_V5.CarLightColors.Green)
basic.forever(function () {
    if (Maqueen_V5.Ultrasonic() < 10) {
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    } else {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.All, Maqueen_V5.Dir.CW, 100)
    }
})
```

## Compatible with the Maqueen V4 LED block

The V4 LED block also works with this extension: turning a light on shows red on the RGB car light. Use this extension instead of the V4 one; the two cannot be added to the same project.

```blocks
maqueen.writeLED(maqueen.LED.LEDLeft, maqueen.LEDswitch.turnOn)
```

## License

MIT

Copyright (c) 2018, microbit/micropython Chinese community

## Supported targets

* for PXT/microbit

```package
maqueenV5=github:DFRobot/pxt-maqueen-v5
```
