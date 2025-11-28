import React, { useState } from "react";

const StudentMarksTable = () => {
  const initialData = [
    { id: 1, name: "Alice", subject: "Math", score: 85 },
    { id: 2, name: "Bob", subject: "Science", score: 72 },
    { id: 3, name: "Charlie", subject: "English", score: 90 },
    { id: 4, name: "David", subject: "Math", score: 60 },
    { id: 5, name: "Eva", subject: "Science", score: 95 },
  ];

  const [data] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [filterSubject, setFilterSubject] = useState("");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const order = sortConfig.direction === "asc" ? 1 : -1;
    if (a[sortConfig.key] < b[sortConfig.key]) return -1 * order;
    if (a[sortConfig.key] > b[sortConfig.key]) return 1 * order;
    return 0;
  });

  const filteredData = sortedData.filter((student) => {
    const subjectMatch = filterSubject
      ? student.subject.toLowerCase() === filterSubject.toLowerCase()
      : true;
    const minMatch = minScore ? student.score >= parseInt(minScore) : true;
    const maxMatch = maxScore ? student.score <= parseInt(maxScore) : true;
    return subjectMatch && minMatch && maxMatch;
  });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Student Marks Table</h2>
      <div style={{ marginBottom: "15px" }}>
        <label>
          Filter by Subject:
          <input
            type="text"
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            placeholder="e.g. Math"
          />
        </label>
        <label style={{ marginLeft: "10px" }}>
          Min Score:
          <input
            type="number"
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
          />
        </label>
        <label style={{ marginLeft: "10px" }}>
          Max Score:
          <input
            type="number"
            value={maxScore}
            onChange={(e) => setMaxScore(e.target.value)}
          />
        </label>
      </div>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>Name ⬍</th>
            <th onClick={() => handleSort("subject")}>Subject ⬍</th>
            <th onClick={() => handleSort("score")}>Score ⬍</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.subject}</td>
                <td>{student.score}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No results found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentMarksTable;