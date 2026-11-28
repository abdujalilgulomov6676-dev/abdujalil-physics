const notePlotData=JSON.parse(document.querySelector('#notes-plot-data')?.textContent||'[]');
function notePlotsFor(chapterId){return notePlotData.filter(p=>p.chapter===chapterId)}
function createChapterPlots(chapterId,language){
  const plots=notePlotsFor(chapterId);if(!plots.length)return null;
  const uz=language==='uz',section=document.createElement('section');section.id='note-plots';section.className='notes-plots';
  const element=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
  section.append(element('h3',uz?'Grafiklar va ularning talqini':'Graphs and interpretation'),element('p',uz?'Ushbu grafiklar ideal yoki soddalashtirilgan modellarni ko‘rsatadi; ular o‘lchangan tajriba natijalari emas.':'These original plots illustrate ideal or simplified models; they are not measured experimental results.','notes-plot-intro'));
  const svgNode=(tag,attrs={},content)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[key,value]of Object.entries(attrs))n.setAttribute(key,String(value));if(content!==undefined)n.textContent=content;return n};
  const size=NOTE_PLOT_LAYOUT;
  for(const plot of plots){
    const figure=element('figure',undefined,'notes-plot');figure.id='plot-'+plot.id;
    const heading=element('h4',plot.title);heading.id='plot-heading-'+plot.id;figure.append(heading,element('p',plot.summary,'notes-plot-summary'));
    const scroll=element('div',undefined,'notes-plot-scroll');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label',(uz?'Grafik; gorizontal aylantirish mumkin: ':'Chart; scroll horizontally if needed: ')+plot.title);
    const svg=svgNode('svg',{viewBox:`0 0 ${size.width} ${size.height}`,role:'img','aria-labelledby':'plot-svg-title-'+plot.id+' plot-svg-desc-'+plot.id});
    svg.append(svgNode('title',{id:'plot-svg-title-'+plot.id},plot.title),svgNode('desc',{id:'plot-svg-desc-'+plot.id},plot.x.label+'; '+plot.y.label+'. '+plot.readGraph));
    for(const value of plot.x.ticks){const[px]=plotPosition(plot,value,plot.y.min);svg.append(svgNode('line',{x1:px,x2:px,y1:size.top,y2:size.height-size.bottom,class:'notes-plot-grid'}),svgNode('text',{x:px,y:size.height-size.bottom+27,'text-anchor':'middle',class:'notes-plot-tick'},plotValue(value)))}
    for(const value of plot.y.ticks){const[,py]=plotPosition(plot,plot.x.min,value);svg.append(svgNode('line',{x1:size.left,x2:size.width-size.right,y1:py,y2:py,class:value===0?'notes-plot-zero':'notes-plot-grid'}),svgNode('text',{x:size.left-12,y:py+5,'text-anchor':'end',class:'notes-plot-tick'},plotValue(value)))}
    svg.append(svgNode('path',{d:`M${size.left},${size.top} V${size.height-size.bottom} H${size.width-size.right}`,class:'notes-plot-axis'}));
    const legend=element('ul',undefined,'notes-plot-legend');legend.setAttribute('aria-label',uz?'Grafik chiziqlari':'Plot series');
    for(const series of plot.series){const color=['primary','secondary','tertiary'].includes(series.color)?series.color:'primary';const style=['solid','dashed','dotted'].includes(series.style)?series.style:'solid';const classes=' plot-'+color+' plot-'+style;
      if(series.areaTo!==undefined)svg.append(svgNode('path',{d:plotAreaPath(plot,series),class:'notes-plot-area plot-'+color}));
      if(series.pointsOnly){for(const [x,y]of series.points){const[px,py]=plotPosition(plot,x,y);svg.append(svgNode('circle',{cx:px,cy:py,r:5,class:'notes-plot-point plot-'+color}))}}else svg.append(svgNode('path',{d:plotLinePath(plot,series.points),class:'notes-plot-line'+classes}));
      const item=element('li');item.append(element('span',undefined,'notes-plot-key'+classes+(series.pointsOnly?' points-only':'')),element('span',series.label));legend.append(item);
    }
    for(const marker of plot.markers||[]){const[x,y]=plotPosition(plot,marker.x,marker.y);svg.append(svgNode('circle',{cx:x,cy:y,r:4,class:'notes-plot-marker'}));const labelX=x+(marker.dx??9),labelY=y+(marker.dy??-12);svg.append(svgNode('text',{x:labelX,y:labelY,'text-anchor':marker.dx<0?'end':'start',class:'notes-plot-label'},marker.label))}
    svg.append(svgNode('text',{x:(size.left+size.width-size.right)/2,y:size.height-17,'text-anchor':'middle',class:'notes-plot-axis-label'},plot.x.label),svgNode('text',{x:23,y:(size.top+size.height-size.bottom)/2,transform:`rotate(-90 23 ${(size.top+size.height-size.bottom)/2})`,'text-anchor':'middle',class:'notes-plot-axis-label'},plot.y.label));
    scroll.append(svg);figure.append(scroll,element('p',uz?'Kichik ekranda grafikni yon tomonga aylantiring.':'On a small screen, scroll the chart sideways to keep the labels readable.','notes-plot-scroll-hint'),legend);
    const caption=element('figcaption');caption.append(element('strong',uz?'Grafikni o‘qing':'Read the graph'),element('p',plot.readGraph));if(plot.formula)caption.append(element('p',plot.formula,'notes-plot-formula'));figure.append(caption);
    const details=element('details',undefined,'notes-plot-values');details.append(element('summary',uz?'Namunaviy qiymatlarni ko‘rsatish':'Show sample values'));const tableScroll=element('div',undefined,'notes-plot-table-scroll'),table=element('table');table.append(element('caption',plot.title+' — '+(uz?'namunaviy qiymatlar':'sample values')));const thead=element('thead'),header=element('tr');for(const name of [uz?'Chiziq':'Series',plot.x.label,plot.y.label]){const th=element('th',name);th.scope='col';header.append(th)}thead.append(header);table.append(thead);const tbody=element('tbody');for(const row of plotSampleRows(plot)){const tr=element('tr');for(const value of [row.series,plotValue(row.x),plotValue(row.y)])tr.append(element('td',value));tbody.append(tr)}table.append(tbody);tableScroll.append(table);details.append(tableScroll);figure.append(details);section.append(figure);
  }
  return section;
}
