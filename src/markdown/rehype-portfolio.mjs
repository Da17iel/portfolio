const calloutIcons = {
  NOTE: 'ⓘ',
  TIP: '✦',
  IMPORTANT: 'ⓘ',
  WARNING: '⚠',
  CAUTION: '⚠',
};

const calloutLabels = {
  NOTE: 'Hinweis',
  TIP: 'Tipp',
  IMPORTANT: 'Wichtig',
  WARNING: 'Warnung',
  CAUTION: 'Achtung',
};

const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;

function getYouTubeVideoId(value) {
  const input = value.trim();
  if (videoIdPattern.test(input)) return input;

  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error(`Ungültige YouTube-URL oder Video-ID: "${input}"`);
  }

  const host = url.hostname.toLowerCase();
  let videoId;
  if (host === 'youtu.be') {
    videoId = url.pathname.split('/').filter(Boolean)[0];
  } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
    videoId = url.searchParams.get('v')
      ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
  }

  if (!videoId || !videoIdPattern.test(videoId)) {
    throw new Error(`Die YouTube-URL enthält keine gültige Video-ID: "${input}"`);
  }
  return videoId;
}

function createYouTubeEmbed(value) {
  const videoId = getYouTubeVideoId(value);
  return {
    type: 'element',
    tagName: 'div',
    properties: { className: ['youtube-embed'] },
    children: [{
      type: 'element',
      tagName: 'iframe',
      properties: {
        src: `https://www.youtube-nocookie.com/embed/${videoId}`,
        title: 'YouTube-Video',
        loading: 'lazy',
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
        referrerPolicy: 'strict-origin-when-cross-origin',
        allowFullScreen: true,
      },
      children: [],
    }],
  };
}

function createPdfEmbed(value) {
  const [rawSrc, rawTitle] = value.split('|');
  const src = rawSrc.trim();
  if (!src.toLowerCase().endsWith('.pdf')) {
    throw new Error(`Ungültiger PDF-Pfad: "${src}"`);
  }
  const title = rawTitle?.trim() || 'PDF-Dokument';
  const link = {
    type: 'element',
    tagName: 'a',
    properties: { href: src, target: '_blank', rel: 'noopener noreferrer', className: ['button'] },
    children: [{ type: 'text', value: `${title} öffnen ↗` }],
  };
  return {
    type: 'element',
    tagName: 'div',
    properties: { className: ['pdf-embed'] },
    children: [
      {
        type: 'element',
        tagName: 'object',
        properties: { data: src, type: 'application/pdf', ariaLabel: title },
        children: [{
          type: 'element',
          tagName: 'p',
          properties: {},
          children: [{ type: 'text', value: 'Ihr Browser kann das PDF nicht direkt anzeigen.' }],
        }],
      },
      { type: 'element', tagName: 'p', properties: { className: ['pdf-embed-link'] }, children: [link] },
    ],
  };
}

function transformCallout(node) {
  const callout = structuredClone(node);
  const firstParagraph = callout.children?.find((child) => child.type === 'element' && child.tagName === 'p');
  const marker = firstParagraph?.children?.find((child) => child.type === 'text')
    ?.value.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i);
  if (!firstParagraph || !marker) return;

  const type = marker[1].toUpperCase();
  const markerIndex = firstParagraph.children.findIndex((child) => child.type === 'text');
  const markerText = firstParagraph.children[markerIndex];
  markerText.value = markerText.value.slice(marker[0].length);
  if (!markerText.value) firstParagraph.children.splice(markerIndex, 1);
  if (firstParagraph.children[0]?.type === 'element' && firstParagraph.children[0].tagName === 'br') {
    firstParagraph.children.shift();
  }
  if (firstParagraph.children.length === 0) {
    callout.children.splice(callout.children.indexOf(firstParagraph), 1);
  }

  callout.properties ??= {};
  const existingClasses = Array.isArray(callout.properties.className) ? callout.properties.className : [];
  callout.properties.className = [...existingClasses, 'callout', `callout-${type.toLowerCase()}`];
  if (firstParagraph.children.length > 0) {
    const content = firstParagraph.children;
    firstParagraph.properties ??= {};
    firstParagraph.properties.className = ['callout-message'];
    firstParagraph.children = [
      {
        type: 'element',
        tagName: 'span',
        properties: { className: ['callout-icon'], ariaHidden: 'true' },
        children: [{ type: 'text', value: calloutIcons[type] }],
      },
      {
        type: 'element',
        tagName: 'span',
        properties: { className: ['callout-content'] },
        children: [
          {
            type: 'element',
            tagName: 'span',
            properties: { className: ['callout-visually-hidden'] },
            children: [{ type: 'text', value: `${calloutLabels[type]}: ` }],
          },
          ...content,
        ],
      },
    ];
  }
  return callout;
}

export default {
  name: 'portfolio-markdown',
  element: [
    {
      filter: ['img'],
      visit(node, context) {
        context.setProperty(node, 'loading', 'lazy');
        context.setProperty(node, 'decoding', 'async');
      },
    },
    {
      filter: ['a'],
      visit(node, context) {
        const href = node.properties?.href;
        if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;

        context.setProperty(node, 'target', '_blank');
        const rel = Array.isArray(node.properties.rel)
          ? node.properties.rel
          : typeof node.properties.rel === 'string'
            ? node.properties.rel.split(/\s+/)
            : [];
        context.setProperty(node, 'rel', [...new Set([...rel, 'noopener', 'noreferrer'])].join(' '));
      },
    },
    {
      filter: ['p'],
      visit(node, context) {
        const text = context.textContent(node).trim();
        const youtube = text.match(/^::youtube\[(.+)\]$/)?.[1];
        if (youtube) return createYouTubeEmbed(youtube);
        const pdf = text.match(/^::pdf\[(.+)\]$/)?.[1];
        return pdf ? createPdfEmbed(pdf) : undefined;
      },
    },
    {
      filter: ['blockquote'],
      visit(node) {
        return transformCallout(node);
      },
    },
  ],
};
