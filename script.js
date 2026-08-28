/**
 * Arena7: Interactive Chess & Indoor Games Strategy Repository
 * script.js - Client-Side XML Engine & Dynamic DOM Renderer
 */

document.addEventListener('DOMContentLoaded', () => {
    // Application State
    let strategies = [];
    let activeFilter = 'all';
    let searchQuery = '';

    // DOM Elements
    const loader = document.getElementById('loader');
    const errorBox = document.getElementById('error-box');
    const errorMessage = document.getElementById('error-message');
    const retryBtn = document.getElementById('retry-btn');
    const strategyGrid = document.getElementById('strategy-grid');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.getElementById('strategy-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const statusBadge = document.getElementById('status-badge');

    // Modal DOM Elements
    const modal = document.getElementById('strategy-modal');
    const modalClose = document.getElementById('modal-close');
    const mIcon = document.getElementById('m-icon');
    const mGame = document.getElementById('m-game');
    const mName = document.getElementById('m-name');
    const mDiff = document.getElementById('m-diff');
    const mCat = document.getElementById('m-cat');
    const mNotation = document.getElementById('m-notation');
    const mDesc = document.getElementById('m-desc');
    const mPrinciple = document.getElementById('m-principle');

    /**
     * Helper to safely extract text content from an XML node
     * @param {Element} parentNode - The XML Element
     * @param {string} tagName - Tag name to extract
     * @param {string} fallback - Fallback value
     * @returns {string}
     */
    function getXmlTagValue(parentNode, tagName, fallback = '') {
        const node = parentNode.getElementsByTagName(tagName)[0];
        return node && node.textContent ? node.textContent.trim() : fallback;
    }

    /**
     * Fetches and parses data.xml using XMLHttpRequest / DOMParser
     */
    function loadRepositoryXML() {
        showLoadingState();

        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'data.xml', true);
        xhr.overrideMimeType('application/xml');

        xhr.onload = function () {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    let xmlDoc = xhr.responseXML;

                    // Fallback to DOMParser if responseXML is null
                    if (!xmlDoc || xmlDoc.getElementsByTagName('parsererror').length > 0) {
                        const parser = new DOMParser();
                        xmlDoc = parser.parseFromString(xhr.responseText, 'application/xml');
                    }

                    // Check for XML parsing errors
                    const parserError = xmlDoc.getElementsByTagName('parsererror');
                    if (parserError.length > 0) {
                        throw new Error('XML parsing failed: ' + parserError[0].textContent);
                    }

                    parseAndStoreXML(xmlDoc);
                    renderStrategies();
                    updateStatusBadge(`${strategies.length} Strategies Loaded`);
                } catch (err) {
                    showErrorState('XML Parsing Exception: ' + err.message);
                }
            } else {
                showErrorState(`HTTP Error ${xhr.status}: Failed to retrieve data.xml from server.`);
            }
        };

        xhr.onerror = function () {
            // In case of local file:// protocol restrictions or network disconnection
            // Attempt fallback via modern Fetch API
            fetchViaFallback();
        };

        xhr.send();
    }

    /**
     * Fallback fetch mechanism if XMLHttpRequest errors out
     */
    function fetchViaFallback() {
        fetch('data.xml')
            .then(res => {
                if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
                return res.text();
            })
            .then(xmlText => {
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
                const parserError = xmlDoc.getElementsByTagName('parsererror');
                if (parserError.length > 0) {
                    throw new Error('Malformed XML structure.');
                }
                parseAndStoreXML(xmlDoc);
                renderStrategies();
                updateStatusBadge(`${strategies.length} Strategies Loaded`);
            })
            .catch(err => {
                showErrorState('Failed to fetch data.xml: ' + err.message + '. (If opening locally via file://, please run via a local web server).');
            });
    }

    /**
     * Traverses XML nodes and transforms them into JavaScript objects
     * @param {XMLDocument} xmlDoc
     */
    function parseAndStoreXML(xmlDoc) {
        const strategyNodes = xmlDoc.getElementsByTagName('strategy');
        strategies = [];

        for (let i = 0; i < strategyNodes.length; i++) {
            const node = strategyNodes[i];
            const item = {
                id: node.getAttribute('id') || `strat-${i}`,
                game: getXmlTagValue(node, 'game', 'Uncategorized'),
                name: getXmlTagValue(node, 'name', 'Untitled Strategy'),
                category: getXmlTagValue(node, 'category', 'General Tactics'),
                difficulty: getXmlTagValue(node, 'difficulty', 'Intermediate'),
                notation: getXmlTagValue(node, 'notation', 'N/A'),
                description: getXmlTagValue(node, 'description', 'No description provided.'),
                principle: getXmlTagValue(node, 'key_principle', 'Positional discipline.'),
                icon: getXmlTagValue(node, 'icon', '🎮')
            };
            strategies.push(item);
        }
    }

    /**
     * Renders filtered strategy cards into the DOM
     */
    function renderStrategies() {
        hideAllStates();

        const filtered = strategies.filter(strat => {
            const matchesCategory = (activeFilter === 'all') || (strat.game.toLowerCase() === activeFilter.toLowerCase());
            const q = searchQuery.toLowerCase();
            const matchesSearch = !q || 
                strat.name.toLowerCase().includes(q) || 
                strat.game.toLowerCase().includes(q) || 
                strat.description.toLowerCase().includes(q) ||
                strat.notation.toLowerCase().includes(q);

            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        strategyGrid.innerHTML = '';
        filtered.forEach(strat => {
            const card = document.createElement('article');
            card.className = 'strategy-card';
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `View details for ${strat.name}`);

            const diffClass = strat.difficulty.toLowerCase();

            card.innerHTML = `
                <div>
                    <div class="card-top">
                        <span class="card-game-badge">
                            <span>${strat.icon}</span> ${strat.game}
                        </span>
                        <span class="card-icon">${strat.icon}</span>
                    </div>
                    <h3 class="card-title">${strat.name}</h3>
                    <div class="card-notation">${strat.notation}</div>
                    <p class="card-desc">${strat.description}</p>
                </div>
                <div class="card-footer">
                    <span class="difficulty-badge ${diffClass}">${strat.difficulty}</span>
                    <button class="card-action-btn" type="button">
                        Explore Strategy &rarr;
                    </button>
                </div>
            `;

            // Card click & keyboard accessibility to trigger details modal
            card.addEventListener('click', () => openModal(strat));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(strat);
                }
            });

            strategyGrid.appendChild(card);
        });

        strategyGrid.style.display = 'grid';
    }

    /**
     * Displays detail modal with selected strategy
     */
    function openModal(strat) {
        mIcon.textContent = strat.icon;
        mGame.textContent = strat.game;
        mName.textContent = strat.name;
        mDiff.textContent = strat.difficulty;
        mDiff.className = `tag tag-diff difficulty-badge ${strat.difficulty.toLowerCase()}`;
        mCat.textContent = strat.category;
        mNotation.textContent = strat.notation;
        mDesc.textContent = strat.description;
        mPrinciple.textContent = strat.principle;

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Modal Event Listeners
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    // Search Input Listener
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        renderStrategies();
    });

    // Category Filter Buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.getAttribute('data-game');
            renderStrategies();
        });
    });

    // Retry Button Listener
    retryBtn.addEventListener('click', loadRepositoryXML);

    // State Helpers
    function showLoadingState() {
        hideAllStates();
        loader.style.display = 'block';
        updateStatusBadge('Connecting & Parsing XML...');
    }

    function showErrorState(msg) {
        hideAllStates();
        errorBox.style.display = 'block';
        errorMessage.textContent = msg;
        updateStatusBadge('Database Error');
    }

    function hideAllStates() {
        loader.style.display = 'none';
        errorBox.style.display = 'none';
        strategyGrid.style.display = 'none';
        emptyState.style.display = 'none';
    }

    function updateStatusBadge(text) {
        if (statusBadge) statusBadge.textContent = text;
    }

    // Initialize application
    loadRepositoryXML();
});
