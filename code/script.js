window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (!loader) return;

    setTimeout(() => {
        loader.classList.add('hide');
        document.body.classList.add('loaded');
        setTimeout(() => loader.remove(), 600);
    }, 1400);
});

const infoToggle = document.getElementById('info-toggle');
const topbarInfo = document.getElementById('topbar-info');
const infoClose = document.getElementById('info-close');

if (infoToggle && topbarInfo) {
    const toggleTopbarInfo = (isOpen) => {
        const hotbar = document.getElementById('hotbar');
        hotbar.classList.toggle('open', isOpen);
        topbarInfo.classList.toggle('open', isOpen);
        infoToggle.setAttribute('aria-expanded', String(isOpen));
    };

    infoToggle.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = !topbarInfo.classList.contains('open');
        toggleTopbarInfo(isOpen);
    });

    if (infoClose) {
        infoClose.addEventListener('click', (event) => {
            event.stopPropagation();
            toggleTopbarInfo(false);
        });
    }

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.hotbar') && !event.target.closest('.topbar-info')) {
            toggleTopbarInfo(false);
        }
    });
}

const slides = [
    {
        src: 'https://static.wikia.nocookie.net/animebattlearenaaba/images/0/0c/2V1.jpg/revision/latest/scale-to-width-down/670?cb=20210406024101',
        alt: 'Anime Battle Arena dynamic promotional art 1',
        caption: 'ABA action showcased with fast-paced flair.'
    },
    {
        src: 'https://static.wikia.nocookie.net/animebattlearenaaba/images/2/2d/3000ROBUXSKIN.jpeg/revision/latest/scale-to-width-down/670?cb=20210606031339',
        alt: 'ABA 3000 Robux skin promo art',
        caption: 'A premium ABA skin reveal brightening the arena.'
    },
    {
        src: 'https://static.wikia.nocookie.net/animebattlearenaaba/images/1/1d/FightAndBeStronger.jpeg/revision/latest/scale-to-width-down/670?cb=20210406022102',
        alt: 'Fight and become stronger promotional image',
        caption: 'Train harder and rise through ABA battles.'
    },
    {
        src: 'https://static.wikia.nocookie.net/animebattlearenaaba/images/8/87/SaigaNoGetsugaro.jpeg/revision/latest/scale-to-width-down/670?cb=20210512005411',
        alt: 'Saiga no Getsugaro ABA artwork',
        caption: 'An intense ABA spotlight with vivid, dramatic energy.'
    }
];

let currentSlide = 0;
const image = document.getElementById('featured-image');
const caption = document.getElementById('featured-caption');
const buttons = document.querySelectorAll('.carousel-btn');

function showSlide(index) {
    const nextIndex = (index + slides.length) % slides.length;
    const nextSlide = slides[nextIndex];

    if (!image || !caption) return;

    image.classList.add('fade-out');
    caption.classList.add('fade-out');

    setTimeout(() => {
        image.src = nextSlide.src;
        image.alt = nextSlide.alt;
        caption.textContent = nextSlide.caption;
        image.classList.remove('fade-out');
        caption.classList.remove('fade-out');
    }, 400);

    currentSlide = nextIndex;
}

// initialize first slide
showSlide(currentSlide);

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const direction = button.getAttribute('data-direction') === 'next' ? 1 : -1;
        showSlide(currentSlide + direction);
    });
});

setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

const announcementsToggle = document.getElementById('announcements-toggle');
const patchNotesSection = document.getElementById('patch-notes');
const updateLogSection = document.getElementById('character-update-log');

if (announcementsToggle && patchNotesSection && updateLogSection) {
    announcementsToggle.setAttribute('aria-expanded', 'false');

    announcementsToggle.addEventListener('click', () => {
        const isCurrentlyExpanded = announcementsToggle.textContent.trim() === 'Collapse';
        const shouldExpand = !isCurrentlyExpanded;

        announcementsToggle.textContent = shouldExpand ? 'Collapse' : 'Expand';
        announcementsToggle.setAttribute('aria-expanded', String(shouldExpand));

        [patchNotesSection, updateLogSection].forEach((section) => {
            section.classList.toggle('visible', shouldExpand);
        });
    });
}

const rosterPageTitles = {
    'Son Goku': 'Son Goku (Dragon Ball Super)',
    Vegito: 'Vegito (Dragon Ball Super)',
    'Future Trunks': 'Future Trunks (Cell Saga)',
    'Naruto Uzumaki': 'Naruto Uzumaki (Shippuden)',
    'Sasuke Uchiha': 'Sasuke Uchiha (Shippuden)',
    'Todo Aoi': 'Aoi Todo',
    'Okkotsu Yuta': 'Yuta Okkotsu',
    'Dio Brando': 'Dio Brando (Stardust Crusaders)',
    'Yoshikage Kira': 'Yoshikage Kira (Diamond Is Unbreakable)',
    'Killua Zoldyck': 'KIllua Zoldyck',
    Broly: 'Broly (Dragon Ball Super)',
    Byakuya: 'Byakuya Kuchiki',
    Frieza: 'Frieza (Dragon Ball Super)',
    Grimmjow: 'Grimmjow Jaegerjaquez',
    'Joseph Joestar': 'Joseph Joestar (Stardust Crusaders)',
    'Josuke Higashikata': 'Josuke Higashikata (Diamond Is Unbreakable)',
    'Jotaro Kujo': 'Jotaro Kujo (Stardust Crusaders)',
    Nanami: 'Kento Nanami',
    Rukia: 'Rukia Kuchiki',
    'Sōsuke Aizen': 'Sōsuke Aizen (LEGACY)',
    Vegeta: 'Vegeta (Dragon Ball Super)',
    Yamamoto: 'Yamamoto Genryusai (TYBW Rework)',
    'Izuku Midoriya': 'Deku (Izuku Midoriya)',
    'Emiya Shirou': 'Shirou Emiya',
    Sinon: 'Sinon (Asada Shino)',
    'All Might': 'All Might (Toshinori Yagi)',
    Hisoka: 'Hisoka Morow',
    Illumi: 'Illumi Zoldyck',
    Iskandar: 'Rider (Iskandar)',
    Kirito: 'Kirito (Kirigaya Kazuto)',
    Raiden: 'Raiden (MGS2)',
    Saber: 'Saber (Artoria Pendragon)',
    Yusuke: 'Yusuke Urameshi',
    'Reigen Arataka': 'Reigen',
    'Maka and Soul': 'Maka & Soul'
};

function getCharacterProfileUrl(name, pageTitle) {
    const parameters = new URLSearchParams({ name, page: pageTitle });
    return `character.html?${parameters.toString()}`;
}

async function addRosterPortraits() {
    const characterTags = [...document.querySelectorAll('.tag-row > .tag')]
        .filter((tag) => tag.tagName === 'SPAN');

    if (!characterTags.length) return;

    const characters = characterTags.map((tag) => ({
        name: tag.textContent.trim(),
        tag,
        pageTitle: rosterPageTitles[tag.textContent.trim()] || tag.textContent.trim()
    }));
    const pageTitles = [...new Set(characters.map((character) => character.pageTitle))];
    const pages = new Map();

    try {
        for (let index = 0; index < pageTitles.length; index += 45) {
            const titleBatch = pageTitles.slice(index, index + 45).join('|');
            const response = await fetch(
                `https://animebattlearenaaba.fandom.com/api.php?action=query&format=json&origin=*&prop=pageimages%7Cinfo&inprop=url&pithumbsize=300&titles=${encodeURIComponent(titleBatch)}`
            );
            const data = await response.json();

            Object.values(data.query.pages).forEach((page) => {
                pages.set(page.title, page);
            });
        }
    } catch (error) {
        console.warn('Unable to load ABA roster portraits.', error);
        return;
    }

    characters.forEach(({ name, tag, pageTitle }) => {
        const page = pages.get(pageTitle);
        if (!page?.thumbnail?.source || !page.fullurl) return;

        const tile = document.createElement('a');
        const portrait = document.createElement('img');
        const label = document.createElement('span');

        tile.className = 'character-tile';
        tile.href = getCharacterProfileUrl(name, page.title);
        portrait.src = page.thumbnail.source;
        portrait.alt = `${name} in Anime Battle Arena`;
        label.textContent = name;

        tile.append(portrait, label);
        tag.replaceWith(tile);
    });

    document.querySelectorAll('.tag-row:not(:has(> .tag))').forEach((row) => {
        row.classList.remove('tag-row');
        row.classList.add('character-grid');
    });
}

addRosterPortraits();

function linkStaticRosterProfiles() {
    document.querySelectorAll('.character-tile[href*="fandom.com/wiki/"]').forEach((tile) => {
        const wikiPath = new URL(tile.href).pathname.split('/wiki/')[1];
        const pageTitle = decodeURIComponent(wikiPath).replaceAll('_', ' ');
        const name = tile.querySelector('span')?.textContent.trim() || pageTitle;

        tile.href = getCharacterProfileUrl(name, pageTitle);
        tile.removeAttribute('target');
        tile.removeAttribute('rel');
    });
}

linkStaticRosterProfiles();

function getProfileSummary(article) {
    const paragraphs = [...article.querySelectorAll('p')]
        .map((paragraph) => paragraph.textContent.replace(/\s+/g, ' ').trim())
        .filter((text) => text.length > 70 && !text.startsWith('Categories'));

    return paragraphs[0] || 'No summary is currently available for this ABA character.';
}

function getProfileDetails(article) {
    return [...article.querySelectorAll('.pi-data')]
        .map((row) => ({
            label: row.querySelector('.pi-data-label')?.textContent.trim(),
            value: row.querySelector('.pi-data-value')?.textContent.replace(/\s+/g, ' ').trim()
        }))
        .filter((detail) => detail.label && detail.value)
        .slice(0, 8);
}

function getProfileMoves(article) {
    let currentSection = 'Moves';

    return [...article.querySelectorAll('h2, h3, p')]
        .flatMap((element) => {
            if (['H2', 'H3'].includes(element.tagName)) {
                currentSection = element.textContent.replace(/\s+/g, ' ').trim();
                return [];
            }

            const paragraph = element;
            const text = paragraph.textContent.replace(/\s+/g, ' ').trim();
            if (!text.includes('Properties:')) return [];

            const [description, properties] = text.split('Properties:');
            const match = description.match(/^(.{1,80}?):\s*(.*)$/);
            let container = paragraph;
            let image;

            while (container && container !== article && !image) {
                image = container.querySelector('img[data-src], img[src]');
                container = container.parentElement;
            }

            const moveNameSources = [
                image?.alt,
                image?.closest('figure')?.querySelector('figcaption')?.textContent,
                image?.closest('figure')?.textContent
            ];
            const imageMoveName = moveNameSources
                .map((source) => source?.match(/using "([^"]+)"/i)?.[1])
                .find(Boolean);

            return {
                name: match?.[1] || imageMoveName || 'Move',
                description: match?.[2] || description,
                properties: properties?.trim() || '',
                image: image?.dataset.src || image?.src || '',
                section: currentSection
            };
            });
}

function getProfileTransformations(article) {
    return [...article.querySelectorAll('h2, h3')]
        .filter((heading) => /transformation/i.test(heading.textContent))
        .map((heading) => {
            const section = [];
            let element = heading.nextElementSibling;

            while (element && !['H2', 'H3'].includes(element.tagName)) {
                section.push(element);
                element = element.nextElementSibling;
            }

            const image = section
                .flatMap((item) => [...item.querySelectorAll('img[data-src], img[src]')])
                .find((item) => (item.dataset.src || item.src) && !(item.dataset.src || item.src).startsWith('data:'));
            const description = section
                .flatMap((item) => [...item.querySelectorAll('figcaption, p')])
                .map((item) => item.textContent.replace(/\s+/g, ' ').trim())
                .find((text) => text.length > 12 && !text.includes('Properties:'));

            return {
                name: heading.textContent.replace(/\s*\(Transformation\)\s*/i, '').trim(),
                section: heading.textContent.replace(/\s+/g, ' ').trim(),
                description: description || 'This character gains access to a transformed moveset.',
                image: image?.dataset.src || image?.src || ''
            };
        });
}

function getProfileSkins(article) {
    const skinHeading = [...article.querySelectorAll('h2, h3, h4')]
        .find((heading) => /^skins$/i.test(heading.textContent.trim()));
    const skinSection = [];

    if (skinHeading) {
        let element = skinHeading.nextElementSibling;
        while (element && !['H2', 'H3', 'H4'].includes(element.tagName)) {
            skinSection.push(element);
            element = element.nextElementSibling;
        }
    }

    const skinsTab = [...article.querySelectorAll('.wds-tab__content')]
        .find((tab) => tab.previousElementSibling?.querySelector('[data-hash="Skins"]'));
    const skinGalleryItems = skinSection.flatMap((element) => [...element.querySelectorAll('.wikia-gallery-item')]);
    const galleryItems = skinGalleryItems.length
        ? skinGalleryItems
        : [...(skinsTab || article).querySelectorAll('.wikia-gallery-item')];

    return galleryItems
        .map((item) => item.querySelector('img[data-src]') || item.querySelector('img[src]'))
        .filter(Boolean)
        .map((image) => {
            const captionMarkup = image.dataset.caption || image.alt || image.dataset.imageName || 'Character skin';
            const captionElement = article.ownerDocument.createElement('div');
            captionElement.innerHTML = captionMarkup;

            return {
                source: image.dataset.src || image.src,
                caption: captionElement.textContent.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() || 'Character skin'
            };
        })
        .filter((skin) => skin.source && !skin.source.startsWith('data:'))
        .slice(0, 36);
}

function renderMoveProperties(element, properties) {
    const leadingProperties = [
        { expression: /Guardbreakd?/i, className: 'move-property-guardbreak', label: 'Guardbreak' },
        { expression: /Blockable/i, className: 'move-property-blockable', label: 'Blockable' },
        { expression: /Combo Extender/i, className: 'move-property-combo-extender', label: 'Combo Extender' }
    ];

    const labels = leadingProperties.filter(({ expression }) => expression.test(properties));
    const remainingProperties = properties
        .replace(/Guardbreakd?\s*(\([^)]*\))?\s*\|?/gi, '')
        .replace(/Blockable\s*\|?/gi, '')
        .replace(/Combo Extender\s*\|?/gi, '')
        .replace(/^\s*\|\s*/, '')
        .trim();

    labels.forEach(({ className, label }) => {
        const badge = document.createElement('span');
        badge.className = `move-property ${className}`;
        badge.textContent = label;
        element.append(badge);
    });

    if (labels.length && remainingProperties) element.append(document.createTextNode(' | '));

    const damageMatch = remainingProperties.match(/Damage:\s*([^|]+)/i);
    if (!damageMatch) {
        element.append(document.createTextNode(remainingProperties));
        return;
    }

    const damageStart = damageMatch.index;
    const damageEnd = damageStart + damageMatch[0].length;
    element.append(document.createTextNode(remainingProperties.slice(0, damageStart + 'Damage:'.length)));

    const value = document.createElement('span');
    value.className = 'move-damage-value';
    value.textContent = damageMatch[1].trim();
    element.append(value);
    element.append(document.createTextNode(remainingProperties.slice(damageEnd)));
}

function initializeMoveViewer() {
    const viewer = document.getElementById('move-viewer');
    const moves = document.getElementById('move-list');
    if (!viewer || !moves) return;

    const viewerImage = document.getElementById('move-viewer-image');
    const viewerTitle = document.getElementById('move-viewer-title');
    const close = () => {
        viewer.hidden = true;
        viewerImage.removeAttribute('src');
    };

    moves.addEventListener('click', (event) => {
        const trigger = event.target.closest('.move-preview-button');
        if (!trigger) return;

        const image = trigger.querySelector('img');
        viewerImage.src = image.currentSrc || image.src;
        viewerImage.alt = image.alt;
        viewerTitle.textContent = trigger.dataset.moveName;
        viewer.hidden = false;
        document.getElementById('move-viewer-close').focus();
    });

    document.getElementById('move-viewer-close').addEventListener('click', close);
    viewer.addEventListener('click', (event) => {
        if (event.target === viewer) close();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !viewer.hidden) close();
    });
}

async function loadCharacterProfile() {
    const profile = document.getElementById('profile-content');
    if (!profile) return;

    const loading = document.getElementById('profile-loading');
    const error = document.getElementById('profile-error');
    const parameters = new URLSearchParams(window.location.search);
    const pageTitle = parameters.get('page');
    const displayName = parameters.get('name') || pageTitle;

    if (!pageTitle) {
        loading.hidden = true;
        error.hidden = false;
        return;
    }

    try {
        const characterUrl = encodeURIComponent(pageTitle);
        const [pageResponse, articleResponse] = await Promise.all([
            fetch(`https://animebattlearenaaba.fandom.com/api.php?action=query&format=json&origin=*&prop=pageimages%7Cinfo&inprop=url&pithumbsize=600&titles=${characterUrl}`),
            fetch(`https://animebattlearenaaba.fandom.com/api.php?action=parse&format=json&origin=*&page=${characterUrl}&prop=text`)
        ]);
        const pageData = await pageResponse.json();
        const articleData = await articleResponse.json();
        const wikiPage = Object.values(pageData.query.pages)[0];

        if (!wikiPage?.fullurl || !articleData.parse?.text?.['*']) throw new Error('Character page unavailable');

        const articleDocument = new DOMParser().parseFromString(articleData.parse.text['*'], 'text/html');
        const article = articleDocument.querySelector('.mw-parser-output') || articleDocument.body;
        const details = getProfileDetails(article);
        const moves = getProfileMoves(article);
        const transformations = getProfileTransformations(article);
        const skins = getProfileSkins(article);

        document.title = `${displayName} | ABA Wiki`;
        document.getElementById('profile-name').textContent = displayName;
        document.getElementById('profile-summary').textContent = getProfileSummary(article);
        document.getElementById('profile-source').href = wikiPage.fullurl;

        const image = document.getElementById('profile-image');
        image.src = wikiPage.thumbnail?.source || 'https://static.wikia.nocookie.net/animebattlearenaaba/images/e/e6/Site-logo.png/revision/latest?cb=20210628140132';
        image.alt = `${displayName} in Anime Battle Arena`;

        const detailsElement = document.getElementById('profile-details');
        if (details.length) {
            details.forEach(({ label, value }) => {
                const term = document.createElement('dt');
                const definition = document.createElement('dd');
                term.textContent = label;
                definition.textContent = value;
                detailsElement.append(term, definition);
            });
        } else {
            detailsElement.innerHTML = '<dd>Details are not currently listed on the source page.</dd>';
        }

        const movesElement = document.getElementById('move-list');
        if (moves.length) {
            const appendMoveCards = (movesForSection) => {
                movesForSection.forEach(({ name, description, properties, image }, index) => {
                    const move = document.createElement('article');
                    move.className = 'move-card';
                    if (movesForSection.length % 2 === 1 && index === movesForSection.length - 1) {
                        move.classList.add('move-card-wide');
                    }
                    move.innerHTML = '<h3></h3><p></p><small></small>';

                    if (image && !image.startsWith('data:')) {
                        const previewButton = document.createElement('button');
                        const preview = document.createElement('img');
                        previewButton.className = 'move-preview-button';
                        previewButton.type = 'button';
                        previewButton.dataset.moveName = name;
                        previewButton.setAttribute('aria-label', `Expand ${name} move preview`);
                        preview.className = 'move-preview';
                        preview.src = image;
                        preview.alt = `${name} move preview`;
                        preview.loading = 'lazy';
                        previewButton.append(preview);
                        move.prepend(previewButton);
                    }

                    move.querySelector('h3').textContent = name;
                    move.querySelector('p').textContent = description;
                    renderMoveProperties(move.querySelector('small'), properties);
                    movesElement.append(move);
                });
            };

            appendMoveCards(moves.filter((move) => !/transformation/i.test(move.section)));

            transformations.forEach(({ name, section, description, image }) => {
                    const transformation = document.createElement('article');
                    transformation.className = 'transformation-card';
                    transformation.innerHTML = '<div><p class="eyebrow">Transformation</p><h3></h3><p></p></div>';

                    if (image && !image.startsWith('data:')) {
                        const preview = document.createElement('img');
                        preview.src = image;
                        preview.alt = `${name} transformation preview`;
                        preview.loading = 'lazy';
                        transformation.prepend(preview);
                    }

                    transformation.querySelector('h3').textContent = name;
                    transformation.querySelector('div > p:last-child').textContent = description;
                    movesElement.append(transformation);
                    appendMoveCards(moves.filter((move) => move.section === section));
            });
        } else {
            movesElement.textContent = 'This character\'s moveset is still being documented on the ABA Wiki.';
        }

        if (skins.length) {
            const skinsPanel = document.getElementById('skins');
            const skinsNav = document.getElementById('skins-nav');
            const skinGrid = document.getElementById('skin-grid');

            skins.forEach(({ source, caption }, index) => {
                const skin = document.createElement('figure');
                const preview = document.createElement('img');
                const label = document.createElement('figcaption');

                skin.className = 'skin-card';
                if (/legendary/i.test(caption)) {
                    skin.classList.add('skin-card-legendary');
                }
                preview.src = source;
                preview.alt = caption;
                preview.loading = index > 7 ? 'lazy' : 'eager';
                label.textContent = caption;
                skin.append(preview, label);

                if (skin.classList.contains('skin-card-legendary')) {
                    const badge = document.createElement('span');
                    badge.className = 'skin-legendary-badge';
                    badge.textContent = 'Legendary';
                    skin.append(badge);
                }

                skinGrid.append(skin);
            });

            skinsPanel.hidden = false;
            skinsNav.hidden = false;
        }

        loading.hidden = true;
        profile.hidden = false;
    } catch (exception) {
        console.warn('Unable to load ABA character profile.', exception);
        loading.hidden = true;
        error.hidden = false;
    }
}

initializeMoveViewer();
loadCharacterProfile();

function renderSkinLibraryCard(grid, source, caption, index) {
    const skin = document.createElement('figure');
    const preview = document.createElement('img');
    const label = document.createElement('figcaption');

    skin.className = 'skin-card';
    if (/legendary/i.test(caption)) skin.classList.add('skin-card-legendary');

    preview.src = source;
    preview.alt = caption;
    preview.loading = index > 7 ? 'lazy' : 'eager';
    label.textContent = caption;
    skin.append(preview, label);

    if (skin.classList.contains('skin-card-legendary')) {
        const badge = document.createElement('span');
        badge.className = 'skin-legendary-badge';
        badge.textContent = 'Legendary';
        skin.append(badge);
    }

    grid.append(skin);
}

async function loadSkinLibrary() {
    const form = document.getElementById('skin-character-form');
    if (!form) return;

    const input = document.getElementById('skin-character-input');
    const options = document.getElementById('skin-character-options');
    const status = document.getElementById('skin-library-status');
    const heading = document.getElementById('skin-library-heading');
    const grid = document.getElementById('skin-library-grid');
    const pageTitle = new URLSearchParams(window.location.search).get('character') || 'Might Guy';
    input.value = pageTitle;

    const populateOptions = (characters) => {
        options.replaceChildren();
        characters.sort((first, second) => first.localeCompare(second)).forEach((title) => {
            const option = document.createElement('option');
            option.value = title;
            options.append(option);
        });
    };

    const storedCharacters = sessionStorage.getItem('aba-character-search');
    if (storedCharacters) populateOptions(JSON.parse(storedCharacters));
    else populateOptions(characterSearchFallback);

    fetch('https://animebattlearenaaba.fandom.com/api.php?action=query&format=json&origin=*&list=categorymembers&cmtitle=Category%3ACharacters&cmnamespace=0&cmlimit=500')
        .then((response) => response.json())
        .then((data) => {
            const characters = data.query?.categorymembers?.map((member) => member.title).filter(Boolean);
            if (!characters?.length) return;
            sessionStorage.setItem('aba-character-search', JSON.stringify(characters));
            populateOptions(characters);
        })
        .catch(() => {});

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const title = input.value.trim();
        if (title) window.location.href = `skins.html?${new URLSearchParams({ character: title }).toString()}`;
    });

    try {
        const encodedTitle = encodeURIComponent(pageTitle);
        const [pageResponse, articleResponse] = await Promise.all([
            fetch(`https://animebattlearenaaba.fandom.com/api.php?action=query&format=json&origin=*&prop=pageimages%7Cinfo&inprop=url&pithumbsize=500&titles=${encodedTitle}`),
            fetch(`https://animebattlearenaaba.fandom.com/api.php?action=parse&format=json&origin=*&page=${encodedTitle}&prop=text`)
        ]);
        const pageData = await pageResponse.json();
        const articleData = await articleResponse.json();
        const wikiPage = Object.values(pageData.query.pages)[0];

        if (!wikiPage?.fullurl || !articleData.parse?.text?.['*']) throw new Error('Character page unavailable');

        const articleDocument = new DOMParser().parseFromString(articleData.parse.text['*'], 'text/html');
        const article = articleDocument.querySelector('.mw-parser-output') || articleDocument.body;
        const skins = getProfileSkins(article);

        if (!skins.length) {
            status.textContent = `No skin gallery is currently listed for ${pageTitle} on the ABA Wiki.`;
            return;
        }

        document.title = `${getSearchLabel(pageTitle)} Skins | ABA Wiki`;
        document.getElementById('skin-library-name').textContent = `${getSearchLabel(pageTitle)} Skins`;
        document.getElementById('skin-library-image').src = wikiPage.thumbnail?.source || 'https://static.wikia.nocookie.net/animebattlearenaaba/images/e/e6/Site-logo.png/revision/latest?cb=20210628140132';
        document.getElementById('skin-library-image').alt = `${getSearchLabel(pageTitle)} in Anime Battle Arena`;
        document.getElementById('skin-library-source').href = getCharacterProfileUrl(getSearchLabel(pageTitle), pageTitle);
        document.getElementById('skin-library-source').textContent = 'Open character profile';
        skins.forEach(({ source, caption }, index) => renderSkinLibraryCard(grid, source, caption, index));
        status.textContent = `${skins.length} skins listed on the ABA Wiki.`;
        heading.hidden = false;
    } catch (exception) {
        console.warn('Unable to load ABA skin library.', exception);
        status.textContent = 'Unable to load this character\'s skins from the ABA Wiki.';
    }
}

loadSkinLibrary();

function getMapArticleSections(article) {
    return [...article.querySelectorAll('h2')]
        .map((heading) => {
            const content = [];
            let element = heading.nextElementSibling;

            while (element && element.tagName !== 'H2') {
                if (['P', 'FIGURE', 'UL', 'OL'].includes(element.tagName)) content.push(element);
                element = element.nextElementSibling;
            }

            return {
                heading: heading.textContent.replace(/\[.*?\]/g, '').replace(/\s+/g, ' ').trim(),
                text: content
                    .filter((item) => item.tagName !== 'FIGURE')
                    .map((item) => item.textContent.replace(/\s+/g, ' ').trim())
                    .filter(Boolean),
                image: content
                    .flatMap((item) => [...item.querySelectorAll('img[data-src], img[src]')])
                    .map((image) => image.dataset.src || image.src)
                    .find((source) => source && !source.startsWith('data:'))
            };
        })
        .filter((section) => section.heading && (section.text.length || section.image));
}

async function loadMapProfile() {
    const content = document.getElementById('map-content');
    if (!content) return;

    const loading = document.getElementById('map-loading');
    const error = document.getElementById('map-error');
    const pageTitle = new URLSearchParams(window.location.search).get('map');

    if (!pageTitle) {
        loading.hidden = true;
        error.hidden = false;
        return;
    }

    try {
        const encodedTitle = encodeURIComponent(pageTitle);
        const [pageResponse, articleResponse] = await Promise.all([
            fetch(`https://animebattlearenaaba.fandom.com/api.php?action=query&format=json&origin=*&prop=pageimages%7Cinfo&inprop=url&pithumbsize=900&titles=${encodedTitle}`),
            fetch(`https://animebattlearenaaba.fandom.com/api.php?action=parse&format=json&origin=*&page=${encodedTitle}&prop=text`)
        ]);
        const pageData = await pageResponse.json();
        const articleData = await articleResponse.json();
        const wikiPage = Object.values(pageData.query.pages)[0];

        if (!wikiPage?.fullurl || !articleData.parse?.text?.['*']) throw new Error('Map page unavailable');

        const articleDocument = new DOMParser().parseFromString(articleData.parse.text['*'], 'text/html');
        const article = articleDocument.querySelector('.mw-parser-output') || articleDocument.body;
        const sections = getMapArticleSections(article);
        const leadParagraph = [...article.querySelectorAll(':scope > p')]
            .map((paragraph) => paragraph.textContent.replace(/\s+/g, ' ').trim())
            .find(Boolean) || 'Explore this Anime Battle Arena map.';

        document.title = `${pageTitle} | ABA Wiki`;
        document.getElementById('map-name').textContent = pageTitle;
        document.getElementById('map-summary').textContent = leadParagraph;
        document.getElementById('map-source').href = wikiPage.fullurl;

        const image = document.getElementById('map-image');
        image.src = wikiPage.thumbnail?.source || 'https://static.wikia.nocookie.net/animebattlearenaaba/images/e/e6/Site-logo.png/revision/latest?cb=20210628140132';
        image.alt = `${pageTitle} map in Anime Battle Arena`;

        if (sections.length) {
            const list = document.getElementById('map-section-list');
            sections.forEach(({ heading, text, image: source }) => {
                const section = document.createElement('article');
                section.className = 'map-article-section';
                const title = document.createElement('h3');
                title.textContent = heading;
                section.append(title);

                if (source) {
                    const preview = document.createElement('img');
                    preview.src = source;
                    preview.alt = `${heading} on ${pageTitle}`;
                    preview.loading = 'lazy';
                    section.append(preview);
                }

                text.forEach((paragraphText) => {
                    const paragraph = document.createElement('p');
                    paragraph.textContent = paragraphText;
                    section.append(paragraph);
                });
                list.append(section);
            });

            document.getElementById('map-sections').hidden = false;
            document.getElementById('map-sections-nav').hidden = false;
        }

        loading.hidden = true;
        content.hidden = false;
    } catch (exception) {
        console.warn('Unable to load ABA map profile.', exception);
        loading.hidden = true;
        error.hidden = false;
    }
}

loadMapProfile();

async function addMapThumbnails() {
    const mapTiles = [...document.querySelectorAll('.map-tile[data-map-title]')];
    if (!mapTiles.length) return;

    const mapTitles = mapTiles.map((tile) => tile.dataset.mapTitle);
    const pages = new Map();

    try {
        for (let index = 0; index < mapTitles.length; index += 45) {
            const titleBatch = mapTitles.slice(index, index + 45).join('|');
            const response = await fetch(
                `https://animebattlearenaaba.fandom.com/api.php?action=query&format=json&origin=*&prop=pageimages%7Cinfo&inprop=url&pithumbsize=500&titles=${encodeURIComponent(titleBatch)}`
            );
            const data = await response.json();

            Object.values(data.query.pages).forEach((page) => {
                pages.set(page.title, page);
            });
        }
    } catch (error) {
        console.warn('Unable to load ABA map thumbnails.', error);
        return;
    }

    mapTiles.forEach((tile) => {
        const page = pages.get(tile.dataset.mapTitle);
        if (!page?.fullurl) return;

        tile.href = `map.html?${new URLSearchParams({ map: tile.dataset.mapTitle }).toString()}`;

        if (page.thumbnail?.source) {
            const image = document.createElement('img');
            image.src = page.thumbnail.source;
            image.alt = `${tile.textContent.trim()} map in Anime Battle Arena`;
            tile.prepend(image);
        }
    });
}

addMapThumbnails();

const characterSearchFallback = [
    'Monkey D. Luffy (Pre-Timeskip)',
    'Roronoa Zoro (Post-Timeskip)',
    'Vinsmoke Sanji (Pre-Timeskip)',
    'Trafalgar D. Water Law (Pre & Post-Timeskip)',
    'Portgas D. Ace',
    'Satoru Gojo',
    'Naruto Uzumaki (Shippuden)',
    'Son Goku (Dragon Ball Super)',
    'Ichigo Kurosaki',
    'Might Guy'
];

function getSearchLabel(title) {
    return title.replace(/\s*\((?:Pre|Post)-Timeskip\)$/, '').trim();
}

function createCharacterSearch() {
    const topbar = document.querySelector('.topbar');
    if (!topbar) return;

    const search = document.createElement('form');
    search.className = 'site-search';
    search.setAttribute('role', 'search');
    search.innerHTML = '<label class="visually-hidden" for="character-search">Search characters</label><input id="character-search" type="search" placeholder="Search characters" autocomplete="off"><div class="search-results" hidden></div>';
    topbar.insertBefore(search, document.getElementById('hotbar'));

    const input = search.querySelector('input');
    const results = search.querySelector('.search-results');
    let characters = [...characterSearchFallback];
    let activeIndex = -1;

    const rankCharacters = (query) => characters
        .filter((title) => title.toLowerCase().includes(query))
        .sort((first, second) => {
            const firstStarts = first.toLowerCase().startsWith(query);
            const secondStarts = second.toLowerCase().startsWith(query);
            return Number(secondStarts) - Number(firstStarts) || first.localeCompare(second);
        })
        .slice(0, 5);

    const openCharacter = (title) => {
        window.location.href = getCharacterProfileUrl(getSearchLabel(title), title);
    };

    const showResults = () => {
        const query = input.value.trim().toLowerCase();
        const matches = query ? rankCharacters(query) : characters.slice(0, 5);
        activeIndex = -1;
        results.replaceChildren();

        matches.forEach((title) => {
            const option = document.createElement('button');
            option.type = 'button';
            option.className = 'search-result';
            option.textContent = title;
            option.addEventListener('click', () => openCharacter(title));
            results.append(option);
        });

        results.hidden = matches.length === 0;
    };

    input.addEventListener('focus', showResults);
    input.addEventListener('input', showResults);
    input.addEventListener('keydown', (event) => {
        const options = [...results.querySelectorAll('.search-result')];
        if (!options.length) return;

        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            activeIndex = (activeIndex + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
            options.forEach((option, index) => option.classList.toggle('active', index === activeIndex));
        }

        if (event.key === 'Escape') results.hidden = true;
    });

    search.addEventListener('submit', (event) => {
        event.preventDefault();
        const options = [...results.querySelectorAll('.search-result')];
        const title = options[activeIndex]?.textContent || options[0]?.textContent;
        if (title) openCharacter(title);
    });

    document.addEventListener('click', (event) => {
        if (!search.contains(event.target)) results.hidden = true;
    });

    const storedCharacters = sessionStorage.getItem('aba-character-search');
    if (storedCharacters) {
        characters = JSON.parse(storedCharacters);
        return;
    }

    fetch('https://animebattlearenaaba.fandom.com/api.php?action=query&format=json&origin=*&list=categorymembers&cmtitle=Category%3ACharacters&cmnamespace=0&cmlimit=500')
        .then((response) => response.json())
        .then((data) => {
            const entries = data.query?.categorymembers?.map((member) => member.title).filter(Boolean);
            if (!entries?.length) return;
            characters = [...new Set(entries)];
            sessionStorage.setItem('aba-character-search', JSON.stringify(characters));
        })
        .catch(() => {});
}

createCharacterSearch();
