import React, { useEffect, useRef } from 'react';
import { FEATURE_FLAGS } from '../../config/featureFlags';

export default function RecaptchaWidget({
    action = 'landing',
    onVerify,
    onExpired,
    className = '',
}) {
    const containerRef = useRef(null);
    const widgetIdRef = useRef(null);

    useEffect(
        function () {
            if (!FEATURE_FLAGS.ENABLE_RECAPTCHA || !FEATURE_FLAGS.RECAPTCHA_SITE_KEY) {
                return undefined;
            }

            const renderWidget = function () {
                if (
                    !containerRef.current ||
                    widgetIdRef.current !== null ||
                    !window.grecaptcha ||
                    typeof window.grecaptcha.render !== 'function'
                ) {
                    return;
                }
                widgetIdRef.current = window.grecaptcha.render(containerRef.current, {
                    sitekey: FEATURE_FLAGS.RECAPTCHA_SITE_KEY,
                    callback: function (token) {
                        if (typeof onVerify === 'function') onVerify(token);
                    },
                    'expired-callback': function () {
                        if (typeof onExpired === 'function') onExpired();
                    },
                });
            };

            if (window.grecaptcha && typeof window.grecaptcha.ready === 'function') {
                window.grecaptcha.ready(renderWidget);
            }

            return function () {
                widgetIdRef.current = null;
            };
        },
        [onVerify, onExpired]
    );

    if (!FEATURE_FLAGS.ENABLE_RECAPTCHA || !FEATURE_FLAGS.RECAPTCHA_SITE_KEY) {
        return null;
    }

    return (
        <div
            ref={containerRef}
            id="divCaptchaRe"
            data-action={action}
            className={'g-recaptcha ' + className}
        />
    );
}