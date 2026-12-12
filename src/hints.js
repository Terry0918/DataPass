'use strict';
// Read quoted field literals only, without evaluating the script or its values.
function htmlHints(src,fields){
 const names=new Set(fields.map(f=>f.label)),hints=new Set();
 for(const m of src.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)){
  for(const f of m[1].matchAll(/<(?:input|select|textarea)\b[^>]{0,2000}?\sname\s*=\s*["']([\w.\-\[\]\u4e00-\u9fa5]{1,90})["']/gi)){
   if(!names.has(f[1])&&hints.size<40)hints.add(f[1]);
  }
 }
 const tags=[];
 if(/googletagmanager\.com|gtag\s*\(/i.test(src))tags.push('Google tag');
 if(/connect\.facebook\.net|fbq\s*\(/i.test(src))tags.push('Meta Pixel');
 if(/clarity\.ms\/tag\//i.test(src))tags.push('Microsoft Clarity');
 return {dynamic:[...hints],tags};
}
function hintSummary(s){
 return [s.dynamic.length?'脚本中的候选字段　'+s.dynamic.join('、'):'',s.tags.length?'追踪代码线索　'+s.tags.join('、'):''].filter(Boolean).join('。');
}
