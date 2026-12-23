Maqueen_V5.I2CInit()
Maqueen_V5.motorRun(Maqueen_V5.Motors.All, Maqueen_V5.Dir.CW, 100)
Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
Maqueen_V5.servoRun(Maqueen_V5.Servos.S1, 90)
Maqueen_V5.patrolling(Maqueen_V5.Patrolling.ON)
Maqueen_V5.setRgblLed(Maqueen_V5.DirectionType.All, Maqueen_V5.CarLightColors.Red)
Maqueen_V5.setRgbBlink(Maqueen_V5.DirectionType.Left, 3, Maqueen_V5.SpeedGrade.speed1, Maqueen_V5.CarLightColors.Blue)
Maqueen_V5.setRgbchange(Maqueen_V5.DirectionType.Right, Maqueen_V5.SpeedGrade.speed2)
Maqueen_V5.setRgbOff(Maqueen_V5.DirectionType.All)
serial.writeLine(Maqueen_V5.readVersion())
serial.writeNumber(Maqueen_V5.Ultrasonic())
serial.writeNumber(Maqueen_V5.readPatrol(Maqueen_V5.Patrol.M))
serial.writeNumber(Maqueen_V5.readPatrolData(Maqueen_V5.Patrol.L))
serial.writeNumber(Maqueen_V5.readLightIntensity(Maqueen_V5.DirectionType2.Left))
serial.writeNumber(Maqueen_V5.getBatteryData(Maqueen_V5.BatteryType.Lithium))

// README example
function readmeExample() {
Maqueen_V5.I2CInit()
Maqueen_V5.setRgblLed(Maqueen_V5.DirectionType.All, Maqueen_V5.CarLightColors.Green)
basic.forever(function () {
    if (Maqueen_V5.Ultrasonic() < 10) {
        Maqueen_V5.motorStop(Maqueen_V5.Motors.All)
    } else {
        Maqueen_V5.motorRun(Maqueen_V5.Motors.All, Maqueen_V5.Dir.CW, 100)
    }
})
}

// v4 LED code, unchanged
maqueen.writeLED(maqueen.LED.LEDLeft, maqueen.LEDswitch.turnOn)
maqueen.writeLED(maqueen.LED.LEDRight, maqueen.LEDswitch.turnOn)
maqueen.writeLED(maqueen.LED.LEDLeft, maqueen.LEDswitch.turnOff)
maqueen.writeLED(maqueen.LED.LEDRight, maqueen.LEDswitch.turnOff)
