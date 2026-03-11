type StudentListProps = {
  students: string[];
};

function StudentList({ students }: StudentListProps) {
  return (
    <ul className="student-list">
      {students.map((student) => (
        <li key={student}>{student}</li>
      ))}
    </ul>
  );
}

export default StudentList;