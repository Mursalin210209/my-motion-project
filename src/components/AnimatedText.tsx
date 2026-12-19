import React from 'react';
import {interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';
type Props={text:string;from?:number;color?:string;fontSize?:number};
export const AnimatedText:React.FC<Props>=({text,from=0,color='#fff',fontSize=92})=>{
 const frame=useCurrentFrame(); const {fps}=useVideoConfig(); const local=Math.max(0,frame-from);
 const p=spring({frame:local,fps,config:{damping:16,stiffness:110}});
 const opacity=interpolate(local,[0,10],[0,1],{extrapolateRight:'clamp',extrapolateLeft:'clamp'});
 return <div style={{color,fontSize,fontWeight:800,fontFamily:'Arial,sans-serif',opacity,transform:`translateY(${(1-p)*70}px) scale(${.94+p*.06})`,textAlign:'center'}}>{text}</div>;
};
