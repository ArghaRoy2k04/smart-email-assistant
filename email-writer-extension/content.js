console.log("Smart Email Assistant Extension Loaded");

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if (hasComposeElements) {
            setTimeout(injectAiElements, 500);
        }
    }
});

observer.observe(document.body, { childList: true, subtree: true });

function injectAiElements() {
    if (document.querySelector('.ai-tools-wrapper')) return;

    const toolbar = document.querySelector('.btC');
    if (!toolbar) return;

    const oldBtn = document.querySelector('.ai-reply-button');
    if (oldBtn && !oldBtn.parentElement.classList.contains('ai-tools-wrapper')) {
        oldBtn.remove();
    }

    // 1. Create Wrapper Div
    const wrapper = document.createElement('div');
    wrapper.className = 'ai-tools-wrapper';

    // 2. Create Tone Select Dropdown
    const toneSelect = document.createElement('select');
    toneSelect.className = 'ai-tone-select';
    
    const tones = [
        { label: 'Professional', value: 'professional' },
        { label: 'Casual', value: 'casual' },
        { label: 'Friendly', value: 'friendly' }
    ];

    tones.forEach(t => {
        const option = document.createElement('option');
        option.value = t.value;
        option.innerText = t.label;
        toneSelect.appendChild(option);
    });

    // 3. Create AI Reply Button
    const button = document.createElement('div');
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-button';
    button.innerText = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');

    button.addEventListener('click', async () => {
        button.innerText = 'Generating...';
        button.style.opacity = '0.7';

        try {
            const emailContent = getEmailContent();
            
            // Gmail DOM theke dynamically selected tone read kora
            const toneDropdown = document.querySelector('.ai-tone-select');
            const selectedTone = toneDropdown ? toneDropdown.value : 'professional';

            console.log("Generating email reply with tone:", selectedTone);

            const response = await fetch('http://localhost:8088/api/email/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    emailContent: emailContent || "Hello", 
                    tone: selectedTone 
                })
            });

            if (response.ok) {
                const generatedReply = await response.text();
                const composeBox = document.querySelector('[role="textbox"][g_editable="true"]') || 
                                   document.querySelector('[role="textbox"][aria-label*="Body"]') ||
                                   document.querySelector('.Am.Al.editable');
                if (composeBox) {
                    composeBox.focus();
                    document.execCommand('insertText', false, generatedReply);
                }
            } else {
                alert('Backend returned status: ' + response.status);
            }
        } catch (err) {
            console.error('Error generating AI reply:', err);
            alert('Failed to connect to Spring Boot backend. Make sure it is running on port 8088.');
        } finally {
            button.innerText = 'AI Reply';
            button.style.opacity = '1';
        }
    });

    wrapper.appendChild(toneSelect);
    wrapper.appendChild(button);

    toolbar.insertBefore(wrapper, toolbar.firstChild);
}

function getEmailContent() {
    const selectors = ['.h7', '.a3s.aiL', '.gmail_quote'];
    for (const selector of selectors) {
        const element = document.querySelector(selector);
        if (element && element.innerText) return element.innerText.trim();
    }
    return '';
}