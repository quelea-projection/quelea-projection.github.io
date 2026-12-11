(function () {
  'use strict';

  var storageKey = 'quelea-colour-theme';
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var preference = 'system';

  try {
    var saved = window.localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch (error) {
    // The switch still works for this page when storage is unavailable.
  }

  function applyTheme() {
    var theme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
    document.documentElement.setAttribute('data-theme', theme);
  }

  applyTheme();
  if (media.addEventListener) {
    media.addEventListener('change', applyTheme);
  } else if (media.addListener) {
    media.addListener(applyTheme);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('#header_wrap header');
    var standalone = !header && document.body.classList.contains('theme-standalone');
    if (!header && !standalone) return;

    var control = document.createElement('div');
    control.className = 'theme-control';
    if (standalone) control.classList.add('theme-control--standalone');
    var label = document.createElement('label');
    label.htmlFor = 'colour-theme';
    label.textContent = 'Theme';
    var select = document.createElement('select');
    select.id = 'colour-theme';
    [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].forEach(function (item) {
      var option = document.createElement('option');
      option.value = item[0];
      option.textContent = item[1];
      select.appendChild(option);
    });
    select.value = preference;
    select.addEventListener('change', function () {
      preference = select.value;
      try {
        if (preference === 'system') window.localStorage.removeItem(storageKey);
        else window.localStorage.setItem(storageKey, preference);
      } catch (error) {
        // Retain the selection in memory for the current page.
      }
      applyTheme();
    });
    control.appendChild(label);
    control.appendChild(select);
    if (standalone) document.body.insertBefore(control, document.body.firstChild);
    else header.appendChild(control);
  });
}());
