export type Tool = 'pen' | 'rect' | 'circle' | 'text' | 'image' | 'select';

export interface BaseElement {
  id: string;
  type: Tool;
  x: number;
  y: number;
  rotation?: number;
  scaleX?: number;
  scaleY?: number;
}

export interface LineElement extends BaseElement {
  type: 'pen';
  points: number[];
  stroke: string;
  strokeWidth: number;
  tension?: number;
  lineCap?: string;
  lineJoin?: string;
}

export interface RectElement extends BaseElement {
  type: 'rect';
  width: number;
  height: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  cornerRadius?: number;
}

export interface CircleElement extends BaseElement {
  type: 'circle';
  radius: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

export interface TextElement extends BaseElement {
  type: 'text';
  text: string;
  fontSize: number;
  fill: string;
  fontFamily?: string;
}

export interface ImageElement extends BaseElement {
  type: 'image';
  src: string;
  width: number;
  height: number;
}

export type WhiteboardElement =
  | LineElement
  | RectElement
  | CircleElement
  | TextElement
  | ImageElement;

export interface WhiteboardState {
  elements: WhiteboardElement[];
  selectedId: string | null;
  tool: Tool;
  color: string;
  strokeWidth: number;
  past?: WhiteboardElement[][];
  future?: WhiteboardElement[][];
}

export type WhiteboardAction =
  | { type: 'ADD_ELEMENT'; element: WhiteboardElement }
  | { type: 'UPDATE_ELEMENT'; id: string; updates: Partial<WhiteboardElement> }
  | { type: 'DELETE_ELEMENT'; id: string }
  | { type: 'SET_TOOL'; tool: Tool }
  | { type: 'SET_COLOR'; color: string }
  | { type: 'SET_STROKE_WIDTH'; width: number }
  | { type: 'SET_SELECTED'; id: string | null }
  | { type: 'CLEAR_CANVAS' }
  | { type: 'LOAD_STATE'; state: WhiteboardState }
  | { type: 'UNDO' }
  | { type: 'REDO' };
