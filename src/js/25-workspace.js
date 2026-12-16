function prepareWorkspace(wrap,zone,template,manual,demo){
  const icon = d => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const ledgerArt = '<svg class="ledger-art" viewBox="0 0 220 150" fill="none" aria-hidden="true"><ellipse cx="110" cy="140" rx="80" ry="6" fill="#A64D68" opacity=".1"/><path d="M57 22h102v116H57q-6 0-6-6V28q0-6 6-6z" fill="#FFFFFF" stroke="#EBCBD1"/><path d="M55 131h104M55 134.500h104" stroke="#EBCBD1"/><path d="M60 10h106q8 0 8 8v106q0 8-8 8H60q-6 0-6-6V16q0-6 6-6z" fill="#F4BFC9"/><path d="M150 10h16q8 0 8 8v106q0 8-8 8h-16z" fill="#E9A3B1"/><path d="M150 30h24M150 35h24M150 107h24M150 112h24" stroke="#FFF6EC" stroke-width="2"/><path d="M54 34V16q0-6 6-6h18zM54 108v18q0 6 6 6h18z" fill="#F9DDB8"/><rect x="72" y="36" width="62" height="42" rx="8" fill="#FFFFFF"/><rect x="76" y="40" width="54" height="34" rx="5" stroke="#CFE3BC" stroke-width="1.500"/><text x="103" y="65" text-anchor="middle" font-family="Amiri, serif" font-weight="700" font-size="24" fill="#8F3F58">دفتر</text><path d="M86 132v14l5-4 5 4v-14z" fill="#BFDCA8"/><g class="pill-a"><g transform="rotate(-38 42 120)"><rect x="24" y="112" width="36" height="16" rx="8" fill="#FFFFFF" stroke="#A9CC8E" stroke-width="1.500"/><path d="M42 112h10a8 8 0 0 1 0 16H42z" fill="#C4E0AC"/></g></g><g class="pill-b"><g transform="rotate(32 188 52)"><rect x="172" y="45" width="32" height="14" rx="7" fill="#FFFFFF" stroke="#E9BF8E" stroke-width="1.500"/><path d="M188 45h9a7 7 0 0 1 0 14h-9z" fill="#F7D6AE"/></g></g></svg>';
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
