function printOwnProperties(obj) {
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      console.log(`Ключ: ${key}, Значение: ${obj[key]}`);
    }
  }
}

const person = { name: 'Иван', age: 30 };
const student = Object.create(person);
student.university = 'МГУ';
student.course = 3;

console.log('Собственные свойства student:');
printOwnProperties(student);