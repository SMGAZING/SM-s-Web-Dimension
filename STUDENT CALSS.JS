// Create a class Student with name, student_class,division
// and marks as properties
class Student {
    constructor(name, student_class, division, marks) {
        this.name = name;
        this.student_class = student_class;
        this.division = division;
        this.marks = marks;
    }

    // return total by calling student.total()
    total() {
        return this.marks.reduce((sum, mark) => sum + mark, 0);
    }
}

const student = new Student("Joe", 10, "D", [10, 15, 25, 22, 20]);
console.log(student.total());

const student2 = new Student("Alice", 9, "A", [12, 18, 20, 25, 15]);
console.log(student2.total());

const student3 = new Student("Bob", 11, "B", [8, 10, 15, 12, 10]);
console.log(student3.total());