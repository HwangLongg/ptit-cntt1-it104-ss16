import React from 'react';
import '../stype/Bai01.css';

const SubjectList: React.FC = () => {
  const subjects = ['Toán', 'Văn', 'Anh', 'Hóa', 'Sinh'];

  return (
    <div className="subject-container">
      <h2> 📚 Danh sách môn học</h2>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </div>
  );
};

export default SubjectList;
