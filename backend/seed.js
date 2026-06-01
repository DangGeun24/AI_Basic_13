const mysql = require('mysql2');

const pool = mysql.createPool({ 
  host: 'localhost',
  user: 'root',
  password: 'inhatc', // 비밀번호
  database: 'inhatc'  // 스키마명
});

// 더미 데이터 100개 생성 (PDF 9페이지 참고)
let dummyData = []; 
for(let i=1; i<=100; i++) {
  dummyData.push([
    `테스트 제목 ${i}`,
    `테스트 내용입니다. ${i}`,
    `학생${i}`
  ]);
}

// Bulk Insert를 사용하여 한 번에 삽입
const sql = "INSERT INTO boardb (title, content, author) VALUES ?"; // 테이블명 boardb로 수정
pool.query(sql, [dummyData], (err, results) => {
  if (err) {
    console.error("데이터 삽입 에러:", err);
  } else {
    console.log("더미 데이터 100개가 성공적으로 삽입되었습니다!");
  }
  pool.end(); // 작업 완료 후 연결 종료
});
