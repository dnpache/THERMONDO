(function () {
    const targetPathname = '/heizungsplaner/';
    const targetHash = '#/anfragen';
    const actionIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M9.9 14.3H12.1V16.5H9.9V14.3ZM9.9 5.5H12.1V12.1H9.9V5.5ZM11 0C4.95 0 0 4.95 0 11C0 17.05 4.95 22 11 22C17.05 22 22 17.05 22 11C22 4.95 17.05 0 11 0ZM11 19.8C6.1875 19.8 2.2 15.8125 2.2 11C2.2 6.1875 6.1875 2.2 11 2.2C15.8125 2.2 19.8 6.1875 19.8 11C19.8 15.8125 15.8125 19.8 11 19.8Z" fill="black"/></svg>';
    const runScript = () => {
        addHotJarTracking('68');
        waitForElement('.inquire__form__wrapper').then(function (element) {
            var html = `
                <div class="cro-68-fomo">
                    <div class="cro-68-fomo__content">
                        <p class="cro-68-title">Förderkürzung droht:</p>
                        <div class="cro-68-text">
                        Sichern Sie sich jetzt noch bis zu 70% Förderung <span class="cro-68-icon">${actionIcon}</span>
                        </div>
                    </div>
                    <div class="cro-68-fomo__extended cro-68-hide">
                        Die Bundesregierung berät aktuell über Änderungen: weniger Zuschuss, strengere Bedingungen. Wer jetzt handelt, bekommt noch die hohe Förderung bis zu 70% (max. 21.000€).
                    </div>
                </div>`;
            element.insertAdjacentHTML('beforebegin', html);
            addGlobalStyle();
        });
        waitForElement('.inquire__submit-button button').then(function (button) {
            button.addEventListener('click', function () {
                hj('event', 'cro-68 Clicked Submit');
            });
        });
        waitForElement('.cro-68-icon').then(function (icon) {
            icon.addEventListener('click', function () {
                const extended = document.querySelector('.cro-68-fomo__extended');
                if (extended.classList.contains('cro-68-hide')) {
                    extended.classList.remove('cro-68-hide');
                } else {
                    extended.classList.add('cro-68-hide');
                }
            });
        });
    };
    const addGlobalStyle = () => {
        const style = document.createElement("style");
        style.innerHTML = `
        
        .cro-68-fomo {
            display: flex;
            flex-direction: column;
            padding: 8px;
            align-items: flex-start;
            gap: 10px;
            align-self: stretch;
            border-radius: 2px;
            background: #F2CC4B;
        }
        .cro-68-fomo__content, .cro-68-fomo__extended {
            align-self: stretch;
            color: #1A1A1A;
            font-family: "Open Sans";
            font-size: 18px;
            font-style: normal;
            font-weight: 400;
            line-height: 29px;
        }
        .cro-68-title {
            font-weight: 700;
            margin: 0; 
        }
        .cro-68-text {
            display: inline;
            align-items: center;
            margin: 0; 
        }
        .cro-68-icon {
            margin-left: 6px;
            vertical-align: text-bottom;
            cursor: pointer;
        }
        .cro-68-hide {
            display: none;
        }
        @media (max-width: 512px) {
        }
        `;
        document.head.appendChild(style);
    }
    const addHotJarTracking = (label) => {
        window.hj = window.hj || function () { (hj.q = hj.q || []).push(arguments); };
        hj('event', 'cro-' + label);
        hj('event', 'cro-' + label + ' Variant 1');
    };
    const waitForElement = (selector, shadow) => {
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
    };
    const checkUrl = () => {
        if (window.location.pathname === targetPathname && window.location.hash === targetHash) {
            runScript();
        }
    };
    // Check on initial load
    try {
        checkUrl();
    } catch (error) {
        console.error('+++++++++ Error in CRO68 script:', error);
    }
})();