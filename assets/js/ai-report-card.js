// AI Report Card quiz: each section is worth an equal share of 100 points, split evenly across its yes/no questions (100 total), and shows a grade.
// The questions are static HTML in the post; this script only wires up the buttons and the results.
// Wrapped in an IIFE so nothing leaks into al-folio's globals. Excluded from jekyll-minifier in _config.yml.
(function () {
  var STORE = 'ai-report-card-v4'; // bump when questions change so old answers don't land on new questions
  var MAX = 100;
  // Simple letter grades on a 0-100 score.
  var GRADES = [
    { min: 92, g: 'S', cls: 'g-s', label: 'Outstanding', desc: 'Almost everything is in place. Your team is ready to run many agents at once.' },
    { min: 80, g: 'A', cls: 'g-a', label: 'Excellent', desc: 'A few gaps left. Close them before adding more agents per engineer.' },
    { min: 64, g: 'B', cls: 'g-b', label: 'Good', desc: 'Solid foundations, with one or two sections holding you back.' },
    { min: 48, g: 'C', cls: 'g-c', label: 'Fair', desc: 'About half the pieces are in place. Start with your weakest section.' },
    { min: 32, g: 'D', cls: 'g-d', label: 'Weak', desc: 'Most foundations are missing. Begin with the knowledge base and team setup.' },
    { min: 0, g: 'F', cls: 'g-f', label: 'Failing', desc: 'Not ready yet. Running more agents now would multiply problems, not output.' }
  ];

  var root = document.getElementById('report-card');
  if (!root) return;
  var questions = Array.prototype.slice.call(root.querySelectorAll('.arc-q'));
  var sections = Array.prototype.slice.call(root.querySelectorAll('.arc-sec'));
  var SECTION_POINTS = MAX / sections.length; // every section weighs the same
  var answers = {};

  function load() {
    try { answers = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { answers = {}; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(answers)); } catch (e) {}
  }

  function paintQuestion(q) {
    var id = q.getAttribute('data-q');
    var btns = q.querySelectorAll('.arc-yn button');
    for (var i = 0; i < btns.length; i++) {
      var on = answers[id] !== undefined && String(answers[id]) === btns[i].getAttribute('data-v');
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function render() {
    var total = 0, answered = 0, perSec = [];
    sections.forEach(function (sec) {
      var qs = sec.querySelectorAll('.arc-q'), yes = 0;
      for (var i = 0; i < qs.length; i++) {
        var a = answers[qs[i].getAttribute('data-q')];
        if (a !== undefined) answered++;
        if (a === 1) yes++;
      }
      var pts = Math.round(SECTION_POINTS * yes / qs.length);
      total += pts;
      perSec.push({ sec: sec, pts: pts, max: SECTION_POINTS });
      var meta = sec.querySelector('.arc-sec-meta b');
      if (meta) meta.textContent = pts + ' / ' + SECTION_POINTS;
    });

    var grade = GRADES.filter(function (g) { return total >= g.min; })[0];
    var gEl = document.getElementById('arcGrade');
    gEl.textContent = grade.g;
    gEl.className = 'arc-grade ' + grade.cls;
    document.getElementById('arcTotal').innerHTML = total + ' <small>/ ' + MAX + ' points</small>';
    document.getElementById('arcLabel').textContent = grade.label;
    document.getElementById('arcDesc').textContent = grade.desc;
    document.getElementById('arcAnswered').textContent = answered === questions.length
      ? 'All ' + questions.length + ' questions answered.'
      : answered + ' of ' + questions.length + ' questions answered. Unanswered questions count as No.';

    var bars = document.getElementById('arcBars');
    bars.innerHTML = '';
    perSec.forEach(function (s) {
      var row = document.createElement('div');
      row.className = 'arc-bar';
      var name = document.createElement('a');
      name.href = '#' + s.sec.getAttribute('data-why');
      name.textContent = s.sec.getAttribute('data-name');
      var track = document.createElement('div');
      track.className = 'arc-track';
      var fill = document.createElement('div');
      fill.className = 'arc-fill';
      fill.style.width = (100 * s.pts / s.max) + '%';
      track.appendChild(fill);
      var val = document.createElement('b');
      val.textContent = s.pts + '/' + s.max;
      row.appendChild(name); row.appendChild(track); row.appendChild(val);
      bars.appendChild(row);
    });

    // Point at the weakest section (first one wins a tie, since sections build on each other).
    var next = document.getElementById('arcNext');
    var weakest = perSec.reduce(function (a, b) { return (b.pts / b.max) < (a.pts / a.max) ? b : a; });
    if (total === MAX) {
      next.textContent = 'Full marks. Re-check after every model or tool change, because that is when setups drift.';
    } else {
      next.innerHTML = '';
      next.appendChild(document.createTextNode('Start here: '));
      var link = document.createElement('a');
      link.href = '#' + weakest.sec.getAttribute('data-why');
      link.textContent = weakest.sec.getAttribute('data-name');
      next.appendChild(link);
      next.appendChild(document.createTextNode(' is your weakest section (' + weakest.pts + '/' + weakest.max + '). Read why it matters, then fix its "No" answers first.'));
    }
  }

  questions.forEach(function (q) {
    var id = q.getAttribute('data-q');
    var btns = q.querySelectorAll('.arc-yn button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (ev) {
        var v = Number(ev.currentTarget.getAttribute('data-v'));
        if (answers[id] === v) delete answers[id]; else answers[id] = v;
        paintQuestion(q);
        save();
        render();
      });
    }
  });

  var reset = document.getElementById('arcReset');
  if (reset) reset.addEventListener('click', function () {
    answers = {};
    try { localStorage.removeItem(STORE); } catch (e) {}
    questions.forEach(paintQuestion);
    render();
  });

  load();
  questions.forEach(paintQuestion);
  render();
})();
