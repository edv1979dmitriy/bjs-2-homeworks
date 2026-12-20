function Student(name, gender, age) {
  this.name = name;
  this.gender = gender;
  this.age = age;
  this.marks = [];
}

let student1 = new Student("Ольга Петрова", "жен", 20);
let student2 = new Student("Виктор Обухов", "муж", 19);
let student3 = new Student("Ирина Иванова", "жен", 20);
let student4 = new Student("Пётр Васильев", "муж", 21);

Student.prototype.setSubject = function (subjectName) {
  this.subject = subjectName;
}

Student.prototype.addMarks = function (...marks) {
  if ("marks" in this) {
    this.marks.push(...marks);
  } else {
    return 0;
  }
}

Student.prototype.getAverage = function () {
  if ("marks" in this && this.marks.length !== 0) {
   const summa = this.marks.reduce((sum, mark) => sum + mark, 0);
   return summa / this.marks.length;
  } else {
    return 0;
  }
}

Student.prototype.exclude = function (reason) {
  this.excluded = reason;
  delete this.subject;
  delete this.marks;
}