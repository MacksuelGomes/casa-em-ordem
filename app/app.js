(function () {
  "use strict";
  var KEY = "casa-em-ordem-v1";
  var data = window.CASA_DATA;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return { checks: parsed.checks || {}, destralhe: parsed.destralhe || {} };
        }
      }
    } catch (e) { /* localStorage indisponível: segue em memória */ }
    return { checks: {}, destralhe: {} };
  }
  var state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignora */ }
  }

  function isoDate(d) {
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function zoneFor(date) {
    return data.zones.find(function (z) { return z.day === date.getDay(); });
  }
  function tasksFor(date) {
    return data.dailyBase.concat(zoneFor(date).tasks);
  }
  function dayProgress(date) {
    var tasks = tasksFor(date);
    var done = state.checks[isoDate(date)] || {};
    var count = tasks.filter(function (t) { return done[t.id]; }).length;
    return { done: count, total: tasks.length, pct: tasks.length ? Math.round((count / tasks.length) * 100) : 0 };
  }
  function mondayOf(date) {
    var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    var shift = (d.getDay() + 6) % 7; // segunda = 0
    d.setDate(d.getDate() - shift);
    return d;
  }
  function streak() {
    // Conta dias fechados (100%) em sequência, terminando hoje ou ontem.
    var count = 0;
    var cursor = new Date();
    if (dayProgress(cursor).pct < 100) cursor.setDate(cursor.getDate() - 1);
    while (dayProgress(cursor).pct === 100) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  var today = new Date();
  var todayIso = isoDate(today);
  var zone = zoneFor(today);

  document.getElementById("todayLabel").textContent =
    today.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  document.getElementById("todayTitle").textContent = "Hoje: " + zone.zone;
  document.getElementById("zoneFocus").textContent = zone.focus;
  document.getElementById("exampleText").textContent = data.example.text;

  function renderTasks() {
    var list = document.getElementById("todayTasks");
    list.innerHTML = "";
    var done = state.checks[todayIso] || {};
    tasksFor(today).forEach(function (task, i) {
      var li = document.createElement("li");
      var label = document.createElement("label");
      label.className = "task" + (i < data.dailyBase.length ? " base" : "") + (done[task.id] ? " done" : "");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = Boolean(done[task.id]);
      input.setAttribute("aria-label", task.label);
      input.addEventListener("change", function () {
        if (!state.checks[todayIso]) state.checks[todayIso] = {};
        if (input.checked) state.checks[todayIso][task.id] = true;
        else delete state.checks[todayIso][task.id];
        save();
        renderAll();
      });
      var span = document.createElement("span");
      span.className = "label";
      span.textContent = task.label + (i < data.dailyBase.length ? " (todo dia)" : "");
      var min = document.createElement("span");
      min.className = "min";
      min.textContent = task.min + " min";
      label.appendChild(input);
      label.appendChild(span);
      label.appendChild(min);
      li.appendChild(label);
      list.appendChild(li);
    });
  }

  function renderWeek() {
    var list = document.getElementById("weekList");
    list.innerHTML = "";
    var monday = mondayOf(today);
    var weekDone = 0, weekTotal = 0;
    for (var i = 0; i < 7; i += 1) {
      var d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      var z = zoneFor(d);
      var p = dayProgress(d);
      weekDone += p.done; weekTotal += p.total;
      var li = document.createElement("li");
      if (isoDate(d) === todayIso) li.className = "today";
      var wd = document.createElement("span"); wd.className = "wd"; wd.textContent = z.weekday;
      var zn = document.createElement("span"); zn.className = "zone"; zn.textContent = z.zone;
      li.appendChild(wd); li.appendChild(zn);
      if (isoDate(d) === todayIso) {
        var tag = document.createElement("span"); tag.className = "today-tag"; tag.textContent = "hoje";
        li.appendChild(tag);
      }
      var pct = document.createElement("span"); pct.className = "wpct"; pct.textContent = p.pct + "%";
      li.appendChild(pct);
      list.appendChild(li);
    }
    return weekTotal ? Math.round((weekDone / weekTotal) * 100) : 0;
  }

  function renderDestralhe() {
    var list = document.getElementById("destralheList");
    list.innerHTML = "";
    var doneCount = 0;
    data.destralhe.forEach(function (item) {
      var checked = Boolean(state.destralhe[item.id]);
      if (checked) doneCount += 1;
      var li = document.createElement("li");
      var label = document.createElement("label");
      label.className = "task" + (checked ? " done" : "");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = checked;
      input.setAttribute("aria-label", item.day + ": " + item.title);
      input.addEventListener("change", function () {
        if (input.checked) state.destralhe[item.id] = true;
        else delete state.destralhe[item.id];
        save();
        renderAll();
      });
      var span = document.createElement("span");
      span.className = "label";
      var strong = document.createElement("strong");
      strong.textContent = item.day + " · " + item.title + " — ";
      span.appendChild(strong);
      span.appendChild(document.createTextNode(item.label));
      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      list.appendChild(li);
    });
    var pct = Math.round((doneCount / data.destralhe.length) * 100);
    document.getElementById("destralheBar").style.width = pct + "%";
    document.getElementById("destralheBarWrap").setAttribute("aria-valuenow", String(pct));
    document.getElementById("destralheLabel").textContent =
      doneCount + " de " + data.destralhe.length + " dias (" + pct + "%)";
  }

  function renderAll() {
    var p = dayProgress(today);
    document.getElementById("todayPct").textContent = p.pct + "%";
    document.getElementById("todayBar").style.width = p.pct + "%";
    document.getElementById("todayBarWrap").setAttribute("aria-valuenow", String(p.pct));
    document.getElementById("doneMsg").hidden = p.pct < 100;
    var s = streak();
    document.getElementById("streakValue").textContent = String(s);
    document.getElementById("streakLabel").textContent = s === 1 ? "dia de sequência" : "dias de sequência";
    document.getElementById("weekPct").textContent = renderWeek() + "%";
    renderTasks();
    renderDestralhe();
  }

  // Cronômetro de 15 minutos
  var remaining = 15 * 60, timerId = null;
  var timerValue = document.getElementById("timerValue");
  var timerToggle = document.getElementById("timerToggle");
  function showTimer() {
    var m = String(Math.floor(remaining / 60)).padStart(2, "0");
    var s = String(remaining % 60).padStart(2, "0");
    timerValue.textContent = m + ":" + s;
  }
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    timerToggle.textContent = remaining === 0 ? "De novo" : "Iniciar";
  }
  timerToggle.addEventListener("click", function () {
    if (timerId) { stopTimer(); timerToggle.textContent = "Continuar"; return; }
    if (remaining === 0) remaining = 15 * 60;
    timerToggle.textContent = "Pausar";
    timerId = setInterval(function () {
      remaining -= 1;
      if (remaining <= 0) { remaining = 0; showTimer(); stopTimer(); return; }
      showTimer();
    }, 1000);
  });
  document.getElementById("timerReset").addEventListener("click", function () {
    stopTimer(); remaining = 15 * 60; showTimer(); timerToggle.textContent = "Iniciar";
  });
  showTimer();

  // Reiniciar com confirmação
  var modal = document.getElementById("resetModal");
  document.getElementById("resetBtn").addEventListener("click", function () {
    modal.hidden = false;
    document.getElementById("resetCancel").focus();
  });
  document.getElementById("resetCancel").addEventListener("click", function () { modal.hidden = true; });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") modal.hidden = true; });
  document.getElementById("resetConfirm").addEventListener("click", function () {
    state = { checks: {}, destralhe: {} };
    try { localStorage.removeItem(KEY); } catch (e) { /* ignora */ }
    save();
    modal.hidden = true;
    renderAll();
  });

  renderAll();
})();
