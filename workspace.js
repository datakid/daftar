function prepareWorkspace(wrap,zone,template,manual,demo){
  const icon = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  wrap.className='landing';
  wrap.innerHTML=`<header><h1 id="empty-hero-title">مساحة العمل</h1><p>استورد كشف الصرف أو أدخل البيانات يدويًا لإنشاء تقارير الصيدلية.</p></header>`;
  zone.node.innerHTML=`<img src="folder.svg" alt="" draggable="false"><strong>اسحب ملف كشف الصرف هنا</strong><span>يدعم ملفات <bdi>Excel (.xlsx, .xls, .xlsm)</bdi> و <bdi>CSV</bdi></span><span class="choose">${icon('M12 15V3m-5 5 5-5 5 5M4 14v5q0 2 2 2h12q2 0 2-2v-5')}اختر ملفًا</span><small>أو الصق البيانات باستخدام <kbd dir="ltr">Ctrl + V</kbd></small>`;
  const cards=document.createElement('div');cards.className='paths';
  function card(btn,title,desc,path){
    btn.className='path-card';
    btn.innerHTML=`<i>${icon(path)}</i><span><strong>${title}</strong><small>${desc}</small></span>${icon('M15 6l-6 6 6 6')}`;
    cards.append(btn);
  }
  card(template,'تنزيل النموذج','ملف Excel جاهز للتعبئة','M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M12 10v8m-3-3 3 3 3-3');
  card(manual,'إدخال يدوي','أضف صفوفًا بنفسك','M13 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M18 3l3 3-10 10-4 1 1-4z');
  card(demo,'بيانات تجريبية','استكشف التقارير بمثال','M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0');
  wrap.append(zone.node,zone.input,cards);
  wrap.insertAdjacentHTML('beforeend',`<footer>${icon('M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM9 12l2 2 4-5')}بياناتك محفوظة محليًا على هذا الجهاز ولا تُرفع إلى أي خادم.</footer>`);
  return wrap;
}
