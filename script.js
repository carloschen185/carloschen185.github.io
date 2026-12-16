const defaultData = {
  person: {
    displayName: "SYSTEM-MEMZ-C",
    shortName: "水蜜桃",
    brandMark: "C",
    username: "carloschen185",
    role: "电脑爱好者 / 工具折腾者",
    focus: "电脑 / 工程 / AI 工具",
    status: "继续折腾中",
    email: "carloschen185@163.com",
    github: "https://github.com/carloschen185",
    bilibili: "https://space.bilibili.com/3546372894624283",
    telegram: "https://t.me/carloschen185",
    heroIntro: "喜欢琢磨电脑、折腾有趣的小项目，也会把零散灵感慢慢收纳成可以分享的东西。",
    aboutText:
      "我是 Carlos Chen，一个热衷于琢磨电脑、尝试新工具、记录想法的人。这个主页会放我正在做的小项目、学习笔记，以及一些值得留下来的链接。",
    contactText: "如果你想聊项目、工具、学习路线，或者只是想打个招呼，可以从这些地方找到我。",
    footerText: "Made with a soft little mood.",
    avatar: "assets/avatar-peach.svg",
  },
  site: {
    themeColor: "#fff4cf",
    heroImage: "assets/hero-cute.jpg",
  },
  hero: {
    eyebrow: "Hello, welcome",
    primaryButtonText: "看看作品",
    primaryButtonHref: "#projects",
    secondaryButtonText: "发封邮件",
    keywords: ["电脑", "创作", "学习"],
  },
  sections: {
    collectionEyebrow: "Collection",
    collectionTitle: "小收藏夹",
    projectEyebrow: "Works",
    projectTitle: "最近想展示的东西",
    personalToolsEyebrow: "Toolbox",
    personalToolsTitle: "个人工具",
    personalToolsNote: "这里会放你自己的常用小工具，之后告诉我具体工具，我就继续接进来。",
    gamesEyebrow: "网页游戏",
    gamesTitle: "开源小游戏",
    gamesNote: "这些都是可以直接打开玩的网页游戏，按钮点下去就开始；源码也放在 GitHub 上。",
    cinemaEyebrow: "Cinema",
    cinemaTitle: "小电影院",
    cinemaNote: "上传到仓库里的视频会出现在这里，选一部就能直接播放。",
    shortVideosEyebrow: "Video Shelf",
    shortVideosTitle: "视频展示",
    shortVideosNote: "一些短视频会横向排在这里，像一排小小的放映窗口。",
    contactEyebrow: "Contact",
    contactTitle: "来找我玩",
    footerBackToTopText: "回到顶部",
  },
  collectionItems: [
    {
      icon: "01",
      title: "电脑折腾区",
      text: "把系统、工具、硬件和各种奇怪问题整理成可复用的小经验。",
    },
    {
      icon: "02",
      title: "学习便签",
      text: "记录最近看过、试过、想继续研究的技术点和 AI 工具。",
    },
    {
      icon: "03",
      title: "灵感抽屉",
      text: "收纳一些暂时还没长成项目的想法，先让它们有地方住下。",
    },
  ],
  projects: [
    {
      title: "GitHub 小仓库",
      text: "这里会持续放一些代码实验、脚本工具和正在打磨的小项目。",
      tags: ["GitHub", "Code"],
    },
    {
      title: "内容与分享",
      text: "把电脑折腾、学习过程和踩坑记录做成更容易看懂的内容。",
      tags: ["Bilibili", "Notes"],
    },
    {
      title: "下一件作品",
      text: "还在酝酿中。等它稍微成形，就把它搬到这个位置。",
      tags: ["WIP", "Idea"],
    },
  ],
  personalTools: [
    {
      icon: "信",
      title: "短信查看器",
      text: "学校不方便使用手机时，用来查看你手动同步到网页端的短信记录。进入列表前需要输入密码。",
      tags: ["短信", "密码保护", "安全版"],
      href: "sms-viewer.html",
      actionLabel: "进入查看",
    },
    {
      iconImage: "assets/backup-code-vault.png",
      title: "备用码保险箱",
      text: "在没带手机时安全取用备用码。内容端到端加密保存，已用状态会同步到所有设备。",
      tags: ["备用码", "端到端加密", "跨设备同步"],
      href: "backup-code-vault.html",
      actionLabel: "打开保险箱",
    },
    {
      iconImage: "assets/file-drop-box.png",
      title: "文件投递箱",
      text: "从手机或电脑上传文件，在其他地方在线浏览、下载、删除，或生成长期有效的下载链接。",
      tags: ["文件投递", "跨设备", "安全分享"],
      href: "file-drop.html",
      actionLabel: "打开投递箱",
    },
  ],
  games: [
    {
      icon: "MC",
      title: "Java版 MC 网页客户端",
      text: "这是 Minecraft Java Edition Web Client，支持在浏览器里连接服务器和离线试玩，比 Classic 更接近电脑 Java 版；完整正版体验仍以官方启动器为准。",
      tags: ["Java版", "网页客户端", "服务器/离线"],
      playUrl: "https://mcraft.fun/",
      sourceUrl: "https://github.com/zardoy/minecraft-web-client",
      license: "开源项目",
    },
    {
      icon: "竞",
      title: "未来竞速 HexGL",
      text: "BKcore 开源的 WebGL 未来竞速游戏，节奏很快，打开按钮就能直接跑。",
      tags: ["竞速", "WebGL", "MIT 许可"],
      playUrl: "https://hexgl.bkcore.com/play/",
      sourceUrl: "https://github.com/BKcore/HexGL",
      license: "MIT 许可",
    },
    {
      icon: "Q3",
      title: "QuakeJS 雷神之锤3",
      text: "入口、引擎和 QuakeJS 所需 demo/point-release 资源都放在本站仓库的 games/quakejs/ 下；首次打开会从本站下载资源到浏览器缓存。",
      tags: ["FPS", "WebGL", "MIT 许可"],
      playUrl: "games/quakejs/index.html",
      gameFolder: "games/quakejs",
      entryHtml: "games/quakejs/index.html",
      sourceUrl: "https://github.com/inolen/quakejs",
      license: "MIT 许可",
    },
    {
      icon: "48",
      title: "数字方块 2048",
      text: "滑动数字方块，把相同数字合成到 2048。简单、耐玩、很容易再来一局。",
      tags: ["益智", "数字", "MIT 许可"],
      playUrl: "https://gabrielecirulli.github.io/2048/",
      sourceUrl: "https://github.com/gabrielecirulli/2048",
      license: "MIT 许可",
    },
    {
      icon: "六",
      title: "六边消除",
      text: "围绕六边形中心旋转方块，快速消除同色块，节奏比普通俄罗斯方块更紧张。",
      tags: ["益智", "反应", "GPL-3 许可"],
      playUrl: "https://hextris.github.io/hextris/",
      sourceUrl: "https://github.com/Hextris/hextris",
      license: "GPL-3 许可",
    },
    {
      icon: "暗",
      title: "暗室冒险",
      text: "从一间黑暗小屋和一堆火开始，慢慢探索一个极简文字冒险世界。",
      tags: ["文字冒险", "探索", "MPL-2 许可"],
      playUrl: "https://doublespeakgames.github.io/adarkroom/",
      sourceUrl: "https://github.com/doublespeakgames/adarkroom",
      license: "MPL-2 许可",
    },
  ],
  cinema: [],
  shortVideos: [],
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function firstGlyph(value) {
  return Array.from(String(value || "C").trim())[0] || "C";
}

function mailto(email) {
  return email ? `mailto:${email}` : "";
}

function mergeObject(base, value) {
  return { ...base, ...(value && typeof value === "object" ? value : {}) };
}

function normalizeLinks(links) {
  if (!Array.isArray(links)) {
    return null;
  }
  return links
    .map((link) => ({
      label: String(link?.label ?? "").trim(),
      href: String(link?.href ?? "").trim(),
    }))
    .filter((link) => link.label && link.href);
}

function linksFromPerson(person) {
  const customLinks = normalizeLinks(person.links);
  if (customLinks) {
    return customLinks;
  }
  return [
    { label: "GitHub", href: person.github },
    { label: "Email", href: mailto(person.email) },
    { label: "Bilibili", href: person.bilibili },
    { label: "Telegram", href: person.telegram },
  ].filter((link) => link.href);
}

function normalizeData(rawData) {
  const data = mergeObject(defaultData, rawData);
  const legacyProfile = rawData.profile ?? {};
  const legacyHero = rawData.hero ?? {};
  const legacyAbout = rawData.about ?? {};
  const legacySite = rawData.site ?? {};
  const legacyContact = rawData.contact ?? {};
  const legacyFooter = rawData.footer ?? {};

  const person = mergeObject(defaultData.person, {
    displayName: legacyProfile.brandName,
    shortName: legacyProfile.brandName,
    brandMark: legacyProfile.brandMark,
    heroIntro: legacyHero.intro,
    aboutText: legacyAbout.text,
    contactText: legacyContact.text,
    footerText: legacyFooter.text,
  });
  Object.assign(person, rawData.person ?? {});

  const site = mergeObject(defaultData.site, legacySite);
  delete site.title;
  delete site.description;
  delete site.ogDescription;

  const hero = mergeObject(defaultData.hero, legacyHero);
  const sections = mergeObject(defaultData.sections, rawData.sections);

  const displayName = person.displayName || "Carlos Chen";
  const shortName = person.shortName || displayName;

  return {
    site: {
      title: `${displayName} 的小主页`,
      description: `${displayName} 的个人主页，收纳项目、灵感和联系方式。`,
      ogDescription: `${displayName} 的可爱风个人主页。`,
      themeColor: site.themeColor,
      heroImage: site.heroImage,
    },
    profile: {
      brandName: displayName,
      brandMark: person.brandMark || firstGlyph(displayName),
      avatar: person.avatar || "assets/avatar-peach.svg",
    },
    hero: {
      eyebrow: hero.eyebrow,
      title: `这里是 ${shortName} 的小小主页。`,
      titleName: shortName,
      intro: person.heroIntro,
      primaryButtonText: hero.primaryButtonText,
      primaryButtonHref: hero.primaryButtonHref,
      secondaryButtonText: hero.secondaryButtonText,
      secondaryButtonHref: mailto(person.email),
      keywords: hero.keywords ?? [],
    },
    about: {
      eyebrow: "About",
      title: "关于我",
      text: person.aboutText,
      facts: [
        { label: "常用 ID", value: person.username },
        { label: "身份", value: person.role },
        { label: "关注方向", value: person.focus },
        { label: "状态", value: person.status },
      ].filter((fact) => fact.value),
    },
    collectionSection: {
      eyebrow: sections.collectionEyebrow,
      title: sections.collectionTitle,
    },
    projectSection: {
      eyebrow: sections.projectEyebrow,
      title: sections.projectTitle,
    },
    personalToolsSection: {
      eyebrow: sections.personalToolsEyebrow,
      title: sections.personalToolsTitle,
      note: sections.personalToolsNote,
    },
    gameSection: {
      eyebrow: sections.gamesEyebrow,
      title: sections.gamesTitle,
      note: sections.gamesNote,
    },
    cinemaSection: {
      eyebrow: sections.cinemaEyebrow,
      title: sections.cinemaTitle,
      note: sections.cinemaNote,
    },
    shortVideosSection: {
      eyebrow: sections.shortVideosEyebrow,
      title: sections.shortVideosTitle,
      note: sections.shortVideosNote,
    },
    contact: {
      eyebrow: sections.contactEyebrow,
      title: sections.contactTitle,
      text: person.contactText,
    },
    footer: {
      text: person.footerText,
      backToTopText: sections.footerBackToTopText,
    },
    collectionItems: data.collectionItems ?? [],
    projects: data.projects ?? [],
    personalTools: data.personalTools ?? [],
    games: data.games ?? [],
    cinema: data.cinema ?? [],
    shortVideos: data.shortVideos ?? [],
    links: linksFromPerson(person),
  };
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) {
    node.textContent = value ?? "";
  }
}

function renderHeroTitle(hero) {
  const node = document.querySelector("[data-hero-title]");
  if (!node) {
    return;
  }
  const fallbackName = hero.title?.replace(/^这里是\s*/, "").replace(/\s*的小主页！\^ - \^$/, "") || "";
  const name = hero.titleName || fallbackName;
  node.innerHTML = `这里是 <span class="hero-name">${escapeHtml(name)}</span> 的小主页！^ - ^`;
}

function setAttr(selector, attr, value) {
  const node = document.querySelector(selector);
  if (node && value) {
    node.setAttribute(attr, value);
  }
}

function renderKeywords(keywords) {
  const container = document.querySelector('[data-render="keywords"]');
  container.innerHTML = (keywords ?? []).map((keyword) => `<li>${escapeHtml(keyword)}</li>`).join("");
}

function renderFacts(facts) {
  const container = document.querySelector('[data-render="facts"]');
  container.innerHTML = (facts ?? [])
    .map(
      (fact) => `
        <div>
          <dt>${escapeHtml(fact.label)}</dt>
          <dd>${escapeHtml(fact.value)}</dd>
        </div>
      `,
    )
    .join("");
}

function isVideoPath(value) {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(String(value || "").trim());
}

function isSafeMarkdownHref(value) {
  return !/^\s*javascript:/i.test(String(value || ""));
}

function renderMarkdownMedia(alt, src) {
  const cleanSrc = String(src || "").trim();
  if (!cleanSrc || !isSafeMarkdownHref(cleanSrc)) {
    return "";
  }
  if (isVideoPath(cleanSrc)) {
    return `<video class="markdown-media" src="${cleanSrc}" controls></video>`;
  }
  return `<img class="markdown-media" src="${cleanSrc}" alt="${alt || "Markdown 图片"}" loading="lazy">`;
}

function renderInlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => renderMarkdownMedia(alt, src))
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const cleanHref = String(href || "").trim();
      if (!cleanHref || !isSafeMarkdownHref(cleanHref)) {
        return label;
      }
      if (isVideoPath(cleanHref)) {
        return `<figure class="markdown-video"><video class="markdown-media" src="${cleanHref}" controls></video><figcaption>${label}</figcaption></figure>`;
      }
      return `<a href="${cleanHref}" target="_blank" rel="noreferrer">${label}</a>`;
    });
}

function markdownToHtml(markdown) {
  const lines = String(markdown || "").replaceAll("\r\n", "\n").split("\n");
  const html = [];
  let listOpen = false;

  const closeList = () => {
    if (listOpen) {
      html.push("</ul>");
      listOpen = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length + 2;
      html.push(`<h${level}>${renderInlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }
    const listItem = line.match(/^[-*]\s+(.+)$/);
    if (listItem) {
      if (!listOpen) {
        html.push("<ul>");
        listOpen = true;
      }
      html.push(`<li>${renderInlineMarkdown(listItem[1])}</li>`);
      continue;
    }
    closeList();
    html.push(`<p>${renderInlineMarkdown(line)}</p>`);
  }
  closeList();
  return html.join("");
}

function collectionDetailHref(item, index) {
  const id = item.id || String(index);
  return item.detailPage || `collection-detail.html?item=${encodeURIComponent(id)}`;
}
function renderCollection(items) {
  const container = document.querySelector('[data-render="collection"]');
  container.innerHTML = (items ?? [])
    .map(
      (item, index) => `
        <a class="collection-card" href="${escapeHtml(collectionDetailHref(item, index))}">
          <span class="collection-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.text)}</p>
          </div>
        </a>
      `,
    )
    .join("");
}
function projectActionHref(action) {
  if (action.type === "markdown") {
    const file = action.markdownFile || action.href || "";
    return `button-detail.html?title=${encodeURIComponent(action.label || "按钮详情")}&file=${encodeURIComponent(file)}`;
  }
  return action.href || action.file || "";
}

function renderProjectActions(actions) {
  const visibleActions = (actions ?? []).filter((action) => action.label && projectActionHref(action));
  if (!visibleActions.length) {
    return "";
  }
  return `<div class="project-actions">${visibleActions
    .map((action) => {
      const href = projectActionHref(action);
      const target = action.type === "markdown" ? "_self" : "_blank";
      return `<a class="project-action" href="${escapeHtml(href)}" target="${target}" rel="noreferrer">${escapeHtml(action.label)}</a>`;
    })
    .join("")}</div>`;
}

function renderProjects(projects) {
  const container = document.querySelector('[data-render="projects"]');
  container.innerHTML = (projects ?? [])
    .map(
      (project) => `
        <article class="project-card">
          <div>
            <h3>${escapeHtml(project.title)}</h3>
            <p>${escapeHtml(project.text)}</p>
          </div>
          <div class="project-meta">
            <div class="project-tags">
              ${(project.tags ?? []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
            </div>
            ${renderProjectActions(project.actions)}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderPersonalTools(tools) {
  const container = document.querySelector('[data-render="personal-tools"]');
  if (!container) {
    return;
  }

  const visibleTools = (tools ?? []).filter((tool) => tool.title || tool.href);
  if (!visibleTools.length) {
    container.innerHTML = `
      <article class="personal-tool-empty">
        <span aria-hidden="true">+</span>
        <div>
          <h3>等待添加第一个工具</h3>
          <p>告诉我你想放哪些个人工具，我会把入口、说明和打开方式都整理到这里。</p>
        </div>
      </article>
    `;
    return;
  }

  container.innerHTML = visibleTools
    .map((tool) => {
      const href = tool.href || tool.url || "";
      const target = tool.target || (href.startsWith("#") || href.startsWith(".") || href.endsWith(".html") ? "_self" : "_blank");
      return `
        <article class="personal-tool-card">
          ${
            tool.iconImage
              ? `<img class="personal-tool-icon-image" src="${escapeHtml(tool.iconImage)}" alt="">`
              : `<div class="personal-tool-icon" aria-hidden="true">${escapeHtml(tool.icon || firstGlyph(tool.title || "T"))}</div>`
          }
          <div>
            <h3>${escapeHtml(tool.title || "未命名工具")}</h3>
            ${tool.text ? `<p>${escapeHtml(tool.text)}</p>` : ""}
          </div>
          <div class="project-meta">
            <div class="project-tags">
              ${(tool.tags ?? []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
            </div>
            ${
              href
                ? `<div class="project-actions"><a class="project-action" href="${escapeHtml(href)}" target="${escapeHtml(target)}" rel="noreferrer">${escapeHtml(tool.actionLabel || "打开工具")}</a></div>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function renderGames(games) {
  const container = document.querySelector('[data-render="games"]');
  if (!container) {
    return;
  }
  container.innerHTML = (games ?? [])
    .map(
      (game) => `
        <article class="game-card">
          <div class="game-orbit" aria-hidden="true">${escapeHtml(game.icon || "▣")}</div>
          <div>
            <div class="game-card-head">
              <h3>${escapeHtml(game.title)}</h3>
              ${game.license ? `<span>${escapeHtml(game.license)}</span>` : ""}
            </div>
            <p>${escapeHtml(game.text)}</p>
          </div>
          <div class="project-meta">
            <div class="project-tags">
              ${(game.tags ?? []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="project-actions">
              ${game.playUrl ? `<a class="project-action" href="${escapeHtml(game.playUrl)}" target="_blank" rel="noreferrer">开始玩</a>` : ""}
              ${game.sourceUrl ? `<a class="project-action" href="${escapeHtml(game.sourceUrl)}" target="_blank" rel="noreferrer">源码</a>` : ""}
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderGameButtons(games) {
  const container = document.querySelector('[data-render="game-buttons"]');
  if (!container) {
    return;
  }

  const playableGames = (games ?? []).filter((game) => game.title && game.playUrl);
  container.innerHTML = playableGames
    .map(
      (game) => `
        <a class="game-play-button" href="${escapeHtml(game.playUrl)}" target="_blank" rel="noreferrer">
          <span aria-hidden="true">${escapeHtml(game.icon || "▶")}</span>
          ${escapeHtml(game.title)}
        </a>
      `,
    )
    .join("");
}

function normalizeCinemaSubtitles(item) {
  if (Array.isArray(item?.subtitles)) {
    return item.subtitles
      .map((subtitle) => ({
        src: String(subtitle?.src ?? "").trim(),
        srclang: String(subtitle?.srclang ?? "zh").trim() || "zh",
        label: String(subtitle?.label ?? "中文").trim() || "中文",
        default: Boolean(subtitle?.default),
      }))
      .filter((subtitle) => subtitle.src);
  }
  if (item?.subtitle) {
    return [{ src: item.subtitle, srclang: "zh", label: "中文", default: true }];
  }
  return [];
}

function isSplitVideoPath(path) {
  return /\.split\.json($|[?#])/.test(String(path ?? ""));
}

function isStreamVideoPath(path) {
  return /\.stream\.json($|[?#])/.test(String(path ?? ""));
}

function mediaFolderLabel(path, rootPrefix) {
  const clean = String(path ?? "").split(/[?#]/)[0];
  if (!clean.startsWith(rootPrefix)) {
    return "";
  }
  const rest = clean.slice(rootPrefix.length).replace(/^\/+/, "");
  const parts = rest.split("/").filter(Boolean);
  parts.pop();
  return parts.join(" / ");
}

function clearVideoObjectUrl(video) {
  if (video && window.SplitVideoLoader) {
    window.SplitVideoLoader.detach(video);
  } else if (video) {
    video.removeAttribute("src");
  }
}

async function applyVideoSource(video, sourcePath) {
  clearVideoObjectUrl(video);
  video.removeAttribute("src");
  if (!sourcePath) {
    video.load();
    return "";
  }
  if (isSplitVideoPath(sourcePath) || isStreamVideoPath(sourcePath)) {
    if (!window.SplitVideoLoader) throw new Error("split video loader unavailable");
    return window.SplitVideoLoader.attach(video, sourcePath);
  }
  video.src = sourcePath;
  video.load();
  return sourcePath;
}

let cinemaLoadToken = 0;

async function setCinemaItem(item) {
  const player = document.querySelector("[data-cinema-player]");
  const title = document.querySelector("[data-cinema-current-title]");
  const description = document.querySelector("[data-cinema-current-description]");
  if (!player || !item) {
    return;
  }

  const loadToken = ++cinemaLoadToken;
  player.pause();
  clearVideoObjectUrl(player);
  player.innerHTML = "";
  player.removeAttribute("src");
  player.removeAttribute("poster");
  if (item.poster) {
    player.setAttribute("poster", item.poster);
  }
  normalizeCinemaSubtitles(item).forEach((subtitle, index) => {
    const track = document.createElement("track");
    track.kind = "subtitles";
    track.src = subtitle.src;
    track.srclang = subtitle.srclang;
    track.label = subtitle.label;
    if (subtitle.default || index === 0) {
      track.default = true;
    }
    player.append(track);
  });
  if (title) {
    title.textContent = isSplitVideoPath(item.video) ? "正在装载分片视频..." : item.title || "未命名视频";
  }
  if (description) {
    description.textContent = item.description || "这部视频还没有说明。";
  }
  try {
    await applyVideoSource(player, item.video || "");
    if (loadToken !== cinemaLoadToken) return;
    if (title) {
      title.textContent = item.title || "未命名视频";
    }
  } catch (error) {
    if (title) {
      title.textContent = "视频加载失败";
    }
    if (description) {
      description.textContent = "分片文件没有加载成功，请检查上传和同步是否完整。";
    }
  }
}

function renderCinema(cinemaItems) {
  const list = document.querySelector('[data-render="cinema-list"]');
  const player = document.querySelector("[data-cinema-player]");
  if (!list || !player) {
    return;
  }

  const items = (cinemaItems ?? []).filter((item) => item?.video);
  items.filter((item) => isSplitVideoPath(item.video) || isStreamVideoPath(item.video)).forEach((item) => {
    window.SplitVideoLoader?.preload(item.video).catch(() => {});
  });
  if (!items.length) {
    player.removeAttribute("src");
    player.removeAttribute("poster");
    clearVideoObjectUrl(player);
    player.innerHTML = "";
    list.innerHTML = `
      <div class="cinema-empty">
        <strong>片库暂时是空的</strong>
        <span>打开编辑器的“电影院”栏目，上传视频和字幕后，这里就会自动出现。</span>
      </div>
    `;
    setText("[data-cinema-current-title]", "还没有视频");
    setText("[data-cinema-current-description]", "在编辑器里上传视频后，这里会变成你的私人放映厅。");
    return;
  }

  list.innerHTML = items
    .map(
      (item, index) => `
        <button class="cinema-item" type="button" data-cinema-index="${index}">
          <span class="cinema-thumb" ${item.poster ? `style="background-image: url('${escapeHtml(item.poster)}')"` : ""}>
            ${item.poster ? "" : escapeHtml(firstGlyph(item.title || "影"))}
          </span>
          <span>
            <strong>${escapeHtml(item.title || "未命名视频")}</strong>
            ${mediaFolderLabel(item.video, "media/cinema") ? `<b class="media-path">${escapeHtml(mediaFolderLabel(item.video, "media/cinema"))}</b>` : ""}
            <small>${escapeHtml(item.description || "点击开始播放")}</small>
            ${(item.tags ?? []).length ? `<em>${(item.tags ?? []).map((tag) => escapeHtml(tag)).join(" / ")}</em>` : ""}
          </span>
        </button>
      `,
    )
    .join("");

  list.querySelectorAll("[data-cinema-index]").forEach((button) => {
    button.addEventListener("click", () => {
      list.querySelectorAll(".cinema-item").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      setCinemaItem(items[Number(button.dataset.cinemaIndex)]);
    });
  });
  const firstButton = list.querySelector('[data-cinema-index="0"]');
  firstButton?.classList.add("is-active");
  setCinemaItem(items[0]);
}

function renderShortVideos(shortVideos) {
  const container = document.querySelector('[data-render="short-videos"]');
  if (!container) {
    return;
  }
  const items = window.SplitVideoCore?.filterShortMediaItems(shortVideos) ??
    (shortVideos ?? []).filter((item) => item?.video || item?.poster);
  if (!items.length) {
    container.innerHTML = `
      <div class="short-video-empty">
        <strong>还没有短视频</strong>
        <span>在编辑器“视频展示”里上传后，这里会变成一排可以滑动的小视频。</span>
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map(
      (item, index) => `
        <article class="short-video-card" data-short-video-index="${index}">
          <div class="short-video-frame">
            ${item.video
              ? `<video class="short-video-player" controls playsinline preload="auto" ${item.poster ? `poster="${escapeHtml(item.poster)}"` : ""}></video>`
              : `<button class="short-video-image-button" type="button" data-short-image="${escapeHtml(item.poster)}" data-short-image-title="${escapeHtml(item.title || "未命名图片")}" aria-label="放大查看 ${escapeHtml(item.title || "未命名图片")}">
                  <img class="short-video-image" src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.title || "未命名图片")}" loading="lazy" decoding="async">
                  <span aria-hidden="true">点击放大</span>
                </button>`}
          </div>
          <div class="short-video-copy">
            <h3>${escapeHtml(item.title || (item.video ? "未命名视频" : "未命名图片"))}</h3>
            ${mediaFolderLabel(item.video || item.poster, "media/short-videos") ? `<b class="media-path">${escapeHtml(mediaFolderLabel(item.video || item.poster, "media/short-videos"))}</b>` : ""}
            <p>${escapeHtml(item.description || (item.video ? "点击播放这个短视频。" : "图片展示。"))}</p>
            ${(item.tags ?? []).length ? `<div>${(item.tags ?? []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
          </div>
        </article>
      `,
    )
    .join("");

  container.querySelectorAll("[data-short-video-index]").forEach((card) => {
    const item = items[Number(card.dataset.shortVideoIndex)];
    const video = card.querySelector("video");
    if (!item.video || !video) return;
    const load = async (playAfterLoad) => {
      if (video.dataset.loadedSource === item.video) {
        if (playAfterLoad) {
          video.play().catch(() => {});
        }
        return;
      }
      try {
        await applyVideoSource(video, item.video);
        video.dataset.loadedSource = item.video;
        if (playAfterLoad) {
          video.play().catch(() => {});
        }
      } catch (error) {
        video.setAttribute("aria-label", "视频加载失败，点击重试");
        video.addEventListener("click", () => load(true), { once: true });
      }
    };
    if (isSplitVideoPath(item.video) || isStreamVideoPath(item.video)) {
      window.SplitVideoLoader?.preload(item.video).catch(() => {});
      load(false);
    } else {
      load(false);
    }
  });
  container.querySelectorAll("[data-short-image]").forEach((button) => {
    button.addEventListener("click", () => openImageLightbox(button.dataset.shortImage, button.dataset.shortImageTitle));
  });
}

function openImageLightbox(source, title) {
  let dialog = document.querySelector("[data-image-lightbox]");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.className = "image-lightbox";
    dialog.dataset.imageLightbox = "";
    dialog.innerHTML = `
      <div class="image-lightbox-panel">
        <div class="image-lightbox-toolbar">
          <strong data-image-lightbox-title></strong>
          <div>
            <a data-image-lightbox-original target="_blank" rel="noreferrer">查看原图</a>
            <button type="button" data-image-lightbox-close aria-label="关闭大图">关闭</button>
          </div>
        </div>
        <div class="image-lightbox-stage">
          <img data-image-lightbox-image alt="">
        </div>
      </div>`;
    document.body.append(dialog);
    dialog.querySelector("[data-image-lightbox-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      dialog.querySelector("[data-image-lightbox-image]").removeAttribute("src");
    });
  }
  const safeTitle = title || "图片预览";
  const image = dialog.querySelector("[data-image-lightbox-image]");
  dialog.querySelector("[data-image-lightbox-title]").textContent = safeTitle;
  dialog.querySelector("[data-image-lightbox-original]").href = source;
  image.src = source;
  image.alt = safeTitle;
  if (!dialog.open) dialog.showModal();
}

function renderLinks(links) {
  const container = document.querySelector('[data-render="links"]');
  container.innerHTML = (links ?? [])
    .map(
      (link) =>
        `<a href="${escapeHtml(link.href)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)}</a>`,
    )
    .join("");
}

function renderPage(rawData) {
  const data = normalizeData(rawData);

  document.title = data.site.title;
  setAttr("[data-site-description]", "content", data.site.description);
  setAttr("[data-theme-color]", "content", data.site.themeColor);
  setAttr("[data-og-title]", "content", data.site.title);
  setAttr("[data-og-description]", "content", data.site.ogDescription);
  setAttr("[data-og-image]", "content", data.site.heroImage);

  setText("[data-brand-mark]", data.profile.brandMark);
  setText("[data-brand-name]", data.profile.brandName);
  setText("[data-intro-mark]", data.profile.brandMark);
  setText("[data-intro-name]", data.profile.brandName);
  setAttr("[data-avatar]", "src", data.profile.avatar);
  setAttr("[data-avatar]", "alt", `${data.profile.brandName} 的头像`);

  setText("[data-hero-eyebrow]", data.hero.eyebrow);
  renderHeroTitle(data.hero);
  setText("[data-hero-intro]", data.hero.intro);
  setText("[data-hero-primary]", data.hero.primaryButtonText);
  setText("[data-hero-secondary]", data.hero.secondaryButtonText);
  setAttr("[data-hero-primary]", "href", data.hero.primaryButtonHref);
  setAttr("[data-hero-secondary]", "href", data.hero.secondaryButtonHref);
  setAttr("[data-hero-image]", "src", data.site.heroImage);

  setText("[data-about-eyebrow]", data.about.eyebrow);
  setText("[data-about-title]", data.about.title);
  setText("[data-about-text]", data.about.text);

  setText("[data-collection-eyebrow]", data.collectionSection.eyebrow);
  setText("[data-collection-title]", data.collectionSection.title);
  setText("[data-project-eyebrow]", data.projectSection.eyebrow);
  setText("[data-project-title]", data.projectSection.title);
  setText("[data-personal-tools-eyebrow]", data.personalToolsSection.eyebrow);
  setText("[data-personal-tools-title]", data.personalToolsSection.title);
  setText("[data-personal-tools-note]", data.personalToolsSection.note);
  setText("[data-games-eyebrow]", data.gameSection.eyebrow);
  setText("[data-games-title]", data.gameSection.title);
  setText("[data-games-note]", data.gameSection.note);
  setText("[data-cinema-eyebrow]", data.cinemaSection.eyebrow);
  setText("[data-cinema-title]", data.cinemaSection.title);
  setText("[data-cinema-note]", data.cinemaSection.note);
  setText("[data-short-videos-eyebrow]", data.shortVideosSection.eyebrow);
  setText("[data-short-videos-title]", data.shortVideosSection.title);
  setText("[data-short-videos-note]", data.shortVideosSection.note);

  setText("[data-contact-eyebrow]", data.contact.eyebrow);
  setText("[data-contact-title]", data.contact.title);
  setText("[data-contact-text]", data.contact.text);
  setText("[data-footer-text]", data.footer.text);
  setText("[data-footer-top]", data.footer.backToTopText);

  renderKeywords(data.hero.keywords);
  renderFacts(data.about.facts);
  renderShortVideos(data.shortVideos);
  renderCollection(data.collectionItems);
  renderProjects(data.projects);
  renderPersonalTools(data.personalTools);
  renderGameButtons(data.games);
  renderGames(data.games);
  renderCinema(data.cinema);
  renderLinks(data.links);
}

function renderPersonalToolsPage(rawData) {
  const data = normalizeData(rawData);

  document.title = `${data.personalToolsSection.title} - ${data.site.title}`;
  setText("[data-brand-mark]", data.profile.brandMark);
  setText("[data-brand-name]", data.profile.brandName);
  setText("[data-personal-tools-eyebrow]", data.personalToolsSection.eyebrow);
  setText("[data-personal-tools-title]", data.personalToolsSection.title);
  setText("[data-personal-tools-note]", data.personalToolsSection.note);
  setText("[data-footer-text]", data.footer.text);
  renderPersonalTools(data.personalTools);
}


function collectionItemFromUrl(items) {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("item") || "0";
  return (
    items.find((item) => item.id === requested) ||
    items[Number(requested)] ||
    items[0]
  );
}

async function loadMarkdownFile(path, fallback) {
  if (!path) {
    return fallback || "";
  }
  try {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`${path} ${response.status}`);
    }
    return await response.text();
  } catch (error) {
    console.warn("Using fallback markdown because the markdown file could not be loaded.", error);
    return fallback || "";
  }
}

async function renderCollectionDetailPage(rawData) {
  const data = normalizeData(rawData);
  const item = collectionItemFromUrl(data.collectionItems);
  if (!item) {
    setText("[data-detail-title]", "没有找到这个收藏夹");
    return;
  }

  document.title = `${item.title} - ${data.site.title}`;
  setText("[data-detail-brand]", data.profile.brandName);
  setText("[data-detail-title]", item.title);
  setText("[data-detail-summary]", item.text);
  setAttr("[data-detail-back]", "href", "./#collection");

  const image = document.querySelector("[data-detail-image]");
  if (image) {
    image.hidden = !item.detailImage;
    image.src = item.detailImage || "";
    image.alt = item.title ? `${item.title} 的图片` : "收藏夹图片";
  }

  const video = document.querySelector("[data-detail-video]");
  if (video) {
    video.hidden = !item.detailVideo;
    video.src = item.detailVideo || "";
  }

  const markdown = await loadMarkdownFile(item.markdownFile, item.detailMarkdown || item.text);
  const body = document.querySelector("[data-detail-markdown]");
  if (body) {
    body.innerHTML = markdownToHtml(markdown);
  }
}

async function renderButtonDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const title = params.get("title") || "按钮详情";
  const file = params.get("file") || "";

  document.title = title;
  setText("[data-detail-brand]", "水蜜桃");
  setText("[data-detail-title]", title);
  setText("[data-detail-summary]", "");
  setAttr("[data-detail-back]", "href", "./#projects");

  const markdown = await loadMarkdownFile(file, `### ${title}\n这里还没有内容。`);
  const body = document.querySelector("[data-detail-markdown]");
  if (body) {
    body.innerHTML = markdownToHtml(markdown);
  }
}
async function loadData() {
  try {
    const response = await fetch("site-data.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`site-data.json ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("Using built-in page data because site-data.json could not be loaded.", error);
    return defaultData;
  }
}


function initOpeningAnimation() {
  const screen = document.querySelector("[data-opening-screen]");
  if (!screen || screen.dataset.started === "true") {
    return;
  }
  screen.dataset.started = "true";
  document.body.classList.add("opening-active");

  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const skipBtn = screen.querySelector("[data-opening-skip]");
  const canvas = screen.querySelector("[data-opening-canvas]");
  const svgEl = screen.querySelector("[data-opening-svg]");

  const leadLeft = screen.querySelector("[data-lead-left]");
  const leadRight = screen.querySelector("[data-lead-right]");
  const arcUL = screen.querySelector("[data-arc-ul]");
  const arcLL = screen.querySelector("[data-arc-ll]");
  const arcUR = screen.querySelector("[data-arc-ur]");
  const arcLR = screen.querySelector("[data-arc-lr]");

  const liftDelay = prefersReducedMotion ? 120 : 1620;
  const titleDelay = prefersReducedMotion ? 160 : 1780;
  const rippleDelay = prefersReducedMotion ? 560 : 2960;
  const rippleDuration = prefersReducedMotion ? 220 : 1280;

  let done = false;
  let rafId = 0;
  let rippleStart = 0;
  let crownBurstFired = false;
  let liftBurstFired = false;
  const timers = [];

  const cleanupAll = () => {
    while (timers.length) {
      window.clearTimeout(timers.pop());
    }
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  // Lightweight 60fps Canvas Light, Sprite-Particle & Stroke-Only Specular Wave Engine
  const ctx = !prefersReducedMotion && canvas ? canvas.getContext("2d", { alpha: true }) : null;
  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let cachedCTM = null;

  const resizeCanvas = () => {
    if (!canvas || !ctx) {
      return;
    }
    vw = window.innerWidth;
    vh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cachedCTM = svgEl?.getScreenCTM?.() || null;
  };

  const svgPointToScreen = (x, y) => {
    if (cachedCTM) {
      return {
        x: x * cachedCTM.a + y * cachedCTM.c + cachedCTM.e,
        y: x * cachedCTM.b + y * cachedCTM.d + cachedCTM.f,
      };
    }
    return { x: vw / 2, y: vh / 2 };
  };

  // Pre-cache path lengths once so getTotalLength() is never called inside rAF
  const pathLengths = new Map();
  [leadLeft, leadRight, arcUL, arcLL, arcUR, arcLR].forEach((el) => {
    if (el && typeof el.getTotalLength === "function") {
      pathLengths.set(el, el.getTotalLength());
    }
  });

  const samplePathScreenPoint = (pathEl, progress) => {
    const total = pathLengths.get(pathEl);
    if (!total) {
      return null;
    }
    const pt = pathEl.getPointAtLength(Math.max(0, Math.min(1, progress)) * total);
    return svgPointToScreen(pt.x, pt.y);
  };

  const PALETTE = [
    "255, 255, 255",
    "255, 214, 230",
    "255, 234, 174",
    "244, 140, 178",
    "176, 238, 218",
  ];

  // Pre-bake 64x64 soft glow sprites once (avoids per-particle createRadialGradient every frame!)
  const glowSprites = PALETTE.map((rgb) => {
    const off = document.createElement("canvas");
    off.width = 64;
    off.height = 64;
    const octx = off.getContext("2d");
    const g = octx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255, 255, 255, 1)");
    g.addColorStop(0.32, `rgba(${rgb}, 0.78)`);
    g.addColorStop(0.68, `rgba(${rgb}, 0.22)`);
    g.addColorStop(1, `rgba(${rgb}, 0)`);
    octx.fillStyle = g;
    octx.fillRect(0, 0, 64, 64);
    return off;
  });

  const ambientParticles = [];
  const sparkParticles = [];
  const flares = [];

  if (ctx) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    for (let i = 0; i < 34; i += 1) {
      ambientParticles.push({
        x: Math.random() * vw,
        y: Math.random() * vh,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.15 - Math.random() * 0.34,
        r: i < 10 ? 14 + Math.random() * 24 : 2.2 + Math.random() * 3.2,
        bokeh: i < 10,
        phase: Math.random() * Math.PI * 2,
        speed: 0.016 + Math.random() * 0.028,
        colorIdx: i % PALETTE.length,
        alpha: i < 10 ? 0.24 + Math.random() * 0.22 : 0.48 + Math.random() * 0.42,
      });
    }
  }

  const spawnSpark = (x, y, opts = {}) => {
    if (!ctx || sparkParticles.length > 160) {
      return;
    }
    const angle = opts.angle ?? Math.random() * Math.PI * 2;
    const speed = opts.speed ?? 0.45 + Math.random() * 1.7;
    sparkParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed + (opts.biasY ?? -0.18),
      r: opts.r ?? 1.6 + Math.random() * 2.6,
      life: 0,
      maxLife: opts.maxLife ?? 500 + Math.random() * 480,
      star: opts.star ?? Math.random() > 0.52,
      colorIdx: opts.colorIdx ?? Math.floor(Math.random() * PALETTE.length),
    });
  };

  const spawnFlare = (x, y, maxRadius, duration, colorIdx = 2) => {
    if (!ctx) {
      return;
    }
    flares.push({ x, y, maxRadius, duration, age: 0, colorIdx });
  };

  const drawFourPointStar = (x, y, radius, alpha, colorIdx) => {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = `rgb(${PALETTE[colorIdx]})`;
    ctx.beginPath();
    const inner = radius * 0.26;
    ctx.moveTo(x, y - radius);
    ctx.lineTo(x + inner, y - inner);
    ctx.lineTo(x + radius, y);
    ctx.lineTo(x + inner, y + inner);
    ctx.lineTo(x, y + radius);
    ctx.lineTo(x - inner, y + inner);
    ctx.lineTo(x - radius, y);
    ctx.lineTo(x - inner, y - inner);
    ctx.closePath();
    ctx.fill();
  };

  const drawGlowSprite = (x, y, radius, alpha, colorIdx) => {
    ctx.globalAlpha = alpha;
    const d = radius * 2;
    ctx.drawImage(glowSprites[colorIdx], x - radius, y - radius, d, d);
  };

  // Ultra-fast stroke-only specular sunlight reflection arcs along the giant water wave crest (<0.5ms/frame)
  const drawSpecularWaveArcs = (cx, cy, maxR, progress, bandWidth, alphaBoost) => {
    if (progress <= 0 || progress >= 1 || !ctx) {
      return;
    }
    const eased = 1 - Math.pow(1 - progress, 2.3);
    const radius = Math.max(24, eased * maxR);
    const fade = Math.sin(progress * Math.PI) * alphaBoost;

    ctx.save();
    ctx.lineCap = "round";

    // Soft wide luminous ring shimmer
    ctx.globalAlpha = 0.26 * fade;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = bandWidth * 0.28;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Iridescent peach-gold outer caustic rim
    ctx.globalAlpha = 0.32 * fade;
    ctx.strokeStyle = "#ffd6e6";
    ctx.lineWidth = bandWidth * 0.12;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + bandWidth * 0.16, -Math.PI * 0.92, Math.PI * 0.08);
    ctx.stroke();

    // High-reflectance liquid mirror sunlight highlight arcs (top-left & bottom-right)
    ctx.globalAlpha = 0.72 * fade;
    ctx.strokeStyle = "#fffdf8";
    ctx.lineWidth = Math.max(7, bandWidth * 0.09);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, -Math.PI * 0.84, -Math.PI * 0.22);
    ctx.stroke();

    ctx.globalAlpha = 0.92 * fade;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 3, -Math.PI * 0.68, -Math.PI * 0.36);
    ctx.stroke();

    ctx.globalAlpha = 0.54 * fade;
    ctx.strokeStyle = "#fff8ee";
    ctx.lineWidth = Math.max(5, bandWidth * 0.065);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, Math.PI * 0.16, Math.PI * 0.68);
    ctx.stroke();

    ctx.restore();
  };

  const animStart = performance.now();
  let lastFrame = animStart;

  const renderLoop = (now) => {
    const dt = Math.min(40, now - lastFrame);
    lastFrame = now;
    const elapsed = now - animStart;

    if (ctx) {
      ctx.clearRect(0, 0, vw, vh);
      const fadeAll = done && rippleStart ? Math.max(0, 1 - Math.max(0, (now - rippleStart - 220) / (rippleDuration - 220))) : 1;

      // Ambient drifting bokeh & starlight dust using pre-baked sprites
      for (const p of ambientParticles) {
        p.x += p.vx * (dt * 0.06);
        p.y += p.vy * (dt * 0.06);
        p.phase += p.speed * (dt * 0.06);
        if (p.y < -40) {
          p.y = vh + 40;
          p.x = Math.random() * vw;
        }
        if (p.x < -40) p.x = vw + 40;
        if (p.x > vw + 40) p.x = -40;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        const a = p.alpha * twinkle * fadeAll;
        if (a <= 0.015) continue;

        if (p.bokeh) {
          drawGlowSprite(p.x, p.y, p.r, a, p.colorIdx);
        } else {
          drawFourPointStar(p.x, p.y, p.r * 1.9, a, p.colorIdx);
        }
      }

      // Beat 1: Luminous comet heads & spark trails following incoming lead lines
      if (!done && elapsed < 540) {
        const p = Math.min(1, elapsed / 520);
        const eased = 1 - Math.pow(1 - p, 1.8);
        const ptL = samplePathScreenPoint(leadLeft, eased);
        const ptR = samplePathScreenPoint(leadRight, eased);
        if (ptL) {
          drawGlowSprite(ptL.x, ptL.y, 26, 0.95, 2);
          spawnSpark(ptL.x, ptL.y, { speed: 0.7 + Math.random() * 1.3, maxLife: 520 });
          if (Math.random() < 0.6) spawnSpark(ptL.x, ptL.y, { r: 2.2, star: true, maxLife: 620 });
        }
        if (ptR) {
          drawGlowSprite(ptR.x, ptR.y, 26, 0.95, 2);
          spawnSpark(ptR.x, ptR.y, { speed: 0.7 + Math.random() * 1.3, maxLife: 520 });
          if (Math.random() < 0.6) spawnSpark(ptR.x, ptR.y, { r: 2.2, star: true, maxLife: 620 });
        }
      }

      // Beat 1b: Luminous sparks tracing the 4 peach contour arcs
      if (!done && elapsed >= 430 && elapsed < 1200) {
        const p = Math.min(1, (elapsed - 430) / 740);
        const eased = 1 - Math.pow(1 - p, 2.2);
        const fadeTip = p > 0.8 ? (1 - p) / 0.2 : 1;
        const pts = [
          samplePathScreenPoint(arcUL, eased),
          samplePathScreenPoint(arcUR, eased),
          samplePathScreenPoint(arcLL, eased),
          samplePathScreenPoint(arcLR, eased),
        ];
        pts.forEach((pt, idx) => {
          if (!pt) return;
          if (idx < 2) drawGlowSprite(pt.x, pt.y, 22, fadeTip * 0.85, 1);
          if (Math.random() < 0.55) {
            spawnSpark(pt.x, pt.y, { speed: 0.5 + Math.random() * 1.1, maxLife: 580 });
          }
        });
      }

      // Crown starburst flare when peach completes
      if (!done && !crownBurstFired && elapsed >= 1060) {
        crownBurstFired = true;
        const crown = svgPointToScreen(600, 118);
        const center = svgPointToScreen(600, 210);
        spawnFlare(crown.x, crown.y, 115, 700, 0);
        spawnFlare(center.x, center.y, 200, 860, 1);
        for (let i = 0; i < 24; i += 1) {
          const angle = (i / 24) * Math.PI * 2 + Math.random() * 0.2;
          spawnSpark(crown.x, crown.y, {
            angle,
            speed: 0.8 + Math.random() * 2.4,
            r: 1.8 + Math.random() * 2.4,
            star: i % 2 === 0,
            maxLife: 720 + Math.random() * 440,
          });
        }
      }

      // Rising champagne sparkles as peach lifts & title emerges
      if (!done && elapsed >= liftDelay && elapsed < rippleDelay) {
        if (!liftBurstFired) {
          liftBurstFired = true;
          spawnFlare(vw / 2, vh * 0.6, 175, 720, 2);
        }
        if (Math.random() < 0.32) {
          spawnSpark(vw * (0.3 + Math.random() * 0.4), vh * (0.48 + Math.random() * 0.22), {
            angle: -Math.PI / 2 + (Math.random() - 0.5) * 0.8,
            speed: 0.4 + Math.random() * 0.85,
            r: 1.5 + Math.random() * 2.1,
            star: true,
            maxLife: 840,
          });
        }
      }

      // Expanding light flares using pre-baked sprites
      for (let i = flares.length - 1; i >= 0; i -= 1) {
        const f = flares[i];
        f.age += dt;
        const t = f.age / f.duration;
        if (t >= 1) {
          flares.splice(i, 1);
          continue;
        }
        const r = Math.max(10, (1 - Math.pow(1 - t, 3)) * f.maxRadius);
        const alpha = Math.sin(t * Math.PI) * 0.62 * fadeAll;
        drawGlowSprite(f.x, f.y, r, alpha, f.colorIdx);
      }

      // Active spark particles
      for (let i = sparkParticles.length - 1; i >= 0; i -= 1) {
        const s = sparkParticles[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparkParticles.splice(i, 1);
          continue;
        }
        s.x += s.vx * (dt * 0.06);
        s.y += s.vy * (dt * 0.06);
        s.vx *= 0.985;
        s.vy *= 0.985;
        const progress = s.life / s.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.9;
        if (s.star) {
          drawFourPointStar(s.x, s.y, s.r * (2.5 - progress * 0.7), alpha, s.colorIdx);
        } else {
          drawGlowSprite(s.x, s.y, s.r * 3.0, alpha, s.colorIdx);
        }
      }

      // Beat 4: Ultra-smooth stroke-only specular reflection crests + dancing water-glint droplets
      if (done && rippleStart) {
        const rp = Math.min(1, (now - rippleStart) / rippleDuration);
        const cx = vw / 2;
        const cy = vh / 2;
        const maxR = Math.hypot(vw, vh) * 0.7;

        drawSpecularWaveArcs(cx, cy, maxR, Math.min(1, rp / 0.85), Math.max(140, maxR * 0.2), 1.0);
        if (rp > 0.24) {
          const rp2 = Math.min(1, (rp - 0.24) / 0.76);
          drawSpecularWaveArcs(cx, cy, maxR * 1.04, rp2, Math.max(170, maxR * 0.24), 0.72);
        }

        if (rp < 0.68 && Math.random() < 0.45) {
          const r1 = (1 - Math.pow(1 - Math.min(1, rp / 0.85), 2.3)) * maxR;
          const a = Math.random() * Math.PI * 2;
          spawnSpark(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, {
            angle: a,
            speed: 0.6 + Math.random() * 1.1,
            r: 2.0 + Math.random() * 2.2,
            star: true,
            colorIdx: 0,
            maxLife: 440,
          });
        }
      }

      ctx.globalAlpha = 1;
    }

    rafId = window.requestAnimationFrame(renderLoop);
  };

  if (ctx) {
    rafId = window.requestAnimationFrame(renderLoop);
  }

  const triggerWaterRipple = () => {
    if (done) {
      return;
    }
    done = true;
    while (timers.length) {
      window.clearTimeout(timers.pop());
    }
    rippleStart = performance.now();
    screen.classList.add("is-peach-lifted", "is-title-visible", "is-rippling");
    document.body.classList.add("opening-revealed");

    timers.push(
      window.setTimeout(() => {
        cleanupAll();
        window.removeEventListener("resize", resizeCanvas);
        screen.remove();
        document.body.classList.remove("opening-active");
        window.setTimeout(() => document.body.classList.remove("opening-revealed"), 500);
      }, rippleDuration),
    );
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      window.removeEventListener("keydown", onKeyDown);
      triggerWaterRipple();
    }
  };

  skipBtn?.addEventListener("click", () => {
    window.removeEventListener("keydown", onKeyDown);
    triggerWaterRipple();
  });
  window.addEventListener("keydown", onKeyDown);

  timers.push(window.setTimeout(() => screen.classList.add("is-peach-lifted"), liftDelay));
  timers.push(window.setTimeout(() => screen.classList.add("is-title-visible"), titleDelay));
  timers.push(
    window.setTimeout(() => {
      window.removeEventListener("keydown", onKeyDown);
      triggerWaterRipple();
    }, rippleDelay),
  );
}

function initPageMotion() {
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  const header = document.querySelector("[data-site-header]");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-section]"));
  const sections = navLinks
    .map((link) => ({
      id: link.dataset.navSection,
      link,
      el: document.getElementById(link.dataset.navSection),
    }))
    .filter((entry) => entry.el);

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    if (!sections.length) {
      return;
    }
    const probe = window.scrollY + Math.min(280, window.innerHeight * 0.35);
    let activeId = "";
    for (const entry of sections) {
      if (entry.el.offsetTop <= probe) {
        activeId = entry.id;
      }
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = sections[sections.length - 1].id;
    }
    for (const entry of sections) {
      entry.link.classList.toggle("is-active", entry.id === activeId);
    }
  };

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          updateScrollState();
          scrollTicking = false;
        });
      }
    },
    { passive: true },
  );
  updateScrollState();

  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  } else {
    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    revealNodes.forEach((node) => observer.observe(node));
  }

  const shelf = document.querySelector("[data-video-shelf]");
  const prevBtn = document.querySelector("[data-shelf-prev]");
  const nextBtn = document.querySelector("[data-shelf-next]");
  if (shelf && prevBtn && nextBtn) {
    const syncShelfButtons = () => {
      const maxScroll = Math.max(0, shelf.scrollWidth - shelf.clientWidth);
      prevBtn.disabled = shelf.scrollLeft <= 6;
      nextBtn.disabled = shelf.scrollLeft >= maxScroll - 6;
    };
    const scrollByStep = (direction) => {
      const card = shelf.querySelector(".short-video-card");
      const step = card ? card.getBoundingClientRect().width + 20 : 320;
      shelf.scrollBy({ left: direction * step, behavior: prefersReducedMotion ? "auto" : "smooth" });
    };
    prevBtn.addEventListener("click", () => scrollByStep(-1));
    nextBtn.addEventListener("click", () => scrollByStep(1));
    shelf.addEventListener("scroll", syncShelfButtons, { passive: true });
    window.addEventListener("resize", syncShelfButtons, { passive: true });
    window.setTimeout(syncShelfButtons, 150);
  }

  if (!prefersReducedMotion && window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches) {
    const glowTargets = document.querySelectorAll(
      "[data-glow-card], .collection-card, .project-card, .game-card, .quick-facts div",
    );
    glowTargets.forEach((card) => {
      card.addEventListener(
        "pointermove",
        (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(1)}px`);
        },
        { passive: true },
      );
    });
  }
}

loadData().then((data) => {
  if (document.body?.dataset.page === "collection-detail") {
    renderCollectionDetailPage(data);
    initPageMotion();
  } else if (document.body?.dataset.page === "personal-tools") {
    renderPersonalToolsPage(data);
    initPageMotion();
  } else {
    renderPage(data);
    initOpeningAnimation();
    initPageMotion();
  }
});
