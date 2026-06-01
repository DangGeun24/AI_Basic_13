import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BoardCreate = () => {
  const [formData, setFormData] = useState({ title: '', content: '', author: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/board', formData);
      alert('게시글이 등록되었습니다!');
      navigate('/'); // 등록 후 목록으로 이동
    } catch (error) {
      console.error('글 작성 실패:', error);
      alert('글 작성에 실패했습니다.');
    }
  };

  return (
    <div className="board-container form-container">
      <div className="header">
        <h1>✨ 새 글 작성</h1>
      </div>
      <form onSubmit={handleSubmit} className="board-form">
        <div className="form-group">
          <label>제목</label>
          <input 
            type="text" 
            name="title" 
            placeholder="게시글 제목을 입력하세요" 
            value={formData.title} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>작성자</label>
          <input 
            type="text" 
            name="author" 
            placeholder="작성자 이름을 입력하세요" 
            value={formData.author} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>내용</label>
          <textarea 
            name="content" 
            placeholder="게시글 내용을 입력하세요" 
            value={formData.content} 
            onChange={handleChange} 
            required 
            rows="8"
          ></textarea>
        </div>
        <div className="button-group">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>취소</button>
          <button type="submit" className="btn btn-primary">등록 완료</button>
        </div>
      </form>
    </div>
  );
};

export default BoardCreate;
