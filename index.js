function getStudentDetails(students) {
    return students.map(({name,age,grade})=>{
        return `${name}${age}${grade}`;
    });
}
const students=[
    {name:"anjana",age:"19",grade:"A"},
    {name:"anu",age:"19",grade:"B"}
];
console.log(getStudentDetails(students));

module.exports = getStudentDetails;
    
