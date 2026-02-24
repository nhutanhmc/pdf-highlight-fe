// src/App.tsx
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import PDFViewerComponent from './components/PDFViewer/PDFViewer';
import { findRelatedText } from './services/api';
import type { Highlight, RelatedResult, HighlightArea } from './types';
import './index.css';

function App() {
    const [highlights, setHighlights] = useState<Highlight[]>([]);
    const [relatedResults, setRelatedResults] = useState<RelatedResult[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [jumpTarget, setJumpTarget] = useState<HighlightArea | null>(null);
    const [fileUrl, setFileUrl] = useState<string | null>(null);
    
    // <--- THÊM MỚI: State lưu lại đối tượng File thật để gửi cho BE
    const [pdfFile, setPdfFile] = useState<File | null>(null); 

    const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type === 'application/pdf') {
            const url = URL.createObjectURL(file);
            setFileUrl(url); 
            setPdfFile(file); // <--- THÊM MỚI: Lưu trữ file gốc
            setHighlights([]); 
            setRelatedResults([]);
        } else if (file) {
            alert("Vui lòng chọn tệp có định dạng .pdf");
        }
    };

    const handleAddHighlight = (text: string) => {
        if (!text.trim()) return;
        const newHighlight: Highlight = { id: Date.now(), content: text };
        setHighlights(prev => [...prev, newHighlight]);
    };

    const handleFindRelated = async (textQuery: string) => {
        if (!pdfFile) return; // <--- THÊM MỚI: Chặn gọi API nếu chưa có file

        setIsLoading(true);
        setRelatedResults([]); 
        try {
            // <--- THÊM MỚI: Truyền pdfFile vào hàm API
            const results = await findRelatedText(textQuery, pdfFile); 
            setRelatedResults(results);
        } catch (error) {
            console.error("Lỗi khi tìm kiếm:", error);
            alert("Đã xảy ra lỗi khi tìm kiếm. Vui lòng kiểm tra console.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleJump = (area: HighlightArea) => {
        setJumpTarget(area);
        setTimeout(() => setJumpTarget(null), 100); 
    };

    // ... (Phần return giao diện bên dưới giữ nguyên y xì đúc) ...
    return (
        <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
            <Sidebar 
                highlights={highlights}
                relatedResults={relatedResults}
                isLoading={isLoading}
                onFindRelated={handleFindRelated}
                onJump={handleJump}
                onFileUpload={handleFileUpload}
            />
            
            <div style={{ flex: 1, position: 'relative', backgroundColor: '#f8fafc' }}>
                {fileUrl ? (
                    <PDFViewerComponent 
                        fileUrl={fileUrl} 
                        onAddHighlight={handleAddHighlight}
                        jumpTarget={jumpTarget}
                    />
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
                        <svg style={{ width: '64px', height: '64px', marginBottom: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        <h2>Chưa có tài liệu nào</h2>
                        <p>Vui lòng click nút "+ Tải lên PDF" ở menu bên trái</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;