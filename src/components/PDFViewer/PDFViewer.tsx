// src/components/PDFViewer/PDFViewer.tsx
import React, { useEffect, useState } from 'react';
import { Viewer as PDFViewer, Worker } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { highlightPlugin } from '@react-pdf-viewer/highlight';
import type { HighlightArea } from '@react-pdf-viewer/highlight';
import type { HighlightArea as CustomArea } from '../../types';

import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import '@react-pdf-viewer/highlight/lib/styles/index.css';

interface PDFViewerProps {
    fileUrl: string;
    onAddHighlight: (text: string) => void;
    jumpTarget: CustomArea | null;
}

const PDFViewerComponent: React.FC<PDFViewerProps> = ({ fileUrl, onAddHighlight, jumpTarget }) => {
    // Trạng thái để lưu vùng đang được Jump tới nhằm hiển thị hiệu ứng tô đen
    const [currentJumpArea, setCurrentJumpArea] = useState<CustomArea | null>(null);
    
    const layoutPluginInstance = defaultLayoutPlugin();
    
    const highlightPluginInstance = highlightPlugin({
        // Render nút Save khi bôi đen (giữ nguyên)
        renderHighlightTarget: (props: any) => (
            <div style={{
                background: '#fff', border: '1px solid #ccc', borderRadius: '4px',
                padding: '4px', position: 'absolute', left: `${props.selectionRegion.left}%`,
                top: `${props.selectionRegion.top + props.selectionRegion.height}%`, zIndex: 1,
            }}>
                <button 
                    onClick={() => { onAddHighlight(props.selectedText); props.cancel(); }}
                    style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '4px 8px', cursor: 'pointer' }}
                >
                    Save Text
                </button>
            </div>
        ),
        // Render vùng tô đen tạm thời khi Jump
        renderHighlights: (props: any) => (
            <div>
                {currentJumpArea && props.pageIndex === currentJumpArea.pageIndex && (
                    <div
                        className="jump-highlight-overlay"
                        style={{
                            left: `${currentJumpArea.left}%`,
                            top: `${currentJumpArea.top}%`,
                            width: `${currentJumpArea.width}%`,
                            height: `${currentJumpArea.height}%`,
                            position: 'absolute',
                            backgroundColor: 'rgba(0, 0, 0, 0.5)', // Tô đen với độ trong suốt
                            pointerEvents: 'none',
                            zIndex: 10,
                        }}
                    />
                )}
            </div>
        ),
    });

    const { jumpToHighlightArea } = highlightPluginInstance;

    useEffect(() => {
        if (jumpTarget) {
            // 1. Thực hiện cuộn tới vị trí
            jumpToHighlightArea(jumpTarget as HighlightArea);
            
            // 2. Kích hoạt hiệu ứng tô đen
            setCurrentJumpArea(jumpTarget);

            // 3. Tự động xóa vùng tô đen sau 2 giây (tạm thời)
            const timer = setTimeout(() => {
                setCurrentJumpArea(null);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [jumpTarget, jumpToHighlightArea]);

    return (
        <div style={{ height: '100vh', width: '100%' }}>
            {/* @ts-ignore */}
            <Worker workerUrl="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js">
                {/* @ts-ignore */}
                <PDFViewer
                    fileUrl={fileUrl}
                    plugins={[layoutPluginInstance, highlightPluginInstance]}
                />
            </Worker>
        </div>
    );
};

export default PDFViewerComponent;