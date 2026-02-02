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
    th.log('V1 script started');
    //// MARK CONTENT BLOCKS
    // mark block 1 - intro
    th.waitForElement('.website-container .flexible-layout').then((intro) => {
        th.log('intro block found');
        intro.classList.add('cro1-intro');
    });
    // mark block 2 - CTA teaser - CTA 1
    th.waitForElement('.cta-teaser').then((ctateaser) => {
        th.log('cta teaser block found');
        ctateaser.classList.add('cro1-ctateaser');
        ctateaser.querySelector('a').classList.add('cro1-primary', 'cro1-cta1', 'cro1-sticky');
    });
    // mark block 3 - daily leads
    th.waitForElement('.daily-leads').then((dailyleads) => {
        th.log('daily leads block found');
        dailyleads.classList.add('cro1-dailyleads');
    });
    // mark block 4 - buderus - CTA 2
    th.waitForElement('.promotion-banner-generic').then((buderus) => {
        th.log('buderus block found');
        buderus.classList.add('cro1-buderus');
        buderus.querySelector('a').classList.add('cro1-primary', 'cro1-cta2');
        // add headline to next sibling rich text block
        buderus.nextElementSibling.classList.add('cro1-showcase-headline');
    });
    th.waitForElement('.showcase').then((showcase) => {
        th.log('showcase found');
        document.querySelector('.showcase' ).classList.add('cro1-showcase');
    });
    // mark block 6 - lead form
    th.waitForElement('.engagement-on-page-lead-form').then((leadForm) => {
        th.log('lead form block found');
        leadForm.classList.add('cro1-leadform');
    });
    // mark last block - 70% Förderung - CTA 3
    th.waitForElement('.vr-medium.highlight').then((foerderung) => {
        th.log('förderungsblock found');
        foerderung.classList.add('cro1-foerderung');
        foerderung.querySelector('a').classList.add('cro1-primary', 'cro1-cta3');
    });
    // mark logo strip
    th.waitForElement('.logos-strip').then((logos) => {
        th.log('logos strip found');
        logos.classList.add('cro1-logos');
    });
    //// CHANGE CONTENT BUDERUS BLOCK
    th.waitForElement('.cro1-buderus').then((buderus) => {
        buderus.querySelector('.promotion-banner-generic__headline').textContent = 'Deutschlands Nummer 1 macht die Wärmepumpe bezahlbar.';
        th.log('changed buderus headline text');
        const buderusTxt = '<div class="rich-text"><ul>' +
            '<li>Leistungsstarke Testsieger-Wärmepumpe von Buderus*</li>' + 
            '<li>Jedes Jahr hunderte Euro Heizkosten sparen</li>' + 
            '<li>Bis zu 21.000 € staatliche Förderung sichern</li>' + 
            '<li>Komplettpaket aus einer Hand</li>' + 
            '</ul></div>';
        buderus.querySelector('p').insertAdjacentHTML('beforebegin', buderusTxt);
        th.log('added buderus usps');
        buderus.querySelector('p').innerHTML = '<b>Wechseln Sie jetzt und machen Sie sich unabhängig von steigenden Gas- und Ölpreisen. Wir bieten Ihnen maximale Planungssicherheit durch unseren transparenten Festpreis.</b>';
        th.log('changed buderus text');
        buderus.querySelector('a').remove();
        th.log('removed buderus cta link');
    });
    //// CHANGE CONTENT INTRO BLOCK
    th.waitForElement('.cro1-intro').then((intro) => {
        intro.querySelectorAll('.block-checkmark_list li')[0].textContent = 'Mit der hocheffizienten Wärmepumpe CO₂-Emissionen und Heizkosten sparen';
        intro.querySelectorAll('.block-checkmark_list li')[1].textContent = 'Bestmögliche Qualität & Effizienz mit der Testsieger-Wärmepumpe von Buderus';
        intro.querySelectorAll('.block-checkmark_list li')[2].textContent = 'Wärmepumpe im Komplettpaket ab 9.000 € nach Förderung';
        th.log('changed intro block usps');
    });
    //// CHANGE CONTENT SHOWCASE HEADLINE & BLOCK
    th.waitForElement('.cro1-showcase-headline').then((showcaseheadline) => {
        showcaseheadline.querySelector('h2').textContent = 'In 3 einfachen Schritten zur Wärmepumpe';
        th.log('changed showcase headline text');
    });
    th.waitForElement('.cro1-showcase').then((showcase) => {
        let showcaseItems = showcase.querySelectorAll('.showcase__item');
        let icon1 = '<img data-src="https://www.thermondo.de/images/s-yV9yUXGvlfdZ73TNlsxJpiNV8=/5659/fill-150x150-c0/" class="showcase__image lazy entered loaded" alt="Kostenloses Angebot" data-ll-status="loaded" src="https://www.thermondo.de/images/s-yV9yUXGvlfdZ73TNlsxJpiNV8=/5659/fill-150x150-c0/">';
        let icon2 = '<img data-src="https://www.thermondo.de/images/HCRmEFgpj-tjaKPJNK7qqlAAI7I=/5660/fill-150x150-c0/" class="showcase__image lazy entered loaded" alt="Fördermittelservice" data-ll-status="loaded" src="https://www.thermondo.de/images/HCRmEFgpj-tjaKPJNK7qqlAAI7I=/5660/fill-150x150-c0/">';
        let icon3 = '<img data-src="https://www.thermondo.de/images/WAprRd7nOx5n0PTyiTH3nXgO4KY=/5661/fill-150x150-c0/" class="showcase__image lazy entered loaded" alt="Schnelle Installation" data-ll-status="loaded" src="https://www.thermondo.de/images/WAprRd7nOx5n0PTyiTH3nXgO4KY=/5661/fill-150x150-c0/">';
        showcaseItems[0].querySelector('picture').innerHTML = icon1;
        showcaseItems[1].querySelector('picture').innerHTML = icon2;
        showcaseItems[2].querySelector('picture').innerHTML = icon3;
        th.log('changed showcase block icons');
        showcaseItems[0].querySelector('h3').textContent = '1. Kostenloses Angebot';
        showcaseItems[1].querySelector('h3').textContent = '2. Fördermittelservice';
        showcaseItems[2].querySelector('h3').textContent = '3. Schnelle Installation';
        th.log('changed showcase block content');
        showcaseItems[0].querySelector('ul').insertAdjacentHTML('beforebegin', '<p>In unserer kostenlosen Beratung vor Ort planen wir Ihren Wechsel individuell (auch im Altbau) und erstellen Ihnen ein unverbindliches Festpreisangbot.</p>');
        showcaseItems[0].querySelector('ul').remove();
        showcaseItems[1].querySelector('ul').insertAdjacentHTML('beforebegin', '<p>Mit unserem kostenlosen Fördermittelservice beraten wir Sie ausführlich zu Fördermöglichkeiten und unterstützen Sie bei der Beantragung.</p>');
        showcaseItems[1].querySelector('ul').remove();
        showcaseItems[2].querySelector('ul').insertAdjacentHTML('beforebegin', '<p>Unsere festangestellten Handwerker-Teams installieren Ihre neue Wärmepumpe bereits in wenigen Wochen - sauber und professionell aus einer Hand.</p>');
        showcaseItems[2].querySelector('ul').remove();
    });
    //// REARRANGE COMPONENTS
    th.waitForElement('.website-container > .content').then((contentArea) => {
        document.querySelector('body').classList.add('cro1-v1');
        th.log('content area found, rearranging components');    
        const intro = document.querySelector('.cro1-intro');
        const dailyleads = document.querySelector('.cro1-dailyleads');
        const ctateaser = document.querySelector('.cro1-ctateaser');
        const leadform = document.querySelector('.cro1-leadform');
        const foerderung = document.querySelector('.cro1-foerderung');

        if (foerderung) {
            foerderung.remove();
            th.log('removed förderung block');
        }
        // move intro above leadform
        if (intro && leadform) {
            contentArea.insertBefore(intro, leadform);
            th.log('moved intro above leadform');
        }
        // dailyleads below leadform
        if (leadform && dailyleads) {
            leadform.after(dailyleads);
            th.log('moved leadform above daily leads');
        }
        // make teaser cta a sticky element at bottom of page
        ctateaser.classList.add('cro1-sticky-cta');
    });
  } catch (e) {
    th.log('error', e);
  }
})();