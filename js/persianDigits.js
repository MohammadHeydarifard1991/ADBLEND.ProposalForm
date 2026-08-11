function convertToPersianDigits(root) {
    const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
        if (/^\d+$/.test(node.textContent.trim())) {
            nodes.push(node);
        }
    }
    nodes.forEach(n => {
        n.textContent = n.textContent.replace(/\d/g, d => persianDigits[d]);
    });
}

window.initPersianStepperDigits = () => {
    document.querySelectorAll('.mud-step-label-icon').forEach(el => {
        convertToPersianDigits(el);
    });

    const container = document.querySelector('.mud-stepper') || document.body;
    const observer = new MutationObserver(() => {
        document.querySelectorAll('.mud-step-label-icon').forEach(el => {
            convertToPersianDigits(el);
        });
    });
    observer.observe(container, { childList: true, subtree: true, characterData: true });
};