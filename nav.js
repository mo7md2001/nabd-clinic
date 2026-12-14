/* نَبيق — الهيدر والفوتر وقائمة الموبايل المشتركة بين كل الصفحات */
(function () {
  'use strict';
  var LINKS = [
    ['index.html', 'الرئيسية'],
    ['specialties.html', 'التخصصات'],
    ['doctors.html', 'الأطباء'],
    ['how.html', 'إزاي بيشتغل'],
    ['contact.html', 'تواصل'],
    ['bookings.html', 'حجوزاتي']
  ];
  var TABS = [
    ['index.html', 'الرئيسية'],
    ['specialties.html', 'التخصصات'],
    ['doctors.html', 'الأطباء'],
    ['bookings.html', 'حجوزاتي']
  ];
  var WA = 'https://wa.me/201000000000';
  var LOGO = '<span class="mark"><svg viewBox="0 0 24 24"><path d="M2 12h4l2-6 3 12 2.5-7 2 4h6.5"/></svg></span><span><b>نَبيق</b><span>حجز عيادات</span></span>';

  function here() {
    var f = location.pathname.split('/').pop();
    return f ? f : 'index.html';
  }

  function render() {
    var cur = here();
    var host = document.getElementById('navHost');
    if (host) {
      host.innerHTML =
        '<header class="site"><div class="wrap bar">' +
          '<a class="logo" href="index.html">' + LOGO + '</a>' +
          '<nav class="main">' + LINKS.map(function (l) {
            return '<a href="' + l[0] + '"' + (l[0] === cur ? ' class="on"' : '') + '>' + l[1] + '</a>';
          }).join('') + '</nav>' +
          '<a class="btn-wa" href="' + WA + '" target="_blank" rel="noopener">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.6-.1a12 12 0 0 1-4.4-2.7 11 11 0 0 1-2.1-3.1c-.2-.6-.2-1.2 0-1.7.2-.4.9-1.1 1.2-1.2.3-.1.6 0 .8.3l.8 1.4c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.4 1.7 1.9.5.4 1 .7 1.5.9.3.1.5 0 .6-.1l.6-.7c.2-.2.4-.2.7-.1l1.4.7c.3.2.4.5.3.9Z"/></svg>' +
            '<span>اسأل عن الديمو</span></a>' +
        '</div></header>';
    }

    var foot = document.getElementById('footHost');
    if (foot) {
      foot.innerHTML =
        '<footer class="site"><div class="wrap"><div class="cols">' +
          '<div><a class="logo" href="index.html">' + LOGO + '</a>' +
            '<p style="font-size:14px;margin:14px 0 0;max-width:34ch">منصة حجز عيادات: مواعيد حقيقية، تأكيد فوري، وإدارة كاملة للحجز من الموبايل.</p></div>' +
          '<div><h5>روابط</h5>' +
            '<a href="index.html">الرئيسية</a><a href="specialties.html">التخصصات</a><a href="doctors.html">الأطباء</a><a href="bookings.html">حجوزاتي</a></div>' +
          '<div><h5>تواصل</h5>' +
            '<a href="' + WA + '" target="_blank" rel="noopener">اسأل عن الديمو</a>' +
            '<a href="tel:+201000000000">+20 100 000 0000</a>' +
            '<a href="contact.html">كل التخصصات</a></div>' +
        '</div><div class="legal"><span>© ٢٠٢٦ نَبيق. موقع تجريبي — بيانات الأطباء والأسعار للعرض.</span><span>القاهرة والجيزة</span></div></div></footer>';
    }

    var tabs = document.getElementById('tabsHost');
    if (tabs) {
      tabs.innerHTML = TABS.map(function (t) {
        return '<a href="' + t[0] + '"' + (t[0] === cur ? ' class="on"' : '') + '>' + t[1] + '</a>';
      }).join('');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
