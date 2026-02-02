(() => {
    // CONSOLIDATED VARIABLES
    const config = {
        jiraTicket: 'CRO1',
    };

    // UTILITIES HANDLER
    const th = {
        log: (...args) => {
            if (sessionStorage.getItem('thlog') === 'true') {
                // create a custom log prefix for easier identification
                console.log('+++++++ ' + config.jiraTicket + ' ', ...args);
            }
        },
        waitForElement: selector => new Promise(resolve => {
            if (document.querySelector(selector)) {
                return resolve(document.querySelector(selector));
            }
            const observer = new MutationObserver(() => {
                if (document.querySelector(selector)) {
                    resolve(document.querySelector(selector));
                    observer.disconnect();
                }
            });
            observer.observe(document, { childList: true, subtree: true });
        })
    };

  try {
    th.log('V0 script started');
    //// MARK CTAs for click tracking
    // mark block 2 - CTA teaser - CTA 1
    th.waitForElement('.cta-teaser').then((ctateaser) => {
        th.log('cta teaser block found');
        ctateaser.querySelector('a').classList.add('cro1-primary', 'cro1-cta1');
    });
    // mark block 4 - buderus - CTA 2
    th.waitForElement('.promotion-banner-generic').then((buderus) => {
        th.log('buderus block found');
        buderus.querySelector('a').classList.add('cro1-primary', 'cro1-cta2');
    });
    // mark last block - 70% Förderung - CTA 3
    th.waitForElement('.vr-medium.highlight').then((foerderung) => {
        th.log('förderungsblock found');
        foerderung.querySelector('a').classList.add('cro1-primary', 'cro1-cta3');
    });
  } catch (e) {
    th.log('error', e);
  }
})();