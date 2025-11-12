class Person {
    constructor (firstName, lastName, age, height, nickname) {
        this.firstName = firstName,
        this.lastName = lastName,
        this.age = age,
        this.height = height,
        this.nickname = nickname
    }

    Introduce(){
        console.log(`Hi, my name is ${this.firstName} and I am ${this.age} years old`)
    }
}



class Student extends Person {
    constructor(firstName, lastName, age, height, nickname, studentId){
    super(firstName, lastName, age, height, nickname);
    this.studentId = studentId;
    }

        Introduce(){
        console.log(`Hi, my name is ${this.firstName} ${this.lastName} and I am ${this.age} years old. My student ID is ${this.studentId}`)
    }

        study(){
        console.log(`${this.firstName} ${this.lastName} is studying hard for exams`)
    }
}

const student1 = new Student ("John", "Michaelson", 19, 1.75, "ankara messi", "STU001")
const student2 = new Student ("Biz", "Johnson", 22, 1.50, "little man", "STU002" )
const student3 = new Student ("Nancy", "Opotu", 18, 1.60, "tom girl", "STU003" )

student1.Introduce();
student1.study();

const students = [student1, student2, student3]

const allStudents = students.map((student) => {
    return {firstName: student.firstName, lastName: student.lastName, age: student.age, studentId: student.studentId}
})
console.log( "All Students:", allStudents)

const checkAge = 18;
const adult = students.filter((student) => {
    return student.age > checkAge
})
const adultNames = adult.map((student) => {
    return student.firstName + " " + student.lastName
})
console.log(`Students above ${checkAge}: \n`, adultNames)

const checkStudentId = "STU003"
const searchStudent = students.find((student) => {
    return student.studentId === checkStudentId
})
console.log(`Search result for ID ${checkStudentId}: \n`, searchStudent.firstName + " " + searchStudent.lastName, "found!" )

