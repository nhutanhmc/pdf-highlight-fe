// src/components/Sidebar/Sidebar.tsx
import React from 'react';
import type { ChangeEvent } from 'react';
import type { Highlight, RelatedResult, HighlightArea } from '../../types';
import './Sidebar.css';

interface SidebarProps {
    highlights: Highlight[];
    relatedResults: RelatedResult[];
    isLoading: boolean;
    onFindRelated: (text: string) => void;
    onJump: (area: HighlightArea) => void;
    onFileUpload: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ highlights, relatedResults, isLoading, onFindRelated, onJump, onFileUpload }) => {
    return (
        <div className="sidebar">
            <div style={{ marginBottom: '20px' }}>
                <label className="btn btn-primary" style={{ display: 'block', textAlign: 'center', cursor: 'pointer', backgroundColor: '#0f172a' }}>
                    + Tải lên PDF
                    <input 
                        type="file" 
                        accept="application/pdf" 
                        style={{ display: 'none' }} 
                        onChange={onFileUpload} 
                    />
                </label>
            </div>

            <hr />

            <h3>Highlights</h3>
            {highlights.length === 0 && <p className="empty-text">Hãy bôi đen văn bản trong PDF.</p>}
            
            <div className="list-container">
                {highlights.map(h => (
                    <div key={h.id} className="card highlight-card">
                        <p className="text-content">"{h.content}"</p>
                        <button className="btn btn-primary" onClick={() => onFindRelated(h.content)}>
                            Find Related
                        </button>
                    </div>
                ))}
            </div>

            <hr />

            <h3>Related Results</h3>
            {isLoading && <p className="loading-text">Đang tìm kiếm...</p>}
            {!isLoading && relatedResults.length === 0 && highlights.length > 0 && (
                <p className="empty-text">Không có kết quả liên quan.</p>
            )}
            
            <div className="list-container">
                {relatedResults.map((res, index) => (
                    <div key={index} className="card result-card">
                        <span className="badge">Page {res.pageNumber}</span>
                        <p className="snippet">{res.snippet}...</p>
                        <button className="btn btn-secondary" onClick={() => onJump(res.area)}>
                            Jump
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;