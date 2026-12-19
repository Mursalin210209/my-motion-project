import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import type {SubtitleCue} from '../types';
type Props = {cues:SubtitleCue[]; fps:number};
export const AnimatedSubtitle:React.FC<Props> = ({cues,fps}) => {
 const frame=useCurrentFrame(); const time=frame/fps; const cue=cues.find(x=>time>=x.start && time<x.end);
 if(!cue) return null; const local=frame-cue.start*fps;
 const opacity=interpolate(local,[0,6,18],[0,1,1],{extrapolateRight:'clamp',extrapolateLeft:'clamp'});
 const y=interpolate(local,[0,8],[24,0],{extrapolateRight:'clamp',extrapolateLeft:'clamp'});
 return <div style={{position:'absolute',bottom:86,left:160,right:160,display:'flex',justifyContent:'center',opacity,transform:`translateY(${y}px)`}}><div style={{color:'white',background:'rgba(0,0,0,.72)',padding:'18px 30px',borderRadius:16,fontSize:42,fontWeight:700,textAlign:'center',lineHeight:1.25,maxWidth:1500,fontFamily:'Arial,sans-serif'}}>{cue.text}</div></div>;
};
