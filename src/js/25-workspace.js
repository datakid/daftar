function prepareWorkspace(wrap,zone,template,manual,demo){
  const icon = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const ledgerArt = '<svg class="ledger-art" viewBox="0 0 200 150" fill="none" aria-hidden="true"><ellipse cx="100" cy="139" rx="72" ry="6" fill="#1B231F" opacity=".12"/><path d="M47 22h102v116H47q-6 0-6-6V28q0-6 6-6z" fill="#FCFDF9" stroke="#B9C5AF"/><path d="M45 131h104M45 134.500h104" stroke="#B9C5AF"/><path d="M50 10h106q6 0 6 6v110q0 6-6 6H50q-6 0-6-6V16q0-6 6-6z" fill="#7D2436"/><path d="M140 10h16q6 0 6 6v110q0 6-6 6h-16z" fill="#5C1928"/><path d="M140 30h22M140 35h22M140 107h22M140 112h22" stroke="#CBA552" stroke-width="1.500"/><path d="M44 34V16q0-6 6-6h18zM44 108v18q0 6 6 6h18z" fill="#CBA552"/><rect x="62" y="36" width="62" height="42" rx="3" fill="#F5F6EE"/><rect x="66" y="40" width="54" height="34" rx="1" stroke="#CBA552"/><text x="93" y="65" text-anchor="middle" font-family="Amiri, serif" font-weight="700" font-size="24" fill="#611A2A">دفتر</text><path d="M76 132v14l5-4 5 4v-14z" fill="#CBA552"/></svg>';
  wrap.className='landing';
  wrap.innerHTML=`<header><h1 id="empty-hero-title">مساحة العمل</h1><p>استورد كشف الصرف أو أدخل البيانات يدويًا لإنشاء تقارير الصيدلية.</p></header>`;
  zone.node.innerHTML=`${ledgerArt}<strong>اسحب ملف كشف الصرف هنا</strong><span>يدعم ملفات <bdi>Excel (.xlsx, .xls, .xlsm)</bdi> و <bdi>CSV</bdi></span><span class="choose">${icon('M12 15V3m-5 5 5-5 5 5M4 14v5q0 2 2 2h12q2 0 2-2v-5')}اختر ملفًا</span><small>أو الصق البيانات باستخدام <kbd dir="ltr">Ctrl + V</kbd></small>`;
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
