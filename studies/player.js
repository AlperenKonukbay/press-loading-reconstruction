(() => {
  "use strict";
  const studies = {
    press: {
      fps: 24000 / 1001, frames: 193,
      steps: [[0, "Reach"], [34, "First pair"], [63, "Next grip"], [110, "Right tray"], [167, "Final pair"], [189, "Controls"]]
    },
    torch: {
      fps: 10, frames: 181,
      steps: [[0, "Tip & slide"], [22, "First pass"], [48, "Second pass"], [79, "Third pass"], [101, "Turn upright"], [128, "Rim pass"], [147, "Set aside"], [177, "Reach back"]]
    }
  };
  const views = {compare: "Compare", ai: "AI edits", matched: "Matched", ego: "Robot POV", exo: "External", replay: "Replay"};
  const titles = {
    source: ["Original footage", ""], ego: ["Robot POV", "Blender"], edit: ["Video edit", "fal"],
    matched: ["Original at left", "Matched render at right"], exo: ["External view", "Blender"],
    replay: ["Multi-camera replay", ""]
  };
  const icon = name => name === "ai"
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M9 4v16M15 4v16"/></svg>'
    : '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
  const button = (act, name, title) => '<button type="button" data-act="' + act + '" aria-label="' + title + '" title="' + title + '">' + icon(name) + '</button>';
  const label = (control, name, text) => {
    control.innerHTML = icon(name);
    control.title = text;
    control.setAttribute("aria-label", text);
  };
  const clamp = (v, max) => Math.max(0, Math.min(max, v));
  let active;
  let hasEdit = false;

  function setup(id, {fps, frames, steps}) {
    const section = document.getElementById(id);
    const root = section.querySelector(".viewer");
    const title = section.querySelector("h2").textContent;
    const note = section.querySelector(".observation");
    const entries = window.studyResults?.[id];
    const edits = Array.isArray(entries) ? entries.filter(item => item && /^[a-z0-9_-]+(?:\.mp4)?$/i.test(item.file || "")) : [];
    if (edits.length) hasEdit = true;
    const duration = frames / fps;
    const seconds = f => (f / fps).toFixed(2);
    const end = frames - 1;
    const modes = Object.entries(views)
      .filter(([k]) => k !== "ai" || edits.length > 1)
      .map(([k, v]) => '<button type="button" data-view="' + k + '">' + icon(k) + v + '</button>').join("");
    const cues = steps.map(([f, name]) => '<button type="button" class="step" data-frame="' + f + '"><time datetime="PT' + seconds(f) + 'S">' + seconds(f) + ' s</time><span>' + name + '</span></button>').join("");
    root.innerHTML = '<div class="tools"><div class="views" role="group" aria-label="' + title + ' camera views">' + modes + '</div>' +
      '<div class="more"><span class="duration">' + duration.toFixed(2) + ' s · ' + frames + ' frames</span></div></div>' +
      '<div class="stage" tabindex="0" role="group" aria-label="' + title + ' video player">' +
      '<div class="panels"></div><div class="transport">' +
      button("play", "play", "Play") + button("prev", "previous", "Previous frame") + button("next", "next", "Next frame") +
      '<div class="jump"><input class="scrubber" aria-label="Seek through ' + title.toLowerCase() + '" type="range" min="0" step="1" max="' + end + '" value="0"></div>' +
      '<div class="clock"><b>0.00</b><span>/ ' + duration.toFixed(2) + ' s</span></div>' +
      '<div class="rate"><select aria-label="Playback speed"><option value="0.25">0.25×</option><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>' + icon("chevron") + '</div>' +
      button("full", "full", "Full screen") + '</div></div>' +
      '<div class="steps" role="group" aria-label="Jump to a moment in ' + title.toLowerCase() + '" style="--steps:' + steps.length + '">' + cues + '</div>';
    const $ = s => root.querySelector(s);
    const stage = $(".stage");
    const panels = $(".panels");
    const scrub = $(".scrubber");
    const playButton = $('[data-act="play"]');
    const fullButton = $('[data-act="full"]');
    const rate = $(".rate select");
    const clock = $(".clock b");
    const buttons = [...root.querySelectorAll("[data-view]")];
    const markers = [...root.querySelectorAll(".step")];
    let mode = "compare", variant = 0, current = 0, marker = -1, playing = false, tick = 0, sequence = 0, videos = [];
    let backTo = "compare", focusVariant = 0;
    const pickers = [];
    const modelName = i => edits[i].label || "Edit " + (i + 1);
    const players = () => videos.filter(v => !v.error);
    const setTime = (v, sec) => {
      if (v.readyState && !v.error) v.currentTime = clamp(sec, v.duration - .001);
    };
    const display = frame => {
      current = clamp(frame, end);
      scrub.value = String(current);
      scrub.style.setProperty("--position", 100 * current / end + "%");
      clock.textContent = seconds(current);
      scrub.setAttribute("aria-valuetext", seconds(current) + " seconds, frame " + (current + 1) + " of " + frames);
      let i = 0;
      while (i + 1 < steps.length && steps[i+1][0] <= current) i++;
      if (i !== marker) {
        if (marker !== -1) markers[marker].removeAttribute("aria-current");
        markers[i].setAttribute("aria-current", "step");
        marker = i;
      }
    };
    function pause(align = true) {
      playing = false;
      sequence++;
      cancelAnimationFrame(tick);
      if (active === pause) active = undefined;
      for (const v of videos) v.pause();
      if (align) for (const v of players()) setTime(v, current / fps + .002);
      label(playButton, "play", current >= end ? "Replay" : "Play");
    }
    function seek(frame) {
      display(frame);
      pause();
    }
    function sync() {
      if (!playing) return;
      const [lead, ...rest] = players();
      if (!lead) return pause(false);
      if (lead.ended) return seek(end);
      if (lead.readyState >= 2 && !lead.seeking) {
        const pos = lead.currentTime;
        const frame = Math.floor(pos * fps + .0001);
        if (current !== frame) display(frame);
        for (const v of rest) {
          if (!v.seeking && v.readyState >= 2 && Math.abs(v.currentTime - pos) > .072) setTime(v, pos);
        }
      }
      tick = requestAnimationFrame(sync);
    }
    function play() {
      if (playing) return;
      if (active) active();
      if (current === end) seek(0);
      const group = players();
      if (!group.length) return;
      const run = ++sequence;
      active = pause;
      playing = true;
      label(playButton, "pause", "Pause");
      for (const v of group) {
        v.playbackRate = Number(rate.value);
        v.play().catch(() => {
          if (sequence === run && playing && !v.error) pause(false);
        });
      }
      tick = requestAnimationFrame(sync);
    }
    const toggle = () => playing ? pause() : play();
    function panel(key, index) {
      const isEdit = key === "edit";
      const filename = isEdit ? edits[index].file.replace(/\.mp4$/i, "") : key;
      const base = id + "/" + filename;
      const [name, credit] = titles[key];
      const sub = isEdit ? modelName(index) : credit;
      const item = document.createElement("div");
      item.className = "panel " + id + (isEdit ? " generated" : "");
      item.dataset.id = key;
      if (isEdit) item.dataset.edit = String(index);
      const compare = mode === "compare" || mode === "ai";
      const focus = compare ? "Focus on " + name.toLowerCase() : backTo === "ai" ? "Back to AI edits" : "Back to comparison";
      const path = base + ".mp4";
      item.innerHTML = '<div class="panel-header"><i></i><b class="film-title">' + name + '</b><span></span><div class="pack">' +
        '<a href="' + path + '" download="' + id + '-' + filename + '.mp4" title="Download ' + name.toLowerCase() + '" aria-label="Download ' + name.toLowerCase() + '">' + icon("download") + '</a>' +
        button("focus", compare ? "focus" : "smaller", focus) + '</div></div><div class="media"></div>';
      if (isEdit) {
        const download = item.querySelector(".pack a");
        download.setAttribute("aria-label", download.title = "Download " + modelName(index) + " edit");
        if (compare) label(item.querySelector(".pack button"), "focus", "Focus on " + modelName(index) + " edit");
      }
      const subhead = item.querySelector(".panel-header span");
      if (sub) subhead.textContent = subhead.title = sub;
      else subhead.remove();
      const media = item.querySelector(".media");
      const video = document.createElement("video");
      video.muted = video.defaultMuted = video.playsInline = true;
      video.preload = "metadata";
      video.poster = base + ".jpg";
      video.setAttribute("aria-label", title + " · " + name + (isEdit ? " on fal" : "") + (sub ? " · " + sub : ""));
      video.addEventListener("loadedmetadata", () => {
        if (current && videos.includes(video)) setTime(video, current / fps + .002);
        video.playbackRate = Number(rate.value);
      });
      video.addEventListener("error", () => {
        if (!item.isConnected) return;
        item.classList.add("problem");
        media.innerHTML = '<p class="error">Unable to play here. <a href="' + path + '">Open video</a></p>';
      });
      video.src = path;
      media.append(video);
      videos.push(video);
      return item;
    }
    function render(view, parentView = "compare", editIndex = variant) {
      const resume = playing;
      pause(false);
      videos = [];
      mode = view;
      backTo = parentView;
      focusVariant = editIndex;
      const films = view === "compare" ? [["source"], ["ego"], ...(edits.length ? [["edit", variant]] : [])]
        : view === "ai" ? [["ego"], ["edit", 0], ["edit", 1]] : [[view, editIndex]];
      panels.style.setProperty("--columns", films.length);
      panels.dataset.count = String(films.length);
      panels.replaceChildren(...films.map(([key, index]) => panel(key, index)));
      for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.view === mode));
      for (const [i, b] of pickers.entries()) {
        const selected = (mode === "compare" && i === variant) || (mode === "edit" && i === focusVariant);
        b.setAttribute("aria-pressed", String(selected));
      }
      const observed = films.filter(([key, i]) => key === "edit" && edits[i].note);
      section.querySelectorAll(".added-observation").forEach(p => p.remove());
      note.hidden = !observed.length;
      note.replaceChildren();
      for (const [n, [, i]] of observed.entries()) {
        const p = n ? document.createElement("p") : note;
        if (n) {
          p.className = "observation added-observation";
          note.after(p);
        }
        const heading = document.createElement("strong");
        heading.textContent = modelName(i);
        p.append(heading, " " + edits[i].note);
      }
      display(current);
      if (resume) play();
    }
    if (edits.length > 1) {
      const choose = document.createElement("div");
      choose.className = "choose";
      choose.setAttribute("role", "group");
      choose.setAttribute("aria-label", "Choose the video edit for " + title.toLowerCase());
      edits.forEach((entry, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = modelName(i);
        b.title = "Compare " + modelName(i) + " with the original and robot view";
        b.dataset.variant = String(i);
        b.onclick = () => {
          if ((mode === "compare" && variant === i) || (mode === "edit" && focusVariant === i)) return;
          variant = i;
          render(mode === "edit" ? "edit" : "compare", mode === "edit" ? backTo : "compare");
        };
        pickers.push(b);
        choose.append(b);
      });
      $(".more").append(choose);
    }
    function fullStatus() {
      const isFull = document.fullscreenElement === stage || stage.classList.contains("expanded");
      label(fullButton, isFull ? "smaller" : "full", isFull ? "Exit full screen" : "Full screen");
    }
    async function full() {
      if (stage.classList.contains("expanded")) stage.classList.remove("expanded");
      else if (document.fullscreenElement) await document.exitFullscreen();
      else {
        try { await stage.requestFullscreen(); }
        catch { stage.classList.add("expanded"); }
      }
      fullStatus();
    }
    document.addEventListener("fullscreenchange", fullStatus);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && stage.classList.contains("expanded")) full();
    });
    stage.addEventListener("keydown", e => {
      if (e.target !== stage) return;
      if (e.key === " ") toggle();
      else if (e.key === "ArrowLeft") seek(current - 1);
      else if (e.key === "ArrowRight") seek(current + 1);
      else return;
      e.preventDefault();
    });
    scrub.addEventListener("input", () => seek(Number(scrub.value)));
    rate.addEventListener("change", () => { for (const v of videos) v.playbackRate = Number(rate.value); });
    root.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) {
        if (e.target.closest("video")) {
          stage.focus({preventScroll: true});
          toggle();
        }
        return;
      }
      if (b.dataset.view) return render(b.dataset.view);
      if (b.dataset.frame != null) return seek(Number(b.dataset.frame));
      switch (b.dataset.act) {
        case "play": toggle(); break;
        case "prev": seek(current - 1); break;
        case "next": seek(current + 1); break;
        case "full": full(); break;
        case "focus": {
          const item = b.closest(".panel");
          if (mode === "compare" || mode === "ai") render(item.dataset.id, mode, Number(item.dataset.edit ?? variant));
          else render(backTo);
          stage.focus({preventScroll: true});
          break;
        }
      }
    });
    render("compare");
  }

  for (const [id, config] of Object.entries(studies)) setup(id, config);
  if (hasEdit) {
    document.querySelectorAll(".with-edit").forEach(el => { el.hidden = false; });
    document.getElementById("lede").textContent = "We rebuilt two tasks from a single camera at each station. Compare the original footage, the robot’s view in Blender and the AI edits on one timeline.";
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden && active) active(); });
  const share = document.getElementById("share");
  share.hidden = !/^https?:$/.test(location.protocol);
  let reset;
  share.addEventListener("click", async () => {
    const link = location.origin + location.pathname;
    try {
      await navigator.clipboard.writeText(link);
      clearTimeout(reset);
      share.classList.add("copied");
      share.querySelector("span").textContent = "Copied";
      reset = setTimeout(() => {
        share.classList.remove("copied");
        share.querySelector("span").textContent = "Copy link";
      }, 2000);
    } catch {
      window.prompt("Copy this link", link);
    }
  });
})();
