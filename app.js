// iOS Screenshot Designer - Multi-language with Color Picker

// Translations
const translations = {
    tr: {
        screenshotSize: 'Ekran Görüntüsü Boyutu',
        recommendedSize: 'App Store için önerilen boyut',
        screenCount: 'Ekran Sayısı',
        background: 'Arka Plan',
        topToBottom: 'Yukarıdan Aşağı',
        leftToRight: 'Soldan Sağa',
        diagonal: 'Çapraz',
        radial: 'Radyal',
        deviceColor: 'Cihaz Çerçeve Rengi',
        deviceControls: 'Cihaz Ayarları',
        deviceSize: 'Boyut',
        deviceRotation: 'Döndürme',
        shadowIntensity: 'Gölge',
        titleText: 'Başlık Metni',
        titlePlaceholder: 'Başlık yazın...',
        fontFamily: 'Font Ailesi',
        fontSize: 'Font Boyutu',
        textColor: 'Metin Rengi',
        download: 'İndir (PNG)',
        downloadScreen: 'Ekran {n} İndir',
        downloadAll: 'Tümünü İndir',
        appTitle: 'iOS App Store Tasarım Aracı',
        helpText: '📱 Telefonu sürükle | 🔄 Shift+sürükle = döndür | 📝 Yazıları sürükle',
        reset: 'Sıfırla',
        uploadImage: 'Görüntü {n}'
    },
    en: {
        screenshotSize: 'Screenshot Size',
        recommendedSize: 'Recommended size for App Store',
        screenCount: 'Number of Screens',
        background: 'Background',
        topToBottom: 'Top to Bottom',
        leftToRight: 'Left to Right',
        diagonal: 'Diagonal',
        radial: 'Radial',
        deviceColor: 'Device Frame Color',
        deviceControls: 'Device Controls',
        deviceSize: 'Size',
        deviceRotation: 'Rotation',
        shadowIntensity: 'Shadow',
        titleText: 'Title Text',
        titlePlaceholder: 'Enter title...',
        fontFamily: 'Font Family',
        fontSize: 'Font Size',
        textColor: 'Text Color',
        download: 'Download (PNG)',
        downloadScreen: 'Download Screen {n}',
        downloadAll: 'Download All',
        appTitle: 'iOS App Store Design Tool',
        helpText: '📱 Drag phone | 🔄 Shift+drag = rotate | 📝 Drag text',
        reset: 'Reset',
        uploadImage: 'Image {n}'
    }
};

class ScreenshotDesigner {
    constructor() {
        this.currentLang = 'tr';

        this.settings = {
            width: 1290,
            height: 2796,
            bgColor1: '#1a1a2e',
            bgColor2: '#16213e',
            gradientDirection: 'to bottom',
            frameColor: '#1a1a2e',
            deviceSize: 60,
            shadowIntensity: 60,
            titleText: '',
            textColor: '#ffffff',
            fontFamily: 'Inter',
            fontSize: 48
        };

        this.screenCount = 1;
        this.selectedPanel = 0;

        this.phones = [];
        this.texts = [];

        this.dragState = {
            isDragging: false,
            isRotating: false,
            target: null,
            targetIndex: null,
            startX: 0,
            startY: 0,
            startPosX: 0,
            startPosY: 0,
            startRotation: 0
        };

        this.initElements();
        this.bindEvents();
        this.updateScreenCount(1);
        this.applyTranslations();
    }

    t(key, replacements = {}) {
        let text = translations[this.currentLang][key] || translations['en'][key] || key;
        for (const [k, v] of Object.entries(replacements)) {
            text = text.replace(`{${k}}`, v);
        }
        return text;
    }

    setLanguage(lang) {
        this.currentLang = lang;

        // Update button states
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`lang-${lang}`).classList.add('active');

        // Update HTML lang attribute
        document.documentElement.lang = lang;

        // Apply translations
        this.applyTranslations();
        this.render();
    }

    applyTranslations() {
        // Translate elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = this.t(key);
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.placeholder = this.t(key);
        });

        // Translate titles
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            el.title = this.t(key);
        });

        // Update page title
        document.title = this.t('appTitle');

        // Update select options
        const gradientSelect = document.getElementById('gradient-direction');
        if (gradientSelect) {
            gradientSelect.options[0].text = this.t('topToBottom');
            gradientSelect.options[1].text = this.t('leftToRight');
            gradientSelect.options[2].text = this.t('diagonal');
            gradientSelect.options[3].text = this.t('radial');
        }
    }

    initElements() {
        this.widthInput = document.getElementById('width-input');
        this.heightInput = document.getElementById('height-input');
        this.screenCountInput = document.getElementById('screen-count');
        this.bgColor1Input = document.getElementById('bg-color-1');
        this.bgColor2Input = document.getElementById('bg-color-2');
        this.gradientSelect = document.getElementById('gradient-direction');
        this.frameColorInput = document.getElementById('frame-color');
        this.colorPresetBtns = document.querySelectorAll('.color-preset-btn');
        this.deviceSizeSlider = document.getElementById('device-size');
        this.deviceSizeValue = document.getElementById('device-size-value');
        this.deviceRotationSlider = document.getElementById('device-rotation');
        this.deviceRotationValue = document.getElementById('device-rotation-value');
        this.shadowIntensitySlider = document.getElementById('shadow-intensity');
        this.shadowIntensityValue = document.getElementById('shadow-intensity-value');
        this.titleInput = document.getElementById('title-text');
        this.textColorInput = document.getElementById('text-color');
        this.fontFamilySelect = document.getElementById('font-family');
        this.fontSizeSlider = document.getElementById('font-size');
        this.fontSizeValue = document.getElementById('font-size-value');
        this.previewContainer = document.getElementById('preview-container');
        this.downloadBtn = document.getElementById('download-btn');
        this.downloadAllBtn = document.getElementById('download-all-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.sizePresetBtns = document.querySelectorAll('.size-preset-btn');
        this.langBtnTr = document.getElementById('lang-tr');
        this.langBtnEn = document.getElementById('lang-en');
    }

    bindEvents() {
        // Language buttons
        this.langBtnTr.addEventListener('click', () => this.setLanguage('tr'));
        this.langBtnEn.addEventListener('click', () => this.setLanguage('en'));

        this.widthInput.addEventListener('input', () => {
            this.settings.width = parseInt(this.widthInput.value) || 1290;
            this.render();
        });

        this.heightInput.addEventListener('input', () => {
            this.settings.height = parseInt(this.heightInput.value) || 2796;
            this.render();
        });

        this.sizePresetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const width = parseInt(btn.dataset.width);
                const height = parseInt(btn.dataset.height);
                this.widthInput.value = width;
                this.heightInput.value = height;
                this.settings.width = width;
                this.settings.height = height;
                this.render();
            });
        });

        this.screenCountInput.addEventListener('input', () => {
            const count = parseInt(this.screenCountInput.value) || 1;
            this.updateScreenCount(Math.min(Math.max(count, 1), 10));
        });

        this.bgColor1Input.addEventListener('input', () => {
            this.settings.bgColor1 = this.bgColor1Input.value;
            this.render();
        });

        this.bgColor2Input.addEventListener('input', () => {
            this.settings.bgColor2 = this.bgColor2Input.value;
            this.render();
        });

        this.gradientSelect.addEventListener('change', () => {
            this.settings.gradientDirection = this.gradientSelect.value;
            this.render();
        });

        // Frame color picker
        this.frameColorInput.addEventListener('input', () => {
            this.settings.frameColor = this.frameColorInput.value;
            this.render();
        });

        // Frame color presets
        this.colorPresetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const color = btn.dataset.color;
                this.settings.frameColor = color;
                this.frameColorInput.value = color;
                this.render();
            });
        });

        // Device size slider - only affects selected panel's phone
        this.deviceSizeSlider.addEventListener('input', () => {
            const size = parseInt(this.deviceSizeSlider.value);
            this.deviceSizeValue.textContent = `${size}%`;

            // Update only the selected panel's phone size
            const phone = this.phones.find(p => p.panelIndex === this.selectedPanel);
            if (phone) {
                phone.deviceSize = size;
                this.render();
            }
        });

        // Device rotation slider
        this.deviceRotationSlider.addEventListener('input', () => {
            const rotation = parseInt(this.deviceRotationSlider.value);
            this.deviceRotationValue.textContent = `${rotation}°`;

            // Update rotation for phone in selected panel
            const phone = this.phones.find(p => p.panelIndex === this.selectedPanel);
            if (phone) {
                phone.rotation = rotation;
                this.render();
            }
        });

        // Shadow intensity slider
        this.shadowIntensitySlider.addEventListener('input', () => {
            this.settings.shadowIntensity = parseInt(this.shadowIntensitySlider.value);
            this.shadowIntensityValue.textContent = `${this.settings.shadowIntensity}%`;
            this.render();
        });

        // Title text input - only affects selected panel's text
        this.titleInput.addEventListener('input', () => {
            const text = this.texts.find(t => t.panelIndex === this.selectedPanel);
            if (text) {
                text.content = this.titleInput.value;
                this.render();
            }
        });

        this.textColorInput.addEventListener('input', () => {
            this.settings.textColor = this.textColorInput.value;
            this.render();
        });

        this.fontFamilySelect.addEventListener('change', () => {
            this.settings.fontFamily = this.fontFamilySelect.value;
            this.render();
        });

        this.fontSizeSlider.addEventListener('input', () => {
            this.settings.fontSize = parseInt(this.fontSizeSlider.value);
            this.fontSizeValue.textContent = `${this.settings.fontSize}px`;
            this.render();
        });

        this.downloadBtn.addEventListener('click', () => this.downloadSelected());
        this.downloadAllBtn.addEventListener('click', () => this.downloadAll());
        this.resetBtn.addEventListener('click', () => this.reset());

        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('mouseup', (e) => this.handleMouseUp(e));
    }

    updateScreenCount(count) {
        this.screenCount = count;

        if (this.selectedPanel >= count) {
            this.selectedPanel = 0;
        }

        while (this.phones.length < count) {
            const index = this.phones.length;
            this.phones.push({
                x: 0.5,
                y: 0.55,
                rotation: 0,
                image: null,
                panelIndex: index,
                deviceSize: this.settings.deviceSize // Her telefon kendi boyutuna sahip
            });
        }

        while (this.phones.length > count) {
            this.phones.pop();
        }

        while (this.texts.length < count) {
            this.texts.push({
                x: 0.5,
                y: 0.12,
                content: '', // Her panel için ayrı başlık
                panelIndex: this.texts.length
            });
        }

        while (this.texts.length > count) {
            this.texts.pop();
        }

        this.render();
    }

    selectPanel(index) {
        this.selectedPanel = index;

        // Update rotation slider for the phone in this panel
        const phone = this.phones.find(p => p.panelIndex === index);
        if (phone) {
            this.deviceRotationSlider.value = Math.round(phone.rotation);
            this.deviceRotationValue.textContent = `${Math.round(phone.rotation)}°`;

            // Update device size slider for this panel's phone
            this.deviceSizeSlider.value = phone.deviceSize;
            this.deviceSizeValue.textContent = `${phone.deviceSize}%`;
        } else {
            this.deviceRotationSlider.value = 0;
            this.deviceRotationValue.textContent = '0°';
        }

        // Update title text for this panel
        const text = this.texts.find(t => t.panelIndex === index);
        if (text) {
            this.titleInput.value = text.content || '';
        } else {
            this.titleInput.value = '';
        }

        this.render();
        this.updateDownloadButtonText();
    }

    updateDownloadButtonText() {
        const text = this.t('downloadScreen', { n: this.selectedPanel + 1 });
        this.downloadBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            ${text}
        `;

        // Update panel indicators in sidebar
        const panelNum = this.selectedPanel + 1;
        const indicatorText = this.currentLang === 'tr' ? `(Ekran ${panelNum})` : `(Screen ${panelNum})`;

        const deviceIndicator = document.getElementById('device-panel-indicator');
        const titleIndicator = document.getElementById('title-panel-indicator');

        if (deviceIndicator) deviceIndicator.textContent = indicatorText;
        if (titleIndicator) titleIndicator.textContent = indicatorText;
    }

    render() {
        this.previewContainer.innerHTML = '';

        const unifiedCanvas = document.createElement('div');
        unifiedCanvas.className = 'unified-canvas';

        const containerWidth = this.previewContainer.parentElement.offsetWidth - 40;
        const containerHeight = this.previewContainer.parentElement.offsetHeight - 40;

        const aspectRatio = this.settings.width / this.settings.height;
        const totalAspectRatio = (this.settings.width * this.screenCount) / this.settings.height;

        // Minimum panel height - use 70% of container height or 500px, whichever is larger
        const minPanelHeight = Math.max(containerHeight * 0.7, 500);

        let totalWidth, totalHeight;
        if (containerWidth / totalAspectRatio <= containerHeight) {
            totalWidth = Math.min(containerWidth, 1400);
            totalHeight = totalWidth / totalAspectRatio;
        } else {
            totalHeight = containerHeight - 60;
            totalWidth = totalHeight * totalAspectRatio;
        }

        // Ensure minimum panel height for better visibility on large monitors
        if (totalHeight < minPanelHeight) {
            totalHeight = minPanelHeight;
            totalWidth = totalHeight * totalAspectRatio;
        }

        const panelWidth = totalWidth / this.screenCount;
        const panelHeight = totalHeight;

        unifiedCanvas.style.width = `${totalWidth}px`;
        unifiedCanvas.style.height = `${totalHeight}px`;
        unifiedCanvas.style.position = 'relative';
        unifiedCanvas.style.display = 'flex';

        for (let i = 0; i < this.screenCount; i++) {
            const panel = this.createPanel(i, panelWidth, panelHeight);
            unifiedCanvas.appendChild(panel);
        }

        this.phones.forEach((phone, index) => {
            const phoneEl = this.createPhone(phone, index, panelWidth, panelHeight, totalWidth);
            unifiedCanvas.appendChild(phoneEl);
        });

        // Render texts - only show if this specific text has content
        this.texts.forEach((text, index) => {
            if (text.content) {
                const textEl = this.createText(text, index, panelWidth, panelHeight);
                unifiedCanvas.appendChild(textEl);
            }
        });

        this.previewContainer.appendChild(unifiedCanvas);
        this.updateDownloadButtonText();
    }

    createPanel(index, width, height) {
        const panel = document.createElement('div');
        panel.className = 'preview-panel';
        if (index === this.selectedPanel) {
            panel.classList.add('selected');
        }
        panel.dataset.index = index;
        panel.style.width = `${width}px`;
        panel.style.height = `${height}px`;
        panel.style.flexShrink = '0';

        if (this.settings.gradientDirection === 'radial') {
            panel.style.background = `radial-gradient(circle, ${this.settings.bgColor1}, ${this.settings.bgColor2})`;
        } else {
            panel.style.background = `linear-gradient(${this.settings.gradientDirection}, ${this.settings.bgColor1}, ${this.settings.bgColor2})`;
        }

        const indicator = document.createElement('div');
        indicator.className = 'panel-indicator';
        indicator.textContent = `${index + 1}`;
        panel.appendChild(indicator);

        if (index < this.screenCount - 1) {
            const divider = document.createElement('div');
            divider.className = 'panel-divider';
            panel.appendChild(divider);
        }

        panel.addEventListener('click', (e) => {
            if (e.target === panel || e.target.classList.contains('panel-indicator')) {
                this.selectPanel(index);
            }
        });

        return panel;
    }

    createPhone(phone, index, panelWidth, panelHeight, totalWidth) {
        const phoneContainer = document.createElement('div');
        phoneContainer.className = 'draggable-phone';
        phoneContainer.dataset.type = 'phone';
        phoneContainer.dataset.index = index;

        const phoneHeight = panelHeight * ((phone.deviceSize || this.settings.deviceSize) / 100);
        const phoneWidth = phoneHeight * 0.48;

        const panelStartX = phone.panelIndex * panelWidth;
        const posX = panelStartX + (phone.x * panelWidth);
        const posY = phone.y * panelHeight;

        phoneContainer.style.left = `${posX}px`;
        phoneContainer.style.top = `${posY}px`;
        phoneContainer.style.width = `${phoneWidth}px`;
        phoneContainer.style.height = `${phoneHeight}px`;
        phoneContainer.style.transform = `translate(-50%, -50%) rotate(${phone.rotation}deg)`;
        phoneContainer.style.position = 'absolute';
        phoneContainer.style.zIndex = '40';

        const bezel = document.createElement('div');
        bezel.className = 'phone-bezel';
        bezel.style.background = this.settings.frameColor;
        bezel.style.borderRadius = `${phoneWidth * 0.12}px`;
        bezel.style.padding = `${phoneWidth * 0.03}px`;
        bezel.style.width = '100%';
        bezel.style.height = '100%';

        const screenArea = document.createElement('div');
        screenArea.className = 'phone-screen-area';
        screenArea.style.borderRadius = `${phoneWidth * 0.10}px`;

        const island = document.createElement('div');
        island.className = 'dynamic-island';
        island.style.width = `${phoneWidth * 0.35}px`;
        island.style.height = `${phoneHeight * 0.025}px`;
        island.style.borderRadius = `${phoneHeight * 0.015}px`;
        screenArea.appendChild(island);

        if (phone.image) {
            const img = document.createElement('img');
            img.src = phone.image;
            img.className = 'screen-image';
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!this.hasDragged) {
                    this.uploadImage(index);
                }
            });
            screenArea.appendChild(img);
        } else {
            const placeholder = document.createElement('div');
            placeholder.className = 'upload-placeholder';
            placeholder.innerHTML = `
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <span>${this.t('uploadImage', { n: index + 1 })}</span>
            `;
            placeholder.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!this.hasDragged) {
                    this.uploadImage(index);
                }
            });
            screenArea.appendChild(placeholder);
        }

        bezel.appendChild(screenArea);
        phoneContainer.appendChild(bezel);

        phoneContainer.addEventListener('mousedown', (e) => this.handleMouseDown(e, 'phone', index));

        return phoneContainer;
    }

    createText(text, index, panelWidth, panelHeight) {
        const textEl = document.createElement('div');
        textEl.className = 'draggable-text';
        textEl.dataset.type = 'text';
        textEl.dataset.index = index;

        const panelStartX = text.panelIndex * panelWidth;
        const posX = panelStartX + (text.x * panelWidth);
        const posY = text.y * panelHeight;

        const scale = panelHeight / this.settings.height;

        textEl.style.position = 'absolute';
        textEl.style.left = `${posX}px`;
        textEl.style.top = `${posY}px`;
        textEl.style.color = this.settings.textColor;
        textEl.style.fontFamily = this.settings.fontFamily;
        textEl.style.fontSize = `${this.settings.fontSize * scale}px`;
        textEl.textContent = text.content;
        textEl.style.zIndex = '50';

        textEl.addEventListener('mousedown', (e) => this.handleMouseDown(e, 'text', index));

        return textEl;
    }

    handleMouseDown(e, type, index) {
        e.preventDefault();
        e.stopPropagation();

        // Reset drag status
        this.hasDragged = false;

        const canvas = document.querySelector('.unified-canvas');
        const canvasRect = canvas.getBoundingClientRect();
        const panelWidth = canvasRect.width / this.screenCount;

        const target = type === 'phone' ? this.phones[index] : this.texts[index];

        this.dragState = {
            isDragging: true,
            isRotating: e.shiftKey,
            target: type,
            targetIndex: index,
            startX: e.clientX,
            startY: e.clientY,
            canvasRect: canvasRect,
            panelWidth: panelWidth,
            startPosX: target.x,
            startPosY: target.y,
            startPanelIndex: target.panelIndex,
            startRotation: type === 'phone' ? target.rotation : 0
        };

        document.body.style.cursor = e.shiftKey ? 'grabbing' : 'move';
    }

    handleMouseMove(e) {
        if (!this.dragState.isDragging) return;

        const { target, targetIndex, startX, startY, startPosX, startPosY, startRotation, canvasRect, panelWidth, isRotating, startPanelIndex } = this.dragState;
        const targetObj = target === 'phone' ? this.phones[targetIndex] : this.texts[targetIndex];

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (target === 'phone' && isRotating) {
            const panelStartX = startPanelIndex * panelWidth;
            const centerX = canvasRect.left + panelStartX + startPosX * panelWidth;
            const centerY = canvasRect.top + startPosY * canvasRect.height;

            const startAngle = Math.atan2(startY - centerY, startX - centerX);
            const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
            const angleDiff = (currentAngle - startAngle) * (180 / Math.PI);

            targetObj.rotation = startRotation + angleDiff;

            // Update slider if we're rotating the selected panel's phone
            if (targetObj.panelIndex === this.selectedPanel) {
                this.deviceRotationSlider.value = Math.round(targetObj.rotation);
                this.deviceRotationValue.textContent = `${Math.round(targetObj.rotation)}°`;
            }
        } else {
            const newX = startPosX + (dx / panelWidth);
            const newY = startPosY + (dy / canvasRect.height);

            targetObj.x = Math.max(-0.3, Math.min(1.3, newX));
            targetObj.y = Math.max(0.1, Math.min(0.9, newY));
        }

        this.render();
    }

    handleMouseUp(e) {
        if (this.dragState.isDragging) {
            // Calculate total distance moved to determine if it was a drag or click
            const dx = e.clientX - this.dragState.startX;
            const dy = e.clientY - this.dragState.startY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // If moved more than 5 pixels, consider it a drag
            this.hasDragged = distance > 5;

            this.dragState.isDragging = false;
            document.body.style.cursor = '';
        }
    }

    uploadImage(index) {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';

        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.phones[index].image = event.target.result;
                    this.render();
                };
                reader.readAsDataURL(file);
            }
        };

        input.click();
    }

    async downloadSelected() {
        await this.downloadPanel(this.selectedPanel);
    }

    async downloadAll() {
        for (let i = 0; i < this.screenCount; i++) {
            await this.downloadPanel(i);
            await new Promise(resolve => setTimeout(resolve, 300));
        }
    }

    async downloadPanel(panelIndex) {
        const canvas = document.getElementById('export-canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = this.settings.width;
        canvas.height = this.settings.height;

        this.drawBackground(ctx, canvas.width, canvas.height);

        const panelExportWidth = this.settings.width;

        for (const text of this.texts) {
            if (text.content && text.panelIndex === panelIndex) {
                this.drawText(ctx, text, panelExportWidth);
            }
        }

        for (let i = 0; i < this.phones.length; i++) {
            const phone = this.phones[i];
            const phoneExportX = this.getPhoneExportX(phone, panelIndex, panelExportWidth);
            const phoneDeviceSize = phone.deviceSize || this.settings.deviceSize;
            const phoneHalfWidth = this.settings.height * (phoneDeviceSize / 100) * 0.48 / 2;

            if (phoneExportX + phoneHalfWidth >= 0 && phoneExportX - phoneHalfWidth <= panelExportWidth) {
                await this.drawPhone(ctx, phone, panelIndex, panelExportWidth);
            }
        }

        const link = document.createElement('a');
        link.download = `screenshot_${panelIndex + 1}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }

    getPhoneExportX(phone, panelIndex, panelWidth) {
        const phonePanelOffset = phone.panelIndex - panelIndex;
        return (phonePanelOffset * panelWidth) + (phone.x * panelWidth);
    }

    drawBackground(ctx, width, height) {
        let gradient;

        switch (this.settings.gradientDirection) {
            case 'to right':
                gradient = ctx.createLinearGradient(0, 0, width, 0);
                break;
            case 'to bottom right':
                gradient = ctx.createLinearGradient(0, 0, width, height);
                break;
            case 'radial':
                gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) / 2);
                break;
            default:
                gradient = ctx.createLinearGradient(0, 0, 0, height);
        }

        gradient.addColorStop(0, this.settings.bgColor1);
        gradient.addColorStop(1, this.settings.bgColor2);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
    }

    drawText(ctx, text, panelWidth) {
        const x = text.x * panelWidth;
        const y = text.y * this.settings.height;

        ctx.font = `600 ${this.settings.fontSize}px ${this.settings.fontFamily}`;
        ctx.fillStyle = this.settings.textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;

        ctx.fillText(text.content, x, y);

        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
    }

    async drawPhone(ctx, phone, panelIndex, panelWidth) {
        const canvasHeight = this.settings.height;

        const phoneDeviceSize = phone.deviceSize || this.settings.deviceSize;
        const phoneHeight = canvasHeight * (phoneDeviceSize / 100);
        const phoneWidth = phoneHeight * 0.48;

        const centerX = this.getPhoneExportX(phone, panelIndex, panelWidth);
        const centerY = phone.y * canvasHeight;
        const rotation = phone.rotation * Math.PI / 180;

        const cornerRadius = phoneWidth * 0.12;
        const bezelWidth = phoneWidth * 0.03;

        ctx.save();

        ctx.translate(centerX, centerY);
        ctx.rotate(rotation);

        const phoneX = -phoneWidth / 2;
        const phoneY = -phoneHeight / 2;

        // Shadow
        const shadowOpacity = this.settings.shadowIntensity / 100 * 0.4; // Max 0.4 opacity
        ctx.shadowColor = `rgba(0, 0, 0, ${shadowOpacity})`;
        ctx.shadowBlur = 60;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 30;

        ctx.beginPath();
        this.roundRect(ctx, phoneX, phoneY, phoneWidth, phoneHeight, cornerRadius);
        ctx.fillStyle = this.settings.frameColor;
        ctx.fill();

        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 2;
        ctx.stroke();

        const screenX = phoneX + bezelWidth;
        const screenY = phoneY + bezelWidth;
        const screenWidth = phoneWidth - bezelWidth * 2;
        const screenHeight = phoneHeight - bezelWidth * 2;
        const screenRadius = cornerRadius - bezelWidth;

        // Draw screen background
        ctx.beginPath();
        this.roundRect(ctx, screenX, screenY, screenWidth, screenHeight, screenRadius);
        ctx.fillStyle = '#000';
        ctx.fill();

        // Draw image with separate clip (save/restore to not affect rest of phone)
        if (phone.image) {
            ctx.save();
            ctx.beginPath();
            this.roundRect(ctx, screenX, screenY, screenWidth, screenHeight, screenRadius);
            ctx.clip();
            await this.drawImage(ctx, phone.image, screenX, screenY, screenWidth, screenHeight);
            ctx.restore();
        }

        // Draw dynamic island on top
        const islandWidth = phoneWidth * 0.35;
        const islandHeight = phoneHeight * 0.025;
        const islandX = -islandWidth / 2;
        const islandY = phoneY + bezelWidth + screenHeight * 0.02;

        ctx.beginPath();
        this.roundRect(ctx, islandX, islandY, islandWidth, islandHeight, islandHeight / 2);
        ctx.fillStyle = '#000';
        ctx.fill();

        ctx.restore();
    }

    async drawImage(ctx, src, x, y, width, height) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                const imgRatio = img.width / img.height;
                const areaRatio = width / height;

                let drawWidth, drawHeight, drawX, drawY;

                if (imgRatio > areaRatio) {
                    drawHeight = height;
                    drawWidth = height * imgRatio;
                    drawX = x - (drawWidth - width) / 2;
                    drawY = y;
                } else {
                    drawWidth = width;
                    drawHeight = width / imgRatio;
                    drawX = x;
                    drawY = y - (drawHeight - height) / 2;
                }

                ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
                resolve();
            };
            img.src = src;
        });
    }

    roundRect(ctx, x, y, width, height, radius) {
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }

    reset() {
        this.settings = {
            width: 1290,
            height: 2796,
            bgColor1: '#1a1a2e',
            bgColor2: '#16213e',
            gradientDirection: 'to bottom',
            frameColor: '#1a1a2e',
            deviceSize: 60,
            shadowIntensity: 60,
            titleText: '',
            textColor: '#ffffff',
            fontFamily: 'Inter',
            fontSize: 48
        };

        this.screenCount = 1;
        this.selectedPanel = 0;
        this.phones = [];
        this.texts = [];

        this.widthInput.value = 1290;
        this.heightInput.value = 2796;
        this.screenCountInput.value = 1;
        this.bgColor1Input.value = '#1a1a2e';
        this.bgColor2Input.value = '#16213e';
        this.gradientSelect.value = 'to bottom';
        this.frameColorInput.value = '#1a1a2e';
        this.deviceSizeSlider.value = 60;
        this.deviceSizeValue.textContent = '60%';
        this.deviceRotationSlider.value = 0;
        this.deviceRotationValue.textContent = '0°';
        this.shadowIntensitySlider.value = 60;
        this.shadowIntensityValue.textContent = '60%';
        this.titleInput.value = '';
        this.textColorInput.value = '#ffffff';
        this.fontFamilySelect.value = 'Inter';
        this.fontSizeSlider.value = 48;
        this.fontSizeValue.textContent = '48px';

        this.updateScreenCount(1);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.screenshotDesigner = new ScreenshotDesigner();
});
