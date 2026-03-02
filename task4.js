function ElectricalAppliance(name, power) {
  this.name = name;
  this.power = power;
  this.isPlugged = false;
}

ElectricalAppliance.prototype.plugIn = function() {
  this.isPlugged = true;
  console.log(`${this.name} включен(а) в розетку.`);
};

ElectricalAppliance.prototype.unplug = function() {
  this.isPlugged = false;
  console.log(`${this.name} выключен(а) из розетки.`);
};

ElectricalAppliance.prototype.getPowerConsumption = function() {
  return this.isPlugged ? this.power : 0;
};

function DeskLamp(name, power, bulbType = 'LED', brightness = 50) {
  ElectricalAppliance.call(this, name, power);
  this.bulbType = bulbType;
  this.brightness = brightness;
}

DeskLamp.prototype = Object.create(ElectricalAppliance.prototype);
DeskLamp.prototype.constructor = DeskLamp;

DeskLamp.prototype.adjustBrightness = function(level) {
  if (level >= 0 && level <= 100) {
    this.brightness = level;
    console.log(`Яркость лампы ${this.name} установлена на ${this.brightness}%`);
  } else {
    console.log('Яркость должна быть от 0 до 100%');
  }
};

DeskLamp.prototype.getPowerConsumption = function() {
  if (!this.isPlugged) return 0;
  return this.power * (this.brightness / 100);
};

function Computer(name, power, cpuCores = 4, ramSize = 8) {
  ElectricalAppliance.call(this, name, power);
  this.cpuCores = cpuCores;
  this.ramSize = ramSize;
  this.cpuLoad = 10;
}

Computer.prototype = Object.create(ElectricalAppliance.prototype);
Computer.prototype.constructor = Computer;

Computer.prototype.runTask = function(taskName) {
  if (!this.isPlugged) {
    console.log(`Невозможно запустить задачу "${taskName}". Компьютер выключен.`);
    return;
  }
  
  this.cpuLoad = Math.min(100, this.cpuLoad + 25);
  console.log(`Запущена задача "${taskName}". Загрузка CPU: ${this.cpuLoad}%`);
};

Computer.prototype.getPowerConsumption = function() {
  if (!this.isPlugged) return 0;
  const loadFactor = 0.5 + (this.cpuLoad / 200);
  return this.power * loadFactor;
};

console.log('=== ЗАДАНИЕ 4: ЭЛЕКТРОПРИБОРЫ (ПРОТОТИПЫ) ===');

const lamp = new DeskLamp('Настольная лампа IKEA', 40, 'LED', 30);
const computer = new Computer('Игровой ПК', 600, 8, 16);

lamp.plugIn();
lamp.adjustBrightness(75);
console.log(`Потребление лампы: ${lamp.getPowerConsumption().toFixed(1)} Вт`);

computer.plugIn();
computer.runTask('Рендеринг видео');
console.log(`Потребление компьютера: ${computer.getPowerConsumption().toFixed(1)} Вт`);

const totalPower = lamp.getPowerConsumption() + computer.getPowerConsumption();
console.log(`Общее потребление: ${totalPower.toFixed(1)} Вт`);

computer.unplug();
console.log(`Потребление компьютера после выключения: ${computer.getPowerConsumption()} Вт`);