(function () {
    addHotJarTracking();
    waitForElement('.inquire__submit-button button').then(function (button) {
        button.addEventListener('click', function () {
            hj('event', 'cro-68 Clicked Submit');
        });
    });
    function addHotJarTracking() {
        window.hj=window.hj||function(){(hj.q=hj.q||[]).push(arguments);};
        hj('event', 'cro-68');
        hj('event', 'cro-68 Default');
    }
            
    function waitForElement(selector, shadow) {
        return new Promise(function (resolve) {
            var referenceElem;
            if (shadow) referenceElem = shadow;
            else referenceElem = document;
            var element = referenceElem.querySelector(selector);
            if (element) return resolve(element);
            var observer = new MutationObserver(function (mutations) {
                var element = referenceElem.querySelector(selector);
                if (element) {
                    resolve(element);
                    observer.disconnect();
                }
            });
            observer.observe(referenceElem, { childList: true, subtree: true });
        });
    }
})();