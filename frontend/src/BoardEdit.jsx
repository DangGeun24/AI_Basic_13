import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BoardEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    // 기존 글 데이터 불러오기
    const fetchPost = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/board/${id}`);
        setFormData({ title: response.data.title, content: response.data.content });
      } catch (error) {
        console.error('글 조회 실패:', error);
        alert('글을 불러오는데 실패했습니다.');
        navigate('/');
      }
    };
    fetchPost();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/board/${id}`, formData);
      alert('게시글이 수정되었습니다!');
      navigate(`/post/${id}`); // 수정 후 상세 보기 페이지로 이동
    } catch (error) {
      console.error('글 수정 실패:', error);
      alert('글 수정에 실패했습니다.');
    }
  };

  return (
    <div className="board-container form-container">
      <div className="header">
        <h1>✨ 글 수정</h1>
      </div>
      <form onSubmit={handleSubmit} className="board-form">
        <div className="form-group">
          <label>제목</label>
          <input 
            type="text" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>내용</label>
          <textarea 
            name="content" 
            value={formData.content} 
            onChange={handleChange} 
            required 
            rows="8"
          ></textarea>
        </div>
        <div className="button-group">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(`/post/${id}`)}>취소</button>
          <button type="submit" className="btn btn-primary">수정 완료</button>
        </div>
      </form>
    </div>
  );
};

export default BoardEdit;
