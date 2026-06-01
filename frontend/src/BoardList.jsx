import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BoardList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 페이징 관련 상태
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPosts, setTotalPosts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // 검색 관련 상태 (입력 중인 값)
  const [searchType, setSearchType] = useState('title');
  const [keyword, setKeyword] = useState('');

  // 검색이 실행될 때의 고정된 상태 (페이지 이동 시 검색어 유지용)
  const [activeSearchType, setActiveSearchType] = useState('title');
  const [activeKeyword, setActiveKeyword] = useState('');

  const navigate = useNavigate();
  
  const fetchBoardData = async (currentPage, currentLimit, type, kw) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3000/api/board`, {
        params: {
          page: currentPage,
          limit: currentLimit,
          searchType: type,
          keyword: kw
        }
      });
      setPosts(response.data.posts);
      setTotalPosts(response.data.totalCount);
      setTotalPages(Math.ceil(response.data.totalCount / currentLimit));
    } catch (error) {
      console.error('데이터를 불러오는데 실패했습니다.', error);
    } finally {
      setLoading(false);
    }
  };

  // 페이지나 보기 개수, 활성화된 검색 조건이 바뀔 때마다 데이터를 새로 가져옴
  useEffect(() => {
    fetchBoardData(page, limit, activeSearchType, activeKeyword);
  }, [page, limit, activeSearchType, activeKeyword]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearchType(searchType);
    setActiveKeyword(keyword);
    setPage(1); // 검색 시 무조건 1페이지로 돌아감
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="board-container">
      <div className="header">
        <h1>✨ 인하공전 게시판</h1>
        <div className="header-actions">
          <span className="total-posts">Total: {totalPosts} posts</span>
          <button className="btn btn-primary" onClick={() => navigate('/create')}>+ 새 글 쓰기</button>
        </div>
      </div>

      <div className="controls-bar">
        {/* 개수 보기 드롭다운 */}
        <div className="limit-selector">
          <select value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}>
            <option value={10}>10개씩 보기</option>
            <option value={50}>50개씩 보기</option>
            <option value={100}>100개씩 보기</option>
          </select>
        </div>

        {/* 검색 UI */}
        <form className="search-form" onSubmit={handleSearch}>
          <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
            <option value="title">제목</option>
            <option value="content">내용</option>
            <option value="author">글쓴이</option>
          </select>
          <input 
            type="text" 
            placeholder="검색어를 입력하세요..." 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit" className="btn btn-secondary">검색</button>
        </form>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>번호</th>
              <th>제목</th>
              <th>작성자</th>
              <th>작성일</th>
              <th>조회수</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>데이터를 불러오는 중입니다...</td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>검색 결과가 없습니다.</td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} onClick={() => navigate(`/post/${post.id}`)}>
                  <td>{post.id}</td>
                  <td className="td-title">{post.title}</td>
                  <td className="td-author">{post.author}</td>
                  <td className="td-date">{formatDate(post.created_at)}</td>
                  <td className="td-views">{post.views || 0}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 페이징 (Paging) UI */}
      {totalPages > 0 && (
        <div className="pagination">
          <button 
            className="page-btn" 
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
          >
            &laquo;
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              className={`page-btn ${page === pageNum ? 'active' : ''}`}
              onClick={() => handlePageChange(pageNum)}
            >
              {pageNum}
            </button>
          ))}

          <button 
            className="page-btn" 
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default BoardList;
