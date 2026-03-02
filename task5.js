class ElectricalAppliance {
  constructor(name, power) {
    this.name = name;
    this.power = power;
    this.isPlugged = false;
  }

  plugIn() {
    this.isPlugged = true;
    console.log(`${this.name} включен(а) в розетку.`);
  }

  unplug() {
    this.isPlugged = false;
    console.log(`${this.name} выключен(а) из розетки.`);
  }

  getPowerConsumption() {
    return this.isPlugged ? this.power : 0;
  }
}

class DeskLamp extends ElectricalAppliance {
  constructor(name, power, bulbType = 'LED', brightness = 50) {
    super(name, power);
    this.bulbType = bulbType;
    this.brightness = brightness;
  }

  adjustBrightness(level) {
    if (level >= 0 && level <= 100) {
      this.brightness = level;
      console.log(`Яркость лампы ${this.name} установлена на ${this.brightness}%`);
    } else {
      console.log('Яркость должна быть от 0 до 100%');
    }
  }

  getPowerConsumption() {
    if (!this.isPlugged) return 0;
    return this.power * (this.brightness / 100);
  }

  changeBulb(newBulbType) {
    this.bulbType = newBulbType;
    console.log(`В лампе ${this.name} установлена лампочка типа ${this.bulbType}`);
  }
}

class Computer extends ElectricalAppliance {
  constructor(name, power, cpuCores = 4, ramSize = 8) {
    super(name, power);
    this.cpuCores = cpuCores;
    this.ramSize = ramSize;
    this.cpuLoad = 10;
  }

  runTask(taskName) {
    if (!this.isPlugged) {
      console.log(`Невозможно запустить задачу "${taskName}". Компьютер выключен.`);
      return;
    }
    
    this.cpuLoad = Math.min(100, this.cpuLoad + 25);
    console.log(`Запущена задача "${taskName}". Загрузка CPU: ${this.cpuLoad}%`);
  }

  getPowerConsumption() {
    if (!this.isPlugged) return 0;
    const loadFactor = 0.5 + (this.cpuLoad / 200);
    return this.power * loadFactor;
  }

  upgradeRam(additionalRam) {
    this.ramSize += additionalRam;
    console.log(`RAM компьютера ${this.name} увеличена до ${this.ramSize} ГБ`);
  }
}

console.log('=== ЗАДАНИЕ 5: ЭЛЕКТРОПРИБОРЫ (КЛАССЫ) ===');

const lamp2 = new DeskLamp('LED лампа', 35, 'LED', 40);
const computer2 = new Computer('Рабочая станция', 550, 6, 32);

lamp2.plugIn();
lamp2.adjustBrightness(90);
lamp2.changeBulb('Люминесцентная');
console.log(`Потребление лампы: ${lamp2.getPowerConsumption().toFixed(1)} Вт`);

computer2.plugIn();
computer2.runTask('Компиляция кода');
computer2.upgradeRam(16);
console.log(`Потребление компьютера: ${computer2.getPowerConsumption().toFixed(1)} Вт`);

const totalPower2 = lamp2.getPowerConsumption() + computer2.getPowerConsumption();
console.log(`Общее потребление: ${totalPower2.toFixed(1)} Вт`);

computer2.unplug();
computer2.runTask('Обновление системы');