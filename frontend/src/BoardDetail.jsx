import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BoardDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/board/${id}`);
        setPost(response.data);
      } catch (error) {
        console.error('글 조회 실패:', error);
        alert('글을 불러오는데 실패했습니다.');
        navigate('/');
      }
    };
    fetchPost();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      try {
        await axios.delete(`http://localhost:3000/api/board/${id}`);
        alert('게시글이 삭제되었습니다.');
        navigate('/');
      } catch (error) {
        console.error('글 삭제 실패:', error);
        alert('삭제에 실패했습니다.');
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  if (!post) return <div className="board-container"><div className="loading">로딩 중...</div></div>;

  return (
    <div className="board-container detail-container">
      <div className="detail-header">
        <h1>{post.title}</h1>
        <div className="detail-meta">
          <span>작성자: {post.author}</span>
          <span>작성일: {formatDate(post.created_at)}</span>
          <span>조회수: {post.views}</span>
        </div>
      </div>
      <div className="detail-content">
        {post.content.split('\n').map((line, i) => (
          <span key={i}>{line}<br/></span>
        ))}
      </div>
      <div className="button-group detail-actions">
        <button className="btn btn-secondary" onClick={() => navigate('/')}>목록으로</button>
        <div className="right-actions">
          <button className="btn btn-primary" onClick={() => navigate(`/edit/${id}`)}>수정</button>
          <button className="btn btn-danger" onClick={handleDelete}>삭제</button>
        </div>
      </div>
    </div>
  );
};

export default BoardDetail;
