const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// 미들웨어 설정
app.use(cors());
app.use(express.json());

// DB Connection Pool 생성
// PDF 3페이지에 따르면 root 비밀번호는 'inhatc', 데이터베이스 스키마는 'inhatc' 입니다.
const pool = mysql.createPool({ 
  host: 'localhost',
  user: 'root',
  password: 'inhatc', // 학생 분께서 설정하신 비밀번호가 맞는지 확인해 주세요
  database: 'inhatc'
});

// 게시글 목록 조회 API 구현 (GET /api/board)
app.get('/api/board', (req, res) => {
  const page = parseInt(req.query.page) || 1; 
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  const searchType = req.query.searchType || 'title'; // title, content, author
  const keyword = req.query.keyword || '';

  let countSql = "SELECT COUNT(*) as count FROM boardb";
  let dataSql = "SELECT * FROM boardb";
  let params = [];

  // 검색어가 있을 경우 조건 추가
  if (keyword) {
    const whereClause = ` WHERE ?? LIKE ?`;
    countSql += whereClause;
    dataSql += whereClause;
    params.push(searchType, '%' + keyword + '%');
  }

  dataSql += " ORDER BY id DESC LIMIT ? OFFSET ?";

  pool.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ error: "데이터베이스 에러가 발생했습니다." });
    
    const totalCount = countResult[0].count;

    // limit, offset 파라미터를 배열 끝에 추가
    const dataParams = [...params, limit, offset];
    
    pool.query(dataSql, dataParams, (err, results) => {
      if (err) return res.status(500).json({ error: "데이터베이스 에러가 발생했습니다." });
      res.json({ posts: results, totalCount });
    });
  });
});

// 2. 게시글 상세 조회 API (GET /api/board/:id)
app.get('/api/board/:id', (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM boardb WHERE id = ?";
  pool.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: "DB 에러" });
    if (results.length === 0) return res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
    
    // 상세 조회 시 조회수(views) 증가
    pool.query("UPDATE boardb SET views = views + 1 WHERE id = ?", [id]);
    res.json(results[0]);
  });
});

// 3. 게시글 생성 API (POST /api/board)
app.post('/api/board', (req, res) => {
  const { title, content, author } = req.body;
  const sql = "INSERT INTO boardb (title, content, author) VALUES (?, ?, ?)";
  pool.query(sql, [title, content, author], (err, results) => {
    if (err) return res.status(500).json({ error: "DB 에러" });
    res.status(201).json({ message: "게시글이 등록되었습니다.", insertId: results.insertId });
  });
});

// 4. 게시글 수정 API (PUT /api/board/:id)
app.put('/api/board/:id', (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const sql = "UPDATE boardb SET title = ?, content = ? WHERE id = ?";
  pool.query(sql, [title, content, id], (err, results) => {
    if (err) return res.status(500).json({ error: "DB 에러" });
    res.json({ message: "게시글이 수정되었습니다." });
  });
});

// 5. 게시글 삭제 API (DELETE /api/board/:id)
app.delete('/api/board/:id', (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM boardb WHERE id = ?";
  pool.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: "DB 에러" });
    res.status(204).send(); // 204 No Content
  });
});

// 서버 시작
app.listen(port, () => {
  console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});
