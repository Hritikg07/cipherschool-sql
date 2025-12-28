import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import '../styles/AssignmentAttempt.scss';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const AssignmentAttempt = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hint, setHint] = useState(null);
  const [loadingHint, setLoadingHint] = useState(false);
  const [activeTab, setActiveTab] = useState('question');

  const fetchAssignment = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/assignments/${id}`);
      setAssignment(response.data);
    } catch (err) {
      console.error('Error fetching assignment:', err);
      setError('Failed to load assignment');
    }
  }, [id]);

  useEffect(() => {
    fetchAssignment();
  }, [fetchAssignment]);

  const handleExecute = async () => {
    if (!query.trim()) {
      setError('Please enter a SQL query');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/query/execute`, {
        query,
        assignmentId: id,
      });

      if (response.data.success) {
        setResults(response.data);
      } else {
        setError(response.data.error || 'Query execution failed');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to execute query');
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGetHint = async () => {
    setLoadingHint(true);
    setHint(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/hints`, {
        assignmentId: id,
        userQuery: query || null,
        errorMessage: error || null,
      });

      setHint(response.data.hint);
    } catch (err) {
      console.error('Error getting hint:', err);
      setHint('Failed to get hint. Please try again.');
    } finally {
      setLoadingHint(false);
    }
  };

  if (!assignment) {
    return (
      <div className="assignment-attempt assignment-attempt--loading">
        <div className="assignment-attempt__spinner">Loading assignment...</div>
      </div>
    );
  }

  return (
    <div className="assignment-attempt">
      <div className="assignment-attempt__header">
        <button 
          className="assignment-attempt__back-button"
          onClick={() => navigate('/')}
        >
          ← Back to Assignments
        </button>
        <h2 className="assignment-attempt__title">{assignment.title}</h2>
        <span className={`assignment-attempt__difficulty assignment-attempt__difficulty--${assignment.difficulty.toLowerCase()}`}>
          {assignment.difficulty}
        </span>
      </div>

      <div className="assignment-attempt__content">
        <div className="assignment-attempt__left-panel">
          <div className="assignment-attempt__tabs">
            <button
              className={`assignment-attempt__tab ${activeTab === 'question' ? 'assignment-attempt__tab--active' : ''}`}
              onClick={() => setActiveTab('question')}
            >
              Question
            </button>
            <button
              className={`assignment-attempt__tab ${activeTab === 'data' ? 'assignment-attempt__tab--active' : ''}`}
              onClick={() => setActiveTab('data')}
            >
              Sample Data
            </button>
          </div>

          <div className="assignment-attempt__panel-content">
            {activeTab === 'question' && (
              <div className="assignment-attempt__question">
                <h3 className="assignment-attempt__question-title">Assignment Question</h3>
                <p className="assignment-attempt__question-text">{assignment.question}</p>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="assignment-attempt__sample-data">
                <h3 className="assignment-attempt__sample-data-title">Sample Data</h3>
                {Object.entries(assignment.sampleData || {}).map(([tableName, tableData]) => (
                  <div key={tableName} className="assignment-attempt__table-section">
                    <h4 className="assignment-attempt__table-name">{tableName}</h4>
                    <div className="assignment-attempt__schema">
                      <strong>Schema:</strong>
                      <pre className="assignment-attempt__schema-code">
                        {JSON.stringify(tableData.schema, null, 2)}
                      </pre>
                    </div>
                    <div className="assignment-attempt__sample-rows">
                      <strong>Sample Rows:</strong>
                      <div className="assignment-attempt__table-wrapper">
                        <table className="assignment-attempt__table">
                          <thead>
                            <tr>
                              {tableData.sampleRows && tableData.sampleRows.length > 0 &&
                                Object.keys(tableData.sampleRows[0]).map((key) => (
                                  <th key={key}>{key}</th>
                                ))}
                            </tr>
                          </thead>
                          <tbody>
                            {tableData.sampleRows?.slice(0, 5).map((row, idx) => (
                              <tr key={idx}>
                                {Object.values(row).map((value, valIdx) => (
                                  <td key={valIdx}>{String(value)}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="assignment-attempt__right-panel">
          <div className="assignment-attempt__editor-section">
            <div className="assignment-attempt__editor-header">
              <h3 className="assignment-attempt__editor-title">SQL Editor</h3>
              <button
                className="assignment-attempt__hint-button"
                onClick={handleGetHint}
                disabled={loadingHint}
              >
                {loadingHint ? 'Loading...' : 'Get Hint'}
              </button>
            </div>
            {hint && (
              <div className="assignment-attempt__hint">
                <strong>💡 Hint:</strong> {hint}
              </div>
            )}
            <div className="assignment-attempt__editor-wrapper">
              <Editor
                height="300px"
                defaultLanguage="sql"
                value={query}
                onChange={(value) => setQuery(value || '')}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: 'on',
                }}
              />
            </div>
            <button
              className="assignment-attempt__execute-button"
              onClick={handleExecute}
              disabled={loading}
            >
              {loading ? 'Executing...' : 'Execute Query'}
            </button>
          </div>

          <div className="assignment-attempt__results-section">
            <h3 className="assignment-attempt__results-title">Query Results</h3>
            {error && (
              <div className="assignment-attempt__error">
                <strong>Error:</strong> {error}
              </div>
            )}
            {results && (
              <div className="assignment-attempt__results-content">
                <div className="assignment-attempt__results-info">
                  {results.rowCount} row(s) returned
                </div>
                <div className="assignment-attempt__results-table-wrapper">
                  <table className="assignment-attempt__results-table">
                    <thead>
                      <tr>
                        {results.columns.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {results.rows.map((row, idx) => (
                        <tr key={idx}>
                          {results.columns.map((col) => (
                            <td key={col}>{String(row[col] ?? 'NULL')}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {!results && !error && (
              <div className="assignment-attempt__results-placeholder">
                Execute a query to see results here
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentAttempt;

