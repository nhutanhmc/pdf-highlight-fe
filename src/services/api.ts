// src/services/api.ts
import type { RelatedResult } from '../types';

// Thêm tham số pdfFile kiểu File vào hàm
export const findRelatedText = async (textQuery: string, pdfFile: File): Promise<RelatedResult[]> => {
    // Sử dụng FormData để gửi file (multipart/form-data)
    const formData = new FormData();
    formData.append('query', textQuery);
    formData.append('pdfFile', pdfFile);

    try {
        const response = await fetch('http://localhost:5000/api/find-related', {
            method: 'POST',
            body: formData, // Trình duyệt sẽ tự động thiết lập header multipart boundary
        });

        if (!response.ok) {
            throw new Error(`Lỗi Server: ${response.status}`);
        }

        const data = await response.json();
        return data.results; // Trả về mảng tọa độ từ BE
    } catch (error) {
        console.error("Lỗi gọi API tìm kiếm:", error);
        throw error;
    }
};