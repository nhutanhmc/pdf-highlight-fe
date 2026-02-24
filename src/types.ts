// src/types.ts

export interface HighlightArea {
    pageIndex: number; 
    left: number;      
    top: number;       
    width: number;     
    height: number;    
}

export interface Highlight {
    id: number;
    content: string;
}

export interface RelatedResult {
    pageNumber: number; 
    snippet: string;
    area: HighlightArea;
}