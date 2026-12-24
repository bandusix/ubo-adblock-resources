// ubo-resources: name=trusted-prevent-dom-bypass.js
// ubo-resources: kind=template
// ubo-resources: dependencies=proxy-apply.fn safe-self.fn
// ubo-resources: permission=1

function trustedPreventDomBypass(
    methodPath = '',
    targetProp = ''
) {
    if ( methodPath === '' ) { return; }
    const safe = safeSelf();
    const logPrefix = safe.makeLogPrefix('trusted-prevent-dom-bypass', methodPath, targetProp);
    const elemQSA = self.Element.prototype.querySelectorAll;
    const fragQSA = self.DocumentFragment.prototype.querySelectorAll;
    proxyApplyFn(methodPath, function(context) {
        // Collect embedded contexts nested in the inserted nodes before the
        // call, since a DocumentFragment is emptied once inserted.
        const elems = new Set();
        for ( const arg of context.callArgs ) {
            let descendants;
            if ( arg instanceof HTMLElement ) {
                elems.add(arg);
                descendants = elemQSA.call(arg, 'iframe,frame,object');
            } else if ( arg instanceof DocumentFragment ) {
                descendants = fragQSA.call(arg, 'iframe,frame,object');
            }
            if ( descendants === undefined ) { continue; }
            for ( const elem of descendants ) { elems.add(elem); }
        }
        const r = context.reflect();
        if ( elems.size === 0 ) { return r; }
        for ( const elem of elems ) {
            try {
                if ( `${elem.contentWindow}` !== '[object Window]' ) { continue; }
                if ( elem.contentWindow.location.href !== 'about:blank' ) {
                    if ( elem.contentWindow.location.href !== self.location.href ) {
                        continue;
                    }
                }
                if ( targetProp !== '' ) {
                    const chains = targetProp.split(/\s+/);
                    for ( let chain of chains ) {
                        let me = self, it = elem.contentWindow;
                        for (;;) {
                            const pos = chain.indexOf('.');
                            if ( pos === -1 ) { break; }
                            const prop = chain.slice(0, pos);
                            me = me[prop]; it = it[prop];
                            chain = chain.slice(pos+1);
                        }
                        it[chain] = me[chain];
                    }
                } else {
                    // Hand out the parent context only while the embedded
                    // context is same-origin (i.e. usable for a bypass); once
                    // it has navigated cross-origin, give back the real one so
                    // that legitimate embeds (postMessage etc.) keep working.
                    const realWin = elem.contentWindow;
                    Object.defineProperty(elem, 'contentWindow', {
                        get() {
                            try { void realWin.location.href; } catch { return realWin; }
                            return self;
                        },
                    });
                }
                safe.uboLog(logPrefix, 'Bypass prevented');
            } catch {
            }
        }
        return r;
    });
}