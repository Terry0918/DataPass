'use strict';
// Native Word cells. Allow a long cell to continue onto the next page.
function wordGrid(grid,para){
 if(!grid)return '';
 const widths=[1630,1930,1880,2010,2050];
 const cell=(v,i,head)=>{
  const color=head?'DAEFE6':'F7FAF9';
  return '<w:tc><w:tcPr><w:tcW w:w="'+widths[i]+'" w:type="dxa"/><w:shd w:fill="'+color+'"/></w:tcPr>'+para(head?'TableLabel':'TableValue',v)+'</w:tc>';
 };
 const row=(values,head)=>'<w:tr>'+(head?'<w:trPr><w:tblHeader/></w:trPr>':'')+values.map((x,i)=>cell(x,i,head)).join('')+'</w:tr>';
 const border=['top','left','bottom','right','insideH','insideV'].map(k=>'<w:'+k+' w:val="single" w:sz="5" w:color="CDDCD6"/>').join('');
 const margins=['top','left','bottom','right'].map(k=>'<w:'+k+' w:w="85" w:type="dxa"/>').join('');
 return para('Heading1',grid.heading)+'<w:tbl><w:tblPr><w:tblW w:w="9500" w:type="dxa"/><w:tblBorders>'+border+'</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar>'+margins+'</w:tblCellMar></w:tblPr><w:tblGrid>'+widths.map(v=>'<w:gridCol w:w="'+v+'"/>').join('')+'</w:tblGrid>'+row(grid.columns,true)+grid.rows.map(v=>row(v,false)).join('')+'</w:tbl><w:p/>';
}
