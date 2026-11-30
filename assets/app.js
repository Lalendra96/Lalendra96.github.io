/* Portfolio behaviour: theme toggle, footer year, repository archive and filter.
   Theme model: no stored value means "follow the system". A stored "light" or "dark"
   pins that theme and is written to <meta name="color-scheme">, which the CSS reads.
   The saved theme is applied early by a small inline script in each page's <head>. */
(function () {
  'use strict';

  var KEY = 'portfolio-theme';
  var meta = document.querySelector('meta[name="color-scheme"]');
  var systemLight = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function readTheme() {
    try {
      var v = localStorage.getItem(KEY);
      return v === 'light' || v === 'dark' ? v : null;
    } catch (e) { return null; }
  }
  function writeTheme(v) {
    try {
      if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY);
    } catch (e) { /* storage blocked: theme still switches for this view */ }
  }
  function applyTheme(v) {
    if (meta) meta.content = v || 'light dark';
  }
  function systemTheme() {
    return systemLight && systemLight.matches ? 'light' : 'dark';
  }
  function renderedTheme() {
    var v = meta ? meta.content : '';
    return v === 'light' || v === 'dark' ? v : systemTheme();
  }

  applyTheme(readTheme());

  var toggle = document.getElementById('theme');
  if (toggle && meta) {
    toggle.addEventListener('click', function () {
      // Switch to the opposite of what is on screen. Choosing the system theme
      // clears the override instead of pinning it, so OS day/night changes apply again.
      var next = renderedTheme() === 'dark' ? 'light' : 'dark';
      var stored = next === systemTheme() ? null : next;
      writeTheme(stored);
      applyTheme(stored);
    });
  }

  // Keep other open tabs of the site in step with a change made here.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY || e.key === null) applyTheme(readTheme());
  });

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var repos = [
    ['blood-bank-module', 'Transfusion medicine', 'private'],
    ['cadre-system', 'Workforce management', 'public'],
    ['Car-Pass-Web-Application-NHK', 'Web application', 'private'],
    ['carPassNHK', 'Web application', 'private'],
    ['diet-management-apache', 'Hospital operations', 'private'],
    ['donor-registration-module', 'Donor registration', 'private'],
    ['explain-it-simply', 'Developer tool', 'public'],
    ['fhir-validator', 'Interoperability', 'public'],
    ['health-secuirty-scanner', 'Healthcare security', 'public'],
    ['hospital-diet-management-system', 'Hospital operations', 'private'],
    ['hospital-theme', 'Healthcare UI', 'private'],
    ['hospital-theme-website', 'Healthcare UI', 'private'],
    ['InternalManagementSystem', 'Enterprise management', 'private'],
    ['internal_resource_mgmt', 'Resource management', 'private'],
    ['inventory-and-server-montioring-system', 'Asset and server monitoring', 'public'],
    ['Lalendra96.github.io', 'Portfolio', 'public'],
    ['lansu-tender-document-builder', 'Government procurement', 'private'],
    ['Letter-Management', 'Document management', 'private'],
    ['lims', 'Laboratory', 'private'],
    ['material-dashboard-laravel', 'Laravel UI', 'public'],
    ['msd-donations', 'Donation management', 'public'],
    ['polaris-app', 'Application', 'public'],
    ['rdmp', 'Research data management', 'private'],
    ['THPOPD', 'Outpatient department', 'private'],
    ['tuition-mgmt-system', 'Education management', 'private']
  ];

  var list = document.getElementById('repo-list');
  var count = document.getElementById('repo-count');
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';

  function cell(tag, cls, text) {
    var el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  }

  if (list) {
    repos.forEach(function (r) {
      var isPublic = r[2] === 'public';
      var row = document.createElement(isPublic ? 'a' : 'div');
      row.className = 'repo-row ' + r[2];
      row.dataset.visibility = r[2];
      if (isPublic) {
        row.href = 'https://github.com/Lalendra96/' + encodeURIComponent(r[0]);
        row.target = '_blank';
        row.rel = 'noopener noreferrer';
      }
      row.appendChild(cell('span', 'repo-name', r[0]));
      row.appendChild(cell('span', 'repo-domain', r[1]));
      var vis = cell('span', 'repo-vis', isPublic ? 'Public' : 'Private');
      if (isPublic) vis.insertAdjacentHTML('beforeend', ARROW);
      row.appendChild(vis);
      list.appendChild(row);
    });
  }

  function setCount(n) {
    if (count) count.textContent = n + (n === 1 ? ' repository' : ' repositories');
  }
  setCount(repos.length);

  document.querySelectorAll('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      var f = btn.dataset.filter, n = 0;
      document.querySelectorAll('.repo-row').forEach(function (row) {
        var show = f === 'all' || row.dataset.visibility === f;
        row.hidden = !show;
        if (show) n++;
      });
      setCount(n);
    });
  });
})();
