const functionPlotter = document.querySelector('#function-plotter');
if (functionPlotter) {
  const expression = document.querySelector('#function-expression');
  const status = document.querySelector('#function-status');
  const canvas = document.querySelector('#function-graph');
  const context = canvas.getContext('2d');
  const {width, height} = canvas;
  const px = x => (x + 10) * width / 20;
  const py = y => (10 - y) * height / 20;

  function drawFunction() {
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, height);
    for (let tick = -9; tick <= 9; tick++) {
      context.strokeStyle = tick === 0 ? '#485466' : '#e3e8ef';
      context.beginPath();
      context.moveTo(px(tick), 0);
      context.lineTo(px(tick), height);
      context.moveTo(0, py(tick));
      context.lineTo(width, py(tick));
      context.stroke();
    }
    context.fillStyle = '#364354';
    context.font = '16px sans-serif';
    for (const tick of [-8, -4, 4, 8]) {
      context.fillText(tick, px(tick) + 3, py(0) + 18);
      context.fillText(tick, px(0) + 6, py(tick) - 4);
    }
    context.fillText('x', width - 17, py(0) - 6);
    context.fillText('y', px(0) + 6, 16);

    let evaluate;
    try {
      evaluate = parseGraphExpression(expression.value);
    } catch {
      expression.setAttribute('aria-invalid', 'true');
      status.textContent = lang === 'uz' ? 'Funksiyani y=x^2 kabi yozing.' : 'Enter a function such as y=x^2.';
      canvas.setAttribute('aria-label', lang === 'uz' ? 'Koordinata o‘qlari' : 'Coordinate axes');
      return;
    }
    expression.removeAttribute('aria-invalid');
    context.strokeStyle = '#6741b0';
    context.lineWidth = 2;
    context.beginPath();
    let previous = NaN;
    let visible = false;
    for (let pixel = 0; pixel <= width; pixel++) {
      const y = evaluate(pixel * 20 / width - 10);
      if (Number.isFinite(y) && Math.abs(y) <= 1000) {
        if (Math.abs(y) <= 10) visible = true;
        if (!Number.isFinite(previous) || Math.abs(y - previous) > 20) context.moveTo(pixel, py(y));
        else context.lineTo(pixel, py(y));
        previous = y;
      } else {
        previous = NaN;
      }
    }
    context.stroke();
    context.lineWidth = 1;
    const message = visible
      ? (lang === 'uz' ? 'Grafik chizildi' : 'Plotted') + ' · ' + expression.value
      : (lang === 'uz' ? 'Grafik −10 dan 10 gacha bo‘lgan oynada ko‘rinmaydi.' : 'No curve is visible in the −10 to 10 window.');
    canvas.setAttribute('aria-label', message);
    status.textContent = message;
  }

  functionPlotter.addEventListener('submit', event => {
    event.preventDefault();
    drawFunction();
  });
  document.querySelector('#language').addEventListener('click', drawFunction);
  drawFunction();
}

const desmosLoad=document.querySelector('#desmos-load');
if(desmosLoad){desmosLoad.onclick=()=>{const stage=document.querySelector('#desmos-stage');if(!stage.firstChild){const frame=document.createElement('iframe');frame.src='https://www.desmos.com/calculator?embed';frame.title='Desmos Graphing Calculator';frame.allow='fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';stage.append(frame)}stage.hidden=false;desmosLoad.textContent=lang==='uz'?'Desmosni qayta yuklash':'Reload Desmos';desmosLoad.onclick=()=>stage.firstChild.src='https://www.desmos.com/calculator?embed';document.querySelector('#desmos-status').textContent=lang==='uz'?'Kalkulyator quyida yuklanadi. Ko‘rinmasa, alohida ochish havolasidan foydalaning.':'The calculator loads below. If it does not appear, use the separate-view link.'};
  document.querySelectorAll('[data-copy-expression]').forEach(button=>button.onclick=async()=>{const expression=button.dataset.copyExpression;try{await navigator.clipboard.writeText(expression);document.querySelector('#expression-status').textContent=(lang==='uz'?'Nusxalandi: ':'Copied: ')+expression}catch{document.querySelector('#expression-status').textContent=(lang==='uz'?'Quyidagi ifodani belgilang va nusxalang: ':'Select and copy this expression: ')+expression}});
  function graphingLabels(){for(const b of document.querySelectorAll('[data-copy-expression]'))b.textContent=lang==='uz'?'Ifodani nusxalash':'Copy expression';if(document.querySelector('#desmos-stage iframe'))desmosLoad.textContent=lang==='uz'?'Desmosni qayta yuklash':'Reload Desmos'}
  graphingLabels();document.querySelector('#language').addEventListener('click',graphingLabels);
}
