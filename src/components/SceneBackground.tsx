import React from 'react';
import {AbsoluteFill} from 'remotion';
export const SceneBackground:React.FC<{children?:React.ReactNode;accent?:string}>=({children,accent='#2563eb'})=><AbsoluteFill style={{background:`radial-gradient(circle at 75% 25%, ${accent}55 0%, transparent 38%),linear-gradient(135deg,#0b1020 0%,#172033 100%)`,justifyContent:'center',alignItems:'center',overflow:'hidden'}}>{children}</AbsoluteFill>;
